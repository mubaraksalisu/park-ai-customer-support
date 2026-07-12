import type { Request, Response } from "express";
import { chatService } from "../services/chat.service";
import z from "zod";

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, "Prompt cannot be empty")
    .max(1000, "Prompt cannot exceed 1000 characters"),
  conversationId: z.uuid("conversation Id must be a valid UUID"),
});

export const chatController = {
  async sendMessage(req: Request, res: Response) {
    const parseResult = chatSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        error: parseResult.error.issues.map((issue) => issue.message),
      });
    }

    try {
      const { prompt, conversationId } = parseResult.data;

      const response = await chatService.sendMessage(prompt, conversationId);
      res.json({ message: response.message });
    } catch (error) {
      console.error("Error during AI interaction:", error);
      return res.status(500).json({ error: "Failed to generate a response." });
    }
  },
};
