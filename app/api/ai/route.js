import { GoogleGenAI } from "@google/genai";

export const maxDuration = 60;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const prompts = {
  summary: () =>
    "Summarize this research paper for a student. Use these headings: Problem, Method, Key Results, Limitations. Keep it clear and simple.",
  explain: (term) =>
    `Explain the term "${term}" in simple words, as it is used in this paper. Then give one easy real-world example.`,
  quiz: () =>
    "Write 5 exam-style questions about this paper, from easy to hard. Put all the answers in a section called Answers at the end.",
  notes: () =>
    "Write concise revision notes for this paper as bullet points, grouped under short headings.",
};

export async function POST(req) {
  try {
    const form = await req.formData();
    const file = form.get("file");
    const task = form.get("task");
    const term = form.get("term");

    if (!file || typeof file === "string" || !Object.hasOwn(prompts, task)) {
      return Response.json({ error: "Invalid request." }, { status: 400 });
    }
    if (task === "explain" && !term?.trim()) {
      return Response.json({ error: "Please enter a term." }, { status: 400 });
    }

    const data = Buffer.from(await file.arrayBuffer()).toString("base64");

    const result = await ai.interactions.create({
      model: "gemini-3.8-flash",
      input: [
        { type: "document", data, mime_type: "application/pdf" },
        { type: "text", text: prompts[task](term) },
      ],
    });

    return Response.json({ text: result.output_text });
  } catch (err) {
    console.error(err);
    return Response.json(
      { error: "The AI request failed. Please try again." },
      { status: 500 }
    );
  }
}