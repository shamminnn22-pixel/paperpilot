import Link from "next/link";

const features = [
  { icon: "📝", title: "Summaries", text: "Get the problem, method and results in plain language." },
  { icon: "💡", title: "Explain terms", text: "Ask about any difficult term, explained as the paper uses it." },
  { icon: "❓", title: "Quiz yourself", text: "Exam-style questions with answers to test your understanding." },
  { icon: "📚", title: "Revision notes", text: "Short bullet notes ready for last-minute revision." },
];

export default function Home() {
  return (
    <div>
      <section className="py-14 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Understand research papers <span className="text-indigo-600">faster</span>
        </h1>
        <p className="mx-auto my-5 max-w-xl text-lg text-slate-600">
          Upload a paper and get summaries, simple explanations, quizzes and
          revision notes.
        </p>
        <Link
          href="/library"
          className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
        >
          Get started
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border bg-white p-5 shadow-sm">
            <div className="text-3xl">{f.icon}</div>
            <h2 className="mt-2 font-semibold">{f.title}</h2>
            <p className="text-sm text-slate-600">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}