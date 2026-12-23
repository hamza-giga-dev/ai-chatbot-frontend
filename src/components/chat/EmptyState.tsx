import { BookOpen, Code, Lightbulb, PenLine, Plus } from "lucide-react";

const suggestions = [
  { text: "Explain React Server Components", Icon: BookOpen, tone: "bg-amber-100 text-amber-800" },
  { text: "Review my code for bugs", Icon: Code, tone: "bg-sky-100 text-sky-800" },
  { text: "Brainstorm side project ideas", Icon: Lightbulb, tone: "bg-emerald-100 text-emerald-800" },
  { text: "Draft a professional email", Icon: PenLine, tone: "bg-rose-100 text-rose-800" },
];

export function EmptyState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-center gap-8 py-6">
      <h2 className="text-center text-3xl font-bold">What can I help you with?</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {suggestions.map(({ text, Icon, tone }) => (
          <button key={text} type="button" onClick={() => onPick(text)} className="flex items-center gap-3 rounded-2xl border border-line p-3 text-left transition-colors hover:bg-panel">
            <span className={`grid size-14 shrink-0 place-items-center rounded-xl ${tone}`}><Icon aria-hidden /></span>
            <span className="flex-1">{text}</span>
            <Plus size={16} className="text-muted" aria-hidden />
          </button>
        ))}
      </div>
    </div>
  );
}
