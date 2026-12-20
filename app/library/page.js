"use client";
import { useState } from "react";
import UploadForm from "@/components/UploadForm";
import PaperCard from "@/components/PaperCard";
import { usePapers } from "@/context/PaperContext";

export default function Library() {
  const { papers, ready } = usePapers();
  const [search, setSearch] = useState("");

  const shown = papers.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Library</h1>

      <UploadForm />

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search papers"
        className="w-full rounded border p-2"
      />

      {!ready ? (
        <p>Loading...</p>
      ) : shown.length === 0 ? (
        <p className="text-gray-600">No papers found. Add one above.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {shown.map(({ id, title }) => (
            <PaperCard key={id} id={id} title={title} />
          ))}
        </div>
      )}
    </div>
  );
}