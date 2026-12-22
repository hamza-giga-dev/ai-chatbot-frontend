import type { Message } from "@/types/chat";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/** POSTs the history to `${API_URL}/chat` and reads a plain-text stream. */
export async function streamReply(messages: Message[], onChunk: (text: string) => void) {
  if (!API_URL) {
    onChunk("This is a mock reply. Set NEXT_PUBLIC_API_URL to connect your backend.");
    return;
  }
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: messages.map(({ role, content }) => ({ role, content })) }),
  });
  if (!res.ok || !res.body) throw new Error(`Request failed (${res.status})`);

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    onChunk(value);
  }
}
