import { OpenUIClient } from "@openuidev/server";
import OpenAI from "openai";

/** Stable owner id for this personal dashboard (no multi-user auth yet). */
export function getGardenUserId() {
  return process.env.GARDEN_USER_ID || "garden-owner";
}

/** OpenUI Gateway client (Chat Completions). Keep THESYS_API_KEY server-side only. */
export function getGateway() {
  const apiKey = process.env.THESYS_API_KEY;
  if (!apiKey) {
    throw new Error("THESYS_API_KEY is missing");
  }
  return new OpenAI({
    apiKey,
    baseURL: "https://api.thesys.dev/v1/embed",
  });
}

/** Conversation / frontend-token helper. Optional APP_ID scopes threads per product. */
export function getOpenUI() {
  const apiKey = process.env.THESYS_API_KEY;
  if (!apiKey) {
    throw new Error("THESYS_API_KEY is missing");
  }
  return new OpenUIClient({
    apiKey,
    appId: process.env.APP_ID || "garden-guide",
  });
}
