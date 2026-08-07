import { GoogleGenAI } from "@google/genai";
import { getServerEnv } from "@/lib/env";

export interface GeminiGenerateOptions {
  prompt: string;
  systemInstruction?: string;
  modelName?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

/**
 * Checks whether Google Gemini API Key is configured in environment.
 */
export function isGeminiConfigured(): boolean {
  const env = getServerEnv();
  return Boolean(env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim() !== "");
}

/**
 * Lazy instantiation of Google GenAI client.
 */
function getGeminiClient(): GoogleGenAI {
  const env = getServerEnv();
  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({ apiKey });
}

/**
 * Executes a real live Gemini 2.5 model generation call (supports Vision & Text).
 */
export async function generateGeminiContent(options: GeminiGenerateOptions): Promise<string | null> {
  if (!isGeminiConfigured()) {
    return null;
  }

  try {
    const ai = getGeminiClient();
    const model = options.modelName || "gemini-2.5-flash";

    let contents: any = options.prompt;
    if (options.inlineData) {
      contents = [
        {
          inlineData: {
            mimeType: options.inlineData.mimeType,
            data: options.inlineData.data,
          },
        },
        {
          text: options.prompt,
        },
      ];
    }

    const response = await Promise.race([
      ai.models.generateContent({
        model,
        contents,
        config: options.systemInstruction
          ? { systemInstruction: options.systemInstruction }
          : undefined,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Gemini API request timed out")), 30000)
      ),
    ]) as any;

    return response.text || null;
  } catch (error) {
    console.error("Gemini AI API Execution Error:", error);
    return null;
  }
}

/**
 * Returns Gemini AI engine health and status summary.
 */
export function getGeminiAiStatus() {
  const configured = isGeminiConfigured();
  return {
    status: configured ? "ONLINE" : "STANDBY",
    provider: "Google Gemini 2.5 AI Engine",
    model: "gemini-2.5-flash / gemini-2.5-pro",
    isConfigured: configured,
    knowledgeGraphReady: true,
    ragEngineActive: true,
  };
}
