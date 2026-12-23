"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HistoryPanel } from "@/components/sidebar/HistoryPanel";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { useChatStore } from "@/store/chatStore";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    useChatStore.persist.rehydrate();
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        useChatStore.getState().select(null);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="flex h-full">
      <aside className="hidden w-64 shrink-0 border-r border-line bg-panel lg:block"><Sidebar /></aside>

      {open && (
        <div className="fixed inset-0 z-20 flex lg:hidden">
          <div className="flex w-72 max-w-[85%] flex-col overflow-y-auto bg-panel">
            <button type="button" autoFocus onClick={close} aria-label="Close menu" className="grid size-11 shrink-0 place-items-center self-end">
              <X aria-hidden />
            </button>
            <div className="shrink-0"><Sidebar onNavigate={close} /></div>
            <HistoryPanel onNavigate={close} />
          </div>
          <div className="flex-1 bg-black/50" onClick={close} />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-line bg-panel px-4">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-11 place-items-center lg:hidden">
            <Menu aria-hidden />
          </button>
          <h1 className="text-xl">AI Chat</h1>
          <Link href="/login" className="ml-auto flex min-h-11 items-center rounded-lg bg-fg px-4 text-sm font-medium text-bg">Sign up</Link>
        </header>
        <div className="flex min-h-0 flex-1">
          <main className="min-w-0 flex-1">{children}</main>
          <aside className="hidden w-72 shrink-0 flex-col border-l border-line xl:flex"><HistoryPanel /></aside>
        </div>
      </div>
    </div>
  );
}
