"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { usePapers } from "@/context/PaperContext";

const tabs = [
  { key: "summary", label: "Summary" },
  { key: "explain", label: "Explain a term" },
  { key: "quiz", label: "Quiz" },
  { key: "notes", label: "Revision notes" },
];

export default function PaperView() {
  const { id } = useParams();
  const { papers, ready, saveResult } = usePapers();
  const [task, setTask] = useState("summary");
  const [term, setTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const paper = papers.find((p) => p.id === id);

  if (!ready) return <p>Loading...</p>;
  if (!paper) {
    return (
      <p>
        Paper not found.{" "}
        <Link href="/library" className="text-indigo-600 underline">
          Back to library
        </Link>
      </p>
    );
  }

  // Explain results are saved per term, other tabs per task
  const resultKey =
    task === "explain" ? `explain:${term.trim().toLowerCase()}` : task;
  const output = paper.results[resultKey];

  async function generate() {
    if (task === "explain" && !term.trim()) {
      return setError("Please enter a term to explain.");
    }
    setLoading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", paper.file);
      body.append("task", task);
      body.append("term", term);

      const res = await fetch("/api/ai", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      saveResult(id, resultKey, data.text);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Link href="/library" className="text-sm text-indigo-600 hover:underline">
        ← Back to library
      </Link>
      <h1 className="text-2xl font-bold">{paper.title}</h1>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            disabled={loading}
            onClick={() => {
              setTask(t.key);
              setError("");
            }}
            className={`rounded-lg border px-3 py-1 ${
              task === t.key
                ? "bg-indigo-600 text-white"
                : "bg-white hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {task === "explain" && (
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Type a difficult term from the paper"
          className="w-full rounded-lg border bg-white p-2"
        />
      )}

      <button
        onClick={generate}
        disabled={loading}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Thinking...
          </span>
        ) : output ? (
          "Regenerate"
        ) : (
          "Generate"
        )}
      </button>

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
        </p>
      )}

      {output && (
        <div className="space-y-3 rounded-xl border bg-white p-4 shadow-sm [&_h1]:text-xl [&_h1]:font-bold [&_h2]:text-lg [&_h2]:font-bold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
          <ReactMarkdown>{output}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}