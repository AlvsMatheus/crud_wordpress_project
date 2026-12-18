"use client";

import { ChevronRight, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import WorkspaceFooter from "@/components/home/WorkspaceFooter";
import WorkspaceHeader from "@/components/home/WorkspaceHeader";
import { Button } from "@/components/ui/button";
import { UserService } from "@/services/UserService";
import type { User } from "@/types/User";

const avatarColors = [
  "bg-workspace-primary-subtle text-workspace-primary",
  "bg-sky-100 text-sky-800",
  "bg-emerald-100 text-emerald-800",
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-workspace-primary";

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      try {
        const data = await UserService.getUsers();
        if (active) {
          setUsers(data);
          setStatus("ready");
        }
      } catch {
        if (active) setStatus("error");
      }
    }

    void loadUsers();
    return () => { active = false; };
  }, []);

  async function handleDelete(id: number) {
    if (!confirm("Tem certeza que deseja excluir este cadastro?")) return;

    try {
      await UserService.deleteUser(id);
      setUsers((current) => current.filter((user) => user.id !== id));
      alert("Cadastro excluído com sucesso!");
    } catch {
      alert("Não foi possível excluir o cadastro.");
    }
  }

  const count = users.length;
  const recordLabel = count === 1 ? "registro" : "registros";

  return (
    <div className="flex min-h-dvh flex-col bg-workspace-background text-workspace-foreground">
      <WorkspaceHeader />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 pt-8 pb-10 sm:px-8 sm:pt-9">
        <nav aria-label="Navegação estrutural" className="flex items-center gap-1.5 text-xs text-workspace-muted">
          <Link href="/" className={`rounded-sm hover:text-workspace-primary ${focusRing}`}>
            Início
          </Link>
          <ChevronRight aria-hidden="true" className="size-3" />
          <span aria-current="page">Cadastros</span>
        </nav>

        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-5 gap-y-4">
          <div>
            <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">Cadastros</h1>
            <p className="mt-1.5 text-sm text-workspace-muted">
              Visualize e gerencie os registros do sistema.
            </p>
          </div>

          <Button
            asChild
            className="h-10 gap-1.5 bg-workspace-primary px-4 text-white hover:bg-workspace-primary/90 focus-visible:ring-workspace-primary/70 motion-reduce:transition-none"
          >
            <Link href="/cadastro">
              <Plus aria-hidden="true" className="size-4" />
              Novo cadastro
            </Link>
          </Button>
        </div>

        <section aria-labelledby="registrations-title" className="mt-8 rounded-xl border border-workspace-border bg-workspace-surface">
          <div className="px-4 py-5 sm:px-7">
            <h2 id="registrations-title" className="font-semibold">Todos os cadastros</h2>
            <p role="status" className="mt-1 text-xs text-workspace-muted">
              {status === "loading" && "Carregando registros…"}
              {status === "ready" && `${count} ${recordLabel} ${count === 1 ? "encontrado" : "encontrados"}`}
            </p>
          </div>

          {status === "error" && (
            <p role="alert" className="border-t border-workspace-border px-4 py-8 text-sm text-workspace-destructive sm:px-7">
              Não foi possível carregar os cadastros.
            </p>
          )}

          {status === "ready" && (
            <>
              <div
                role="region"
                aria-label="Tabela de cadastros"
                tabIndex={0}
                className={`relative overflow-x-auto ${focusRing}`}
              >
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead className="border-y border-workspace-border bg-workspace-background/40 text-xs text-workspace-muted">
                    <tr>
                      <th scope="col" className="w-1/4 px-4 py-3 font-medium sm:px-7">Nome</th>
                      <th scope="col" className="w-1/4 px-4 py-3 font-medium">E-mail</th>
                      <th scope="col" className="w-[12%] px-4 py-3 font-medium">CPF</th>
                      <th scope="col" className="w-[22%] px-4 py-3 font-medium">Nascimento</th>
                      <th scope="col" className="px-4 py-3 font-medium sm:pr-7">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-workspace-border">
                    {users.map((user, index) => (
                      <tr key={user.id}>
                        <th scope="row" className="px-4 py-4 font-medium sm:px-7">
                          <div className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${avatarColors[index % avatarColors.length]}`}
                            >
                              {user.nome.split(/\s+/).slice(0, 2).map((name) => name[0]).join("").toUpperCase()}
                            </span>
                            <span className="wrap-anywhere">{user.nome}</span>
                          </div>
                        </th>
                        <td className="px-4 py-4 wrap-anywhere text-workspace-muted">{user.email}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-workspace-muted">
                          <span aria-hidden="true">***.***.***-**</span>
                          <span className="sr-only">CPF oculto</span>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-workspace-muted">
                          <time dateTime={user.data_de_nascimento}>
                            {user.data_de_nascimento.split("-").reverse().join("/")}
                          </time>
                        </td>
                        <td className="px-4 py-4 sm:pr-7">
                          <div className="flex items-center gap-4 text-xs font-semibold">
                            <Link
                              href={`/editar/${user.id}`}
                              aria-label={`Editar cadastro de ${user.nome}`}
                              className={`rounded-sm text-workspace-primary hover:underline ${focusRing}`}
                            >
                              Editar
                            </Link>
                            <button
                              type="button"
                              onClick={() => void handleDelete(user.id)}
                              aria-label={`Excluir cadastro de ${user.nome}`}
                              className={`cursor-pointer rounded-sm text-workspace-destructive hover:underline ${focusRing}`}
                            >
                              Excluir
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {count === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-workspace-muted sm:px-7">
                          Nenhum cadastro encontrado.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-workspace-border px-4 py-3 text-xs text-workspace-muted sm:px-7">
                Exibindo {count} de {count} {recordLabel}
              </p>
            </>
          )}
        </section>

        <p className="mt-4 text-xs text-workspace-muted">Ambiente de gerenciamento privado</p>
      </main>

      <WorkspaceFooter />
    </div>
  );
}
