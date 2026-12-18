import { ChevronRight, House, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { UserForm } from "@/components/forms/UserForm";
import WorkspaceFooter from "@/components/home/WorkspaceFooter";
import WorkspaceHeader from "@/components/home/WorkspaceHeader";

const breadcrumbLink =
  "inline-flex items-center gap-1.5 rounded-sm hover:text-workspace-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-workspace-primary";

export default function RegistrationPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-workspace-background text-workspace-foreground">
      <WorkspaceHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-7 pb-10 sm:px-8">
        <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-1.5 text-xs text-workspace-muted">
          <Link href="/" className={breadcrumbLink}>
            <House aria-hidden="true" className="size-3.5" />
            Início
          </Link>
          <ChevronRight aria-hidden="true" className="size-3" />
          <Link href="/dashboard" className={breadcrumbLink}>Cadastros</Link>
          <ChevronRight aria-hidden="true" className="size-3" />
          <span aria-current="page" className="text-workspace-foreground">Novo cadastro</span>
        </nav>

        <h1 className="mt-5 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
          Novo cadastro
        </h1>
        <p className="mt-1.5 text-sm text-workspace-muted">
          Preencha as informações para adicionar um novo registro ao sistema.
        </p>

        <div className="mt-4">
          <UserForm />
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-workspace-muted">
          <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0" />
          Ambiente de gerenciamento privado
        </p>
      </main>

      <WorkspaceFooter />
    </div>
  );
}
