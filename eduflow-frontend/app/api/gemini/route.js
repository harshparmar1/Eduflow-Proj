import { streamText, Message } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { initialMessage } from "@/lib/data";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY || "",
});

export const runtime = "edge";

const generateId = () => Math.random().toString(36).slice(2, 15);

const buildGoogleGenAiPrompt = (messages) => [
  {
    id: generateId(),
    role: "user",
    content: initialMessage.content,
  },
  ...messages.map((message) => ({
    id: message.id,
    role: message.role,
    content: message.content,
  })),
];

export async function POST(req) {
  try {
    const { messages } = await req.json();
    console.log("Received messages:", messages);

    const stream = streamText({
      model: google("gemini-1.5-flash"),
      messages: buildGoogleGenAiPrompt(messages),
      temperature: 0.7,
    });

    if (!stream) {
      throw new Error("Failed to create text stream");
    }

    return stream.toDataStreamResponse();
  } catch (error) {
    console.error("Error in POST request:", error);
    return new Response("An error occurred.", { status: 500 });
  }
}
