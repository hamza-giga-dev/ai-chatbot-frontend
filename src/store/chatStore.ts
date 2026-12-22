import { create } from "zustand";
import type { Message } from "@/types/chat";

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  add: (message: Message) => void;
  append: (id: string, text: string) => void;
  setLoading: (value: boolean) => void;
  reset: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isLoading: false,
  add: (message) => set((s) => ({ messages: [...s.messages, message] })),
  append: (id, text) =>
    set((s) => ({
      messages: s.messages.map((m) => (m.id === id ? { ...m, content: m.content + text } : m)),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  reset: () => set({ messages: [] }),
}));
