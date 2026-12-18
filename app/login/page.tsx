"use client";

import { ArrowRight, Eye, EyeOff, Layers, LockKeyhole, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (response.ok) {
        window.location.replace("/dashboard");
        return;
      }
      setError(response.status === 429 ? "Tente novamente em um minuto." : "Acesso recusado.");
    } catch {
      setError("Não foi possível entrar.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-workspace-background px-4 py-8 text-workspace-foreground">
      <div className="w-full max-w-[342px]">
        <header className="mb-3.5 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-xl bg-workspace-primary text-white">
            <Layers aria-hidden="true" className="size-5" />
          </span>
          <p className="mt-2.5 font-semibold">Headless CRUD</p>
          <p className="mt-2 text-sm text-workspace-muted">Workspace</p>
        </header>

        <form
          method="post"
          onSubmit={login}
          aria-labelledby="login-title"
          className="rounded-[14px] border border-workspace-border bg-workspace-surface p-[18px]"
        >
          <h1 id="login-title" className="text-lg font-semibold">Bem-vindo de volta.</h1>
          <p className="mt-1 text-sm leading-snug text-workspace-muted">
            Informe sua senha para acessar o ambiente de gerenciamento.
          </p>

          <div className="mt-3.5">
            <label htmlFor="password" className="block text-sm font-medium">Senha de acesso</label>
            <div className="relative mt-1">
              <LockKeyhole
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3 my-auto size-3.5 text-workspace-muted"
              />
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Digite sua senha"
                required
                maxLength={512}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "login-error" : undefined}
                className="h-10 border-workspace-border pr-10 pl-8 focus-visible:border-workspace-primary focus-visible:ring-workspace-primary/25 motion-reduce:transition-none"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                aria-controls="password"
                className="absolute inset-y-0 right-1 my-auto text-workspace-muted hover:bg-workspace-primary-subtle hover:text-workspace-primary focus-visible:ring-workspace-primary/70 motion-reduce:transition-none"
              >
                {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </Button>
            </div>
          </div>
          {error && (
            <p id="login-error" role="alert" className="mt-2 text-xs text-workspace-destructive">{error}</p>
          )}

          <Button
            type="submit"
            disabled={pending}
            className="mt-4 h-11 w-full gap-2 bg-workspace-primary text-white hover:bg-workspace-primary/90 focus-visible:ring-workspace-primary/70 motion-reduce:transition-none"
          >
            {pending ? "Acessando…" : "Acessar workspace"}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Button>

          <p className="mt-5 flex items-center justify-center gap-2 border-t border-workspace-border pt-5 pb-1 text-center text-xs text-workspace-muted">
            <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0" />
            Acesso restrito a pessoas autorizadas
          </p>
        </form>

        <footer className="mt-3.5 text-center text-xs text-workspace-muted">Developed by Matheus Alves</footer>
      </div>
    </main>
  );
}