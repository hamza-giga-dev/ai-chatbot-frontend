import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "AI Chatbot" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="h-dvh bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
