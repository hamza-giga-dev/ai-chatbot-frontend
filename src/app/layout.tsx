import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "AI Chat" };

// Applies the saved theme before first paint to avoid a flash.
const themeScript = `try{if(localStorage.theme==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="h-dvh antialiased">{children}</body>
    </html>
  );
}
