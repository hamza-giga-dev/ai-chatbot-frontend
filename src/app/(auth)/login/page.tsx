import { Button } from "@/components/ui/Button";

// Placeholder UI: connect to your auth provider.
export default function LoginPage() {
  const field = "rounded-lg border border-slate-300 px-3 py-2";
  return (
    <main className="grid h-full place-items-center px-4">
      <form className="flex w-full max-w-sm flex-col gap-3">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <input type="email" aria-label="Email" placeholder="Email" className={field} />
        <input type="password" aria-label="Password" placeholder="Password" className={field} />
        <Button type="button">Sign in</Button>
      </form>
    </main>
  );
}
