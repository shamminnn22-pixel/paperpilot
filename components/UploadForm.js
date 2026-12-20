"use client";
import { useState } from "react";
import { usePapers } from "@/context/PaperContext";

export default function UploadForm() {
  const { addPaper, ready } = usePapers();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stops the page from reloading

    if (!title.trim()) return setError("Please enter a title.");
    if (!file) return setError("Please choose a PDF file.");
    if (file.type !== "application/pdf") return setError("Only PDF files are allowed.");
    if (file.size > 4 * 1024 * 1024) return setError("PDF must be smaller than 4 MB.");

    addPaper(title.trim(), file);
    setTitle("");
    setFile(null);
    setError("");
    e.target.reset(); // clears the file picker
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-xl border bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold">Add a paper</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Paper title"
        className="rounded-lg border p-2"
      />

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0] || null)}
      />

      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={!ready}
        className="rounded-lg bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        Add paper
      </button>
    </form>
  );
}