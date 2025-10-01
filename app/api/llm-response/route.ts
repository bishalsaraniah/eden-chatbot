import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

export async function POST(req: Request, res: Response) {
  const reqBody = await req.json();
  const prompt = reqBody.data.prompt;

  // // for Together.ai. Get your api-key and save it in .env file with TOGETHER_API_KEY name
  const openai = createOpenAI({
    baseURL: "https://api.together.xyz/v1",
    apiKey: process.env.TOGETHER_API_KEY,
  });

  const result = await streamText({
    model: openai("meta-llama/Meta-Llama-3.1-405B-Instruct-Turbo"),
    prompt: prompt,
  });

  return result.toDataStreamResponse();
}
