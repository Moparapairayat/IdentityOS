import { getServerEnv } from "@/lib/env";

export interface GroqGenerateOptions {
  prompt: string;
  systemInstruction?: string;
  modelName?: string;
}

/**
 * Checks whether Groq API Key is configured in environment.
 * Groq is 100% Free at https://console.groq.com
 */
export function isGroqConfigured(): boolean {
  const env = getServerEnv();
  return Boolean(env.GROQ_API_KEY && env.GROQ_API_KEY.trim() !== "");
}

/**
 * Executes a fast, free Groq Llama 3.3 70B chat completion request.
 */
export async function generateGroqContent(options: GroqGenerateOptions): Promise<string | null> {
  const env = getServerEnv();
  const apiKey = env.GROQ_API_KEY;

  if (!apiKey || apiKey.trim() === "") {
    return null;
  }

  try {
    const model = options.modelName || "llama-3.3-70b-versatile";

    const messages = [];
    if (options.systemInstruction) {
      messages.push({ role: "system", content: options.systemInstruction });
    }
    messages.push({ role: "user", content: options.prompt });

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.6,
        max_tokens: 500,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!res.ok) {
      console.warn("Groq API warning:", await res.text());
      return null;
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (error) {
    console.error("Groq AI API Error:", error);
    return null;
  }
}

/**
 * Returns Groq AI status summary.
 */
export function getGroqAiStatus() {
  const env = getServerEnv();
  const configured = Boolean(env.GROQ_API_KEY && env.GROQ_API_KEY.trim() !== "");
  return {
    status: configured ? "ONLINE" : "STANDBY",
    provider: "Groq Cloud (100% Free)",
    model: "llama-3.3-70b-versatile",
    isConfigured: configured,
  };
}
