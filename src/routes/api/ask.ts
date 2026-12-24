import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { translate } from "@/lib/i18n/lang";
import { ASK } from "@/lib/site";
import { buildWalletInstructions } from "@/lib/wallet-knowledge.server";

const Body = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(ASK.maxHistory),
  /** The language of the page the question is asked from. */
  lang: z.enum(["en", "es"]).optional(),
});

/** Streams the assistant's answer as plain text for the "Ask my wallet" terminal. */
export const Route = createFileRoute("/api/ask")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        const lang = parsed.success ? (parsed.data.lang ?? "en") : "en";
        const last = parsed.success ? parsed.data.messages.at(-1) : undefined;
        if (
          !parsed.success ||
          last?.role !== "user" ||
          last.content.length > ASK.maxQuestionLength
        ) {
          return Response.json({ error: translate("That question could not be read.", lang) }, { status: 400 });
        }

        let events;
        try {
          events = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: buildWalletInstructions(lang),
            input: parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
            reasoning: { effort: "low" },
          });
        } catch (error) {
          if (error instanceof GatewayError) {
            console.error("ask-my-wallet gateway error", error.code, error.httpStatus, error.ids);
            const busy = error.code === "rate_limited";
            return Response.json(
              {
                error: busy
                  ? translate("The wallet is busy right now. Try again in a minute.", lang)
                  : translate("The wallet can't answer right now. Please email Rob instead.", lang),
              },
              { status: busy ? 429 : 502 },
            );
          }
          throw error;
        }

        const encoder = new TextEncoder();
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              for await (const event of events) {
                if (event.type === "response.output_text.delta") {
                  controller.enqueue(encoder.encode(event.delta));
                }
              }
              controller.close();
            } catch (error) {
              console.error("ask-my-wallet stream error", error);
              controller.error(error);
            }
          },
        });
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});
