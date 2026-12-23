"use client";

import { Trash2 } from "lucide-react";
import { useChatStore } from "@/store/chatStore";

export function HistoryPanel({ onNavigate }: { onNavigate?: () => void }) {
  const { threads, activeId, loadingId, select, remove } = useChatStore();

  return (
    <section aria-label="Recent chats" className="flex min-h-0 flex-1 flex-col p-4">
      <h2 className="border-b border-line pb-3 font-medium">Recent chats ({threads.length})</h2>
      {threads.length === 0 && <p className="pt-4 text-sm text-muted">Your chats will appear here.</p>}
      <ul className="flex flex-col gap-2 overflow-y-auto pt-3">
        {threads.map((t) => (
          <li key={t.id} className={`flex items-center rounded-xl border ${t.id === activeId ? "border-accent" : "border-line"}`}>
            <button type="button" onClick={() => { select(t.id); onNavigate?.(); }} className="min-w-0 flex-1 p-3 text-left">
              <span className="block truncate text-sm font-medium">{t.title}</span>
              <span className="block truncate text-xs text-muted">{t.messages.at(-1)?.content || "Thinking…"}</span>
            </button>
            <button
              type="button"
              aria-label={`Delete chat: ${t.title}`}
              disabled={t.id === loadingId}
              onClick={() => { if (window.confirm("Delete this chat?")) remove(t.id); }}
              className="grid size-11 shrink-0 place-items-center text-muted disabled:opacity-40"
            >
              <Trash2 size={16} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
