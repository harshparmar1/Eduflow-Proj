import { streamText, Message } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { initialMessage } from "@/lib/data";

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

    // Validate messages
    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ 
          error: "Invalid request: messages array is required",
          message: "Please provide a valid messages array in your request."
        }),
        { 
          status: 400, 
          headers: { "Content-Type": "application/json" } 
        }
      );
    }

    // Get API key from environment variables
    const apiKey = process.env.GOOGLE_API_KEY;
    
    // Debug: Log if API key exists (without exposing the actual key)
    console.log("API Key check:", apiKey ? "API key is set" : "API key is NOT set");
    
    if (!apiKey) {
      console.error("GOOGLE_API_KEY is not set in environment variables");
      const errorResponse = {
        error: {
          message: "API key not configured. Please check your .env file and ensure GOOGLE_API_KEY is set.",
          code: "MISSING_API_KEY"
        }
      };
      return new Response(
        JSON.stringify(errorResponse),
        { 
          status: 500, 
          headers: { "Content-Type": "application/json" } 
        }
      );
    }

    // Initialize Google client with API key from env
    const google = createGoogleGenerativeAI({
      apiKey: apiKey,
    });

    try {
      const stream = streamText({
        model: google("gemini-2.5-flash"),
        messages: buildGoogleGenAiPrompt(messages),
        temperature: 0.7,
      });

      if (!stream) {
        throw new Error("Failed to create text stream");
      }

      return stream.toDataStreamResponse();
    } catch (streamError) {
      console.error("Error creating stream:", streamError);
      
      // Handle specific API errors
      let errorMessage = "An error occurred while processing your request.";
      
      if (streamError.message?.includes("API key")) {
        errorMessage = "Invalid API key. Please check your GOOGLE_API_KEY in the .env file.";
      } else if (streamError.message?.includes("quota") || streamError.message?.includes("limit")) {
        errorMessage = "API quota exceeded. Please check your Google API usage limits.";
      } else if (streamError.message?.includes("model")) {
        errorMessage = "Model error. The requested model may not be available.";
      } else if (streamError.message) {
        errorMessage = streamError.message;
      }

      const errorResponse = {
        error: {
          message: errorMessage,
          code: "STREAM_ERROR",
          details: streamError.message || "Unknown error"
        }
      };
      
      return new Response(
        JSON.stringify(errorResponse),
        { 
          status: 500, 
          headers: { "Content-Type": "application/json" } 
        }
      );
    }
  } catch (error) {
    console.error("Error in POST request:", error);
    
    let errorMessage = "An unexpected error occurred.";
    if (error.message) {
      errorMessage = error.message;
    }

    const errorResponse = {
      error: {
        message: errorMessage,
        code: "REQUEST_ERROR",
        details: error.stack || "Unknown error"
      }
    };
    
    return new Response(
      JSON.stringify(errorResponse),
      { 
        status: 500,
        headers: { "Content-Type": "application/json" } 
      }
    );
  }
}
