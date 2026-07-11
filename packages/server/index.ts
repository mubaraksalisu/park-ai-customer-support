import express, { type Request, type Response } from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import z from "zod";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.get("/api/hello", (req: Request, res: Response) => {
  res.send({ message: "Hello from the API!" });
});

const conversations = new Map<string, string>();

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, "Prompt cannot be empty")
    .max(1000, "Prompt cannot exceed 1000 characters"),
  conversationId: z.uuid("conversation Id must be a valid UUID"),
});

app.post("/api/chat", async (req: Request, res: Response) => {
  const parseResult = chatSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({
      error: parseResult.error.issues.map((issue) => issue.message),
    });
  }
  const { prompt, conversationId } = parseResult.data;

  const interaction = await ai.interactions.create({
    model: "gemini-2.5-flash",
    input: prompt,
    previous_interaction_id: conversations.get(conversationId),
    generation_config: {
      temperature: 0.2,
      max_output_tokens: 300,
      // systemInstruction: "Be concise.",
    },
  });

  conversations.set(conversationId, interaction.id);
  res.json({ message: interaction.output_text });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
