import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Lock, User, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FrontendRedirect } from "@/components/FrontendRedirect";
import { loginAccess } from "@/lib/quote-access.functions";
import logo from "@/assets/actes-logo.png";

export function AccessLogin({ onOk }: { onOk: (mode: "user" | "admin", password: string) => void }) {
  const login = useServerFn(loginAccess);
  const [mode, setMode] = useState<"user" | "admin" | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return <main dir="rtl" className="flex min-h-screen items-center justify-center bg-background p-6">
    <FrontendRedirect />
    <div className="w-full max-w-sm space-y-6">
      <div className="flex flex-col items-center gap-3"><img src={logo} alt="ACTES أكتس" className="h-20 w-auto" /><h1 className="text-xl font-bold">الدخول إلى أكتس</h1></div>
      <div className="grid grid-cols-2 gap-3">
        <Button variant={mode === "user" ? "default" : "outline"} className="h-14" aria-pressed={mode === "user"} disabled={busy} onClick={() => { setMode("user"); setPassword(""); setError(""); }}><User />مستخدم</Button>
        <Button variant={mode === "admin" ? "default" : "outline"} className="h-14" aria-pressed={mode === "admin"} disabled={busy} onClick={() => { setMode("admin"); setPassword(""); setError(""); }}><ShieldCheck />مسؤول</Button>
      </div>
      {mode && <form className="space-y-3" onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); setError("");
        try { const result = await login({ data: { mode, password } }); onOk(result.mode, result.mode === "admin" ? password : ""); }
        catch { setError("تعذر الدخول؛ تحقق من كلمة المرور والاتصال"); }
        finally { setBusy(false); }
      }}>
        <label htmlFor="access-password" className="block text-sm font-semibold">كلمة مرور {mode === "user" ? "المستخدم" : "المسؤول"}</label>
        <div className="relative"><Lock className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" /><input id="access-password" type="password" autoComplete="current-password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} className="h-10 w-full rounded-md border border-input bg-background pr-9 pl-3 outline-none focus:ring-2 focus:ring-ring" /></div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={busy || !password}>{busy ? "جاري الدخول..." : "دخول"}</Button>
      </form>}
    </div>
  </main>;
}