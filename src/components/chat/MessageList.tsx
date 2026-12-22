"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils/cn";
import type { Message } from "@/types/chat";

export function MessageList({ messages }: { messages: Message[] }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="mx-auto flex max-w-2xl flex-col gap-3">
        {messages.length === 0 && <p className="text-slate-500">Ask anything to start.</p>}
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2",
              m.role === "user" ? "self-end bg-indigo-600 text-white" : "self-start bg-slate-100",
            )}
          >
            {m.content || "Thinking…"}
          </div>
        ))}
        <div ref={end} />
      </div>
    </div>
  );
}
