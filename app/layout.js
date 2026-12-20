import "./globals.css";
import Navbar from "@/components/Navbar";
import { PaperProvider } from "@/context/PaperContext";

export const metadata = {
  title: "PaperPilot",
  description: "AI research paper assistant",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <PaperProvider>
          <Navbar />
          <main className="mx-auto max-w-4xl p-4">{children}</main>
        </PaperProvider>
      </body>
    </html>
  );
}