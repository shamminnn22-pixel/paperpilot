"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { get, set } from "idb-keyval";

const PaperContext = createContext(null);

export function PaperProvider({ children }) {
  const [papers, setPapers] = useState([]);
  const [ready, setReady] = useState(false);

  // Load saved papers once when the app opens
  useEffect(() => {
    get("papers").then((saved) => {
      setPapers(saved || []);
      setReady(true);
    });
  }, []);

  // Save whenever the list changes
  useEffect(() => {
    if (ready) set("papers", papers);
  }, [papers, ready]);

  const addPaper = (title, file) =>
    setPapers((list) => [
      ...list,
      { id: crypto.randomUUID(), title, file, results: {} },
    ]);

  const renamePaper = (id, title) =>
    setPapers((list) => list.map((p) => (p.id === id ? { ...p, title } : p)));

  const saveResult = (id, task, text) =>
    setPapers((list) =>
      list.map((p) =>
        p.id === id ? { ...p, results: { ...p.results, [task]: text } } : p
      )
    );

  const deletePaper = (id) =>
    setPapers((list) => list.filter((p) => p.id !== id));

  return (
    <PaperContext.Provider
      value={{ papers, ready, addPaper, renamePaper, saveResult, deletePaper }}
    >
      {children}
    </PaperContext.Provider>
  );
}

export const usePapers = () => useContext(PaperContext);