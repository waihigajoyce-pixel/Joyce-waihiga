import { GoogleGenAI } from "@google/genai";
import { Article } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_ID = "gemini-3-flash-preview";

export const generateFullArticle = async (article: Article): Promise<string> => {
  try {
    const prompt = `
      Write a comprehensive, technical, yet accessible blog post about "${article.title}" in the context of the Solana blockchain.
      
      The audience is developers and crypto-enthusiasts.
      
      Structure the blog post with:
      1. A catchy Introduction.
      2. Technical Deep Dive (explain how it works under the hood).
      3. Why it matters (Crucial Details & Advantages).
      4. Comparison (if applicable, e.g., vs traditional blockchains).
      5. Conclusion.
      
      Use Markdown formatting. Use bolding for key terms.
      Make sure to explain "Why this makes Solana fast".
      
      Base details: ${article.excerpt}
    `;

    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: {
        systemInstruction: "You are a senior blockchain engineer and technical writer specializing in Solana.",
      }
    });

    return response.text || "Failed to generate content. Please try again.";
  } catch (error) {
    console.error("Error generating article:", error);
    return `## Error Generating Content\n\nWe encountered an error while communicating with the AI. Please ensure your API key is valid.\n\nError details: ${(error as Error).message}`;
  }
};

export const chatWithSolanaExpert = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: MODEL_ID,
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      })),
      config: {
        systemInstruction: "You are a helpful assistant embedded in a Solana blog. Answer questions about Solana, Rust, Anchor, and blockchain concepts concisely."
      }
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I couldn't process that request.";
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, I'm having trouble connecting to the Solana network (AI) right now.";
  }
};