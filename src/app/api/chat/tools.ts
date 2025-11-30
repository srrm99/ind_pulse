import type { RunnableToolFunctionWithParse } from "openai/lib/RunnableFunction.mjs";
import type { RunnableToolFunctionWithoutParse } from "openai/lib/RunnableFunction.mjs";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import type { JSONSchema } from "openai/lib/jsonschema.mjs";

export const tools: (
  | RunnableToolFunctionWithoutParse
  | RunnableToolFunctionWithParse<{ altText: string }>
)[] = [
  {
    type: "function",
    function: {
      name: "getImageSrc",
      description: "Get the image src for the given alt text",
      parse: JSON.parse,
      parameters: zodToJsonSchema(
        z.object({
          altText: z.string().describe("The alt text of the image"),
        })
      ) as JSONSchema,
      function: async ({ altText }: { altText: string }) => {
        console.log(`[Tool] getImageSrc called with altText: "${altText}"`);
        // Use Pollinations.ai for dynamic image generation based on the context
        // We add some keywords to ensure high quality and relevance to the Indian context
        const enhancedPrompt = `${altText}, realistic, high quality, 4k, indian context, vibrant colors`;
        const encodedPrompt = encodeURIComponent(enhancedPrompt);
        // Add a random seed to ensure uniqueness even for same prompts if needed, though usually prompt variation is enough
        const randomSeed = Math.floor(Math.random() * 1000);
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?nologo=true&seed=${randomSeed}&model=flux`;
      },
      strict: true,
    },
  },
];

