import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          📄 PaperPilot
        </Link>
        <Link
          href="/library"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          My Library
        </Link>
      </div>
    </nav>
  );
}