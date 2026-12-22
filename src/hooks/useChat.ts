import { streamReply } from "@/lib/api/chat";
import { useChatStore } from "@/store/chatStore";
import type { Message } from "@/types/chat";

export function useChat() {
  const { messages, isLoading, add, append, setLoading } = useChatStore();

  async function send(content: string) {
    if (useChatStore.getState().isLoading) return;
    const user: Message = { id: crypto.randomUUID(), role: "user", content };
    const reply: Message = { id: crypto.randomUUID(), role: "assistant", content: "" };
    const history = [...useChatStore.getState().messages, user];
    add(user);
    add(reply);
    setLoading(true);
    try {
      await streamReply(history, (text) => append(reply.id, text));
    } catch {
      append(reply.id, "Couldn't get a reply. Check the backend and try again.");
    } finally {
      setLoading(false);
    }
  }

  return { messages, isLoading, send };
}
