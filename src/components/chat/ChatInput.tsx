"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ChatInput({ onSend, disabled }: { onSend: (text: string) => void; disabled: boolean }) {
  const [text, setText] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || disabled) return;
    onSend(text.trim());
    setText("");
  }

  return (
    <form onSubmit={submit} className="mx-auto flex w-full max-w-2xl gap-2 p-4">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Message"
        placeholder="Type a message"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2"
      />
      <Button type="submit" disabled={disabled}>Send</Button>
    </form>
  );
}
