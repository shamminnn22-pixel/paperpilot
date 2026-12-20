import { GoogleGenAI } from "@google/genai";

export const maxDuration = 300;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Change this one line if you ever need to switch models
const MODEL = "gemini-3.5-flash-lite";

const prompts = {
  summary: () =>
    "Summarize this research paper for a student in under 300 words. Use these headings: Problem, Method, Key Results, Limitations.",
  explain: (term) =>
    `Explain the term "${term}" in simple words, as used in this paper, in under 120 words. Then give one short real-world example.`,
  quiz: () =>
    "Write 5 exam-style questions about this paper, from easy to hard. Put short answers in a section called Answers at the end.",
  notes: () =>
    "Write concise revision notes for this paper as bullet points under short headings, in under 250 words.",
};

const isQuotaError = (e) =>
  e?.status === 429 || /429|RESOURCE_EXHAUSTED|rate limit/i.test(e?.message || "");
const isBusyError = (e) =>
  e?.status === 503 || /503|overloaded|unavailable/i.test(e?.message || "");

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

    let result;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        result = await ai.interactions.create({
          model: MODEL,
          input: [
            { type: "document", data, mime_type: "application/pdf" },
            { type: "text", text: prompts[task](term) },
          ],
        });
        break;
      } catch (e) {
        // Retry once, and only if the model was briefly busy
        if (attempt === 2 || !isBusyError(e)) throw e;
        await new Promise((r) => setTimeout(r, 3000));
      }
    }

    return Response.json({ text: result.output_text });
  } catch (err) {
    console.error(err);
    if (isQuotaError(err)) {
      return Response.json(
        { error: "The free AI quota for today is used up. Please try again later." },
        { status: 429 }
      );
    }
    return Response.json(
      { error: "The AI request failed. Please try again." },
      { status: 500 }
    );
  }
}