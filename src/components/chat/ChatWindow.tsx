"use client";

import { useChat } from "@/hooks/useChat";
import { ChatInput } from "./ChatInput";
import { EmptyState } from "./EmptyState";
import { MessageList } from "./MessageList";

export function ChatWindow() {
  const { messages, isLoading, send } = useChat();

  return (
    <div className="flex h-full flex-col gap-2 px-4 pb-4">
      <div className="min-h-0 flex-1 overflow-y-auto">
        {messages.length === 0 ? <EmptyState onPick={send} /> : <MessageList messages={messages} />}
      </div>
      <ChatInput onSend={send} disabled={isLoading} />
    </div>
  );
}
