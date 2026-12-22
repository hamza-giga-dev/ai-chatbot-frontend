"use client";

import { Button } from "@/components/ui/Button";
import { useChatStore } from "@/store/chatStore";

export function Sidebar() {
  const reset = useChatStore((s) => s.reset);
  const isLoading = useChatStore((s) => s.isLoading);

  return (
    <aside className="hidden w-60 shrink-0 flex-col gap-4 border-r border-slate-200 bg-slate-50 p-4 md:flex">
      <strong>AI Chatbot</strong>
      <Button onClick={reset} disabled={isLoading}>New chat</Button>
    </aside>
  );
}
