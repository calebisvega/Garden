import { getGardenUserId, getOpenUI } from "@/lib/openui-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

  try {
    const { token, expires_at } = await getOpenUI().createFrontendToken(
      { userId: getGardenUserId() },
      { signal: request.signal },
    );
    return Response.json(
      { token, expires_at },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    console.error(
      "[garden-guide] frontend token mint failed",
      error instanceof Error ? error.message : "unknown",
    );
    return Response.json({ error: "Token mint failed" }, { status: 502 });
  }
}
