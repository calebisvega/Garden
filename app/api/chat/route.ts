import { generateSystemPrompt, type LibrarySpec } from "@openuidev/lang-core";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import librarySpec from "@/lib/openui.spec.json";
import { promptOptions } from "@/lib/prompt-options";
import {
  DEFAULT_GUIDE_MODEL,
  GARDEN_GUIDE_INSTRUCTIONS,
  isAllowedGuideModel,
  summarizePreferences,
  type GuideModelId,
} from "@/lib/garden-guide";
import { getGardenUserId, getGateway, getOpenUI } from "@/lib/openui-server";
import type { GardenPreferences } from "@/app/hooks/usePreferences";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatBody = {
  threadId?: string;
  runId?: string;
  messages?: ChatCompletionMessageParam[];
  model?: string;
  preferences?: Partial<GardenPreferences>;
};

function lastUserMessage(messages: ChatCompletionMessageParam[]) {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i]?.role === "user") return messages[i];
  }
  return null;
}

export async function POST(request: Request) {
  if (!process.env.THESYS_API_KEY) {
    return Response.json(
      {
        error: {
          type: "invalid_api_key",
          message:
            "THESYS_API_KEY is missing. Create a key with `npx @openuidev/cli@latest generate-api-key` or at https://console.thesys.dev/keys and add it to .env.local.",
        },
      },
      { status: 401 },
    );
  }

  let body: ChatBody;
  try {
    body = (await request.json()) as ChatBody;
  } catch {
    return Response.json({ error: { type: "invalid_request", message: "Invalid JSON body." } }, { status: 400 });
  }

  const clientMessages = Array.isArray(body.messages) ? body.messages : [];
  const userTurn = lastUserMessage(clientMessages);
  if (!userTurn) {
    return Response.json(
      { error: { type: "invalid_request", message: "Expected at least one user message." } },
      { status: 400 },
    );
  }

  const requestedModel = body.model ?? process.env.OPENUI_MODEL ?? DEFAULT_GUIDE_MODEL;
  const model: GuideModelId = isAllowedGuideModel(requestedModel)
    ? requestedModel
    : DEFAULT_GUIDE_MODEL;

  const prefsSummary = summarizePreferences(body.preferences);
  const instructions = `${GARDEN_GUIDE_INSTRUCTIONS}

Current Garden preferences snapshot:
${prefsSummary}`;

  const systemContent = generateSystemPrompt({
    cloud: true,
    library: librarySpec as LibrarySpec,
    promptOptions,
    instructions,
  });

  const historyWithoutSystems = clientMessages.filter((m) => m.role !== "system");

  const gateway = getGateway();
  const completion = await gateway.chat.completions.create(
    {
      model,
      stream: true,
      messages: [{ role: "system", content: systemContent }, ...historyWithoutSystems],
    },
    { signal: request.signal },
  );

  const encoder = new TextEncoder();
  let assistantText = "";
  const threadId = typeof body.threadId === "string" ? body.threadId : undefined;
  const userId = getGardenUserId();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of completion) {
          assistantText += chunk.choices[0]?.delta?.content ?? "";
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
        // Success signal only — never log prompts, completions, or API keys.
        console.info(`[garden-guide] gateway stream ok model=${model}`);
      } catch (error) {
        console.error(
          "[garden-guide] gateway stream failed",
          error instanceof Error ? error.message : "unknown",
        );
        controller.error(error);
        return;
      }

      if (!threadId || !assistantText.trim()) return;

      try {
        await getOpenUI().chat.conversations.items.create(threadId, [
          userTurn,
          { role: "assistant", content: assistantText },
        ]);
      } catch (error) {
        console.error("[garden-guide] failed to save turn", error instanceof Error ? error.message : "unknown");
      }

      // Ownership check is soft for this personal app; keep userId in metadata for future auth.
      void userId;
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
