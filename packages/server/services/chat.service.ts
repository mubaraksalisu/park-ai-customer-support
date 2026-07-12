import { GoogleGenAI } from "@google/genai";
import { conversationRepository } from "../repositories/conversation.repository";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

interface ChatResponse {
  id: string;
  message: string;
}

export const chatService = {
  async sendMessage(
    prompt: string,
    conversationId: string,
  ): Promise<ChatResponse> {
    const interaction = await ai.interactions.create({
      model: "gemini-2.5-flash",
      input: prompt,
      previous_interaction_id:
        conversationRepository.getLastResponseId(conversationId),
      generation_config: {
        temperature: 0.2,
        max_output_tokens: 300,
        // systemInstruction: "Be concise.",
      },
    });

    conversationRepository.setLastResponseId(conversationId, interaction.id);
    return {
      id: interaction.id,
      message: interaction.output_text as string,
    };
  },
};
