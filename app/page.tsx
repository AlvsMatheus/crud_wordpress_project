import { LayoutDashboard, ShieldCheck, UserPlus } from "lucide-react";

import ActionCard from "@/components/home/ActionCard";
import WorkspaceFooter from "@/components/home/WorkspaceFooter";
import WorkspaceHeader from "@/components/home/WorkspaceHeader";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-workspace-background text-workspace-foreground">
      <WorkspaceHeader />

      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8 sm:py-16">
        <div className="w-full max-w-[1000px]">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-workspace-primary">
              WORKSPACE / VISÃO GERAL
            </p>
            <h1 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-bold tracking-tight text-balance">
              Gerenciamento de cadastros.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-pretty text-workspace-muted sm:text-base">
              Crie, organize e gerencie seus registros em um único lugar.
            </p>
          </div>

          <div className="mx-auto mt-9 grid gap-4 sm:grid-cols-2 sm:gap-6 md:mt-12 md:w-[76%] lg:w-[88%] xl:w-full">
            <ActionCard
              title="Cadastros"
              description="Visualize e gerencie os registros existentes."
              action="Acessar dashboard"
              href="/dashboard"
              icon={LayoutDashboard}
            />
            <ActionCard
              title="Novo cadastro"
              description="Adicione um novo registro ao sistema."
              action="Criar cadastro"
              href="/cadastro"
              icon={UserPlus}
            />
          </div>

          <p className="mt-8 flex items-center justify-center gap-1.5 text-center text-xs text-workspace-muted sm:mt-10">
            <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-workspace-foreground" />
            Ambiente de gerenciamento privado
          </p>
        </div>
      </main>

      <WorkspaceFooter />
    </div>
  );
}
