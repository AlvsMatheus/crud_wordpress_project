"use client";

import { Layers } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export default function WorkspaceHeader() {
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState(false);

  async function signOut() {
    setSigningOut(true);
    setError(false);

    try {
      const response = await fetch("/api/session", { method: "DELETE" });
      if (response.ok) {
        window.location.replace("/login");
        return;
      }
    } catch {
      // Show the same feedback for HTTP and network failures.
    }

    setError(true);
    setSigningOut(false);
  }

  return (
    <header className="border-b border-workspace-border bg-workspace-surface">
      <div className="flex min-h-15 items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-workspace-primary text-white">
            <Layers aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p className="text-sm leading-tight font-semibold">Headless CRUD</p>
            <p className="mt-0.5 text-xs leading-tight text-workspace-muted">Workspace</p>
          </div>
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={signOut}
          disabled={signingOut}
          className="h-9 px-2.5 text-xs text-workspace-muted hover:bg-workspace-primary-subtle hover:text-workspace-primary focus-visible:ring-workspace-primary/70 motion-reduce:transition-none motion-reduce:active:translate-y-0"
        >
          {signingOut ? "Saindo…" : "Sair"}
        </Button>
      </div>

      {error && (
        <p role="alert" className="px-5 pb-3 text-right text-xs text-workspace-destructive sm:px-8">
          Não foi possível sair.
        </p>
      )}
    </header>
  );
}
