"use client";
import Link from "next/link";
import { usePapers } from "@/context/PaperContext";

export default function PaperCard({ id, title }) {
  const { renamePaper, deletePaper } = usePapers();

  function handleRename() {
    const next = window.prompt("New title:", title);
    if (next && next.trim()) renamePaper(id, next.trim());
  }

  function handleDelete() {
    if (window.confirm(`Delete "${title}"?`)) deletePaper(id);
  }

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md">
      <Link href={`/paper/${id}`} className="font-semibold text-blue-600 hover:underline">
        {title}
      </Link>

      <div className="mt-3 flex gap-4 text-sm">
        <button onClick={handleRename} className="hover:underline">
          Rename
        </button>
        <button onClick={handleDelete} className="text-red-600 hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}