import { Check, UserRound } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { Control } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage, useFormField } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { UserForm } from "@/types/User";

const personalFields = [
  { name: "nome", label: "Nome completo", placeholder: "Ex.: Ana Silva", autoComplete: "name" },
  { name: "email", label: "E-mail", type: "email", placeholder: "nome@exemplo.com", autoComplete: "email" },
  { name: "cpf", label: "CPF", placeholder: "000.000.000-00", inputMode: "numeric" },
  { name: "data_de_nascimento", label: "Data de nascimento", type: "date", autoComplete: "bday" },
] as const satisfies readonly ({ name: keyof UserForm; label: string } & ComponentProps<typeof Input>)[];

const inputStyle = "h-10 border-workspace-border focus-visible:border-workspace-primary focus-visible:ring-workspace-primary/25 motion-reduce:transition-none";

function ProfileImageHelp() {
  const { formDescriptionId } = useFormField();

  return (
    <p id={formDescriptionId} className="text-xs text-workspace-muted">
      Informe a URL de uma imagem de perfil.
    </p>
  );
}

interface NewRegistrationFormProps {
  control: Control<UserForm>;
  onSubmit: NonNullable<ComponentProps<"form">["onSubmit"]>;
  isSubmitting: boolean;
}

export default function NewRegistrationForm({
  control,
  onSubmit,
  isSubmitting,
}: NewRegistrationFormProps) {
  return (
    <form
      method="post"
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="personal-information"
      className="rounded-xl border border-workspace-border bg-workspace-surface"
    >
      <header className="flex items-center gap-3 border-b border-workspace-border px-4 py-5 sm:px-6">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-workspace-primary-subtle text-workspace-primary">
          <UserRound aria-hidden="true" className="size-4" />
        </span>
        <div>
          <h2 id="personal-information" className="text-base font-semibold">Informações pessoais</h2>
          <p className="mt-0.5 text-xs text-workspace-muted">Dados de identificação do cadastro.</p>
        </div>
      </header>

      <div className="px-4 py-5 sm:px-6 sm:py-6">
        <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
          {personalFields.map(({ name, label, ...inputProps }) => (
            <FormField
              key={name}
              control={control}
              name={name}
              render={({ field }) => (
                <FormItem className="min-w-0 space-y-1.5">
                  <FormLabel className="flex flex-wrap items-baseline gap-1">
                    {label}
                    <span aria-hidden="true" className="text-workspace-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input required className={inputStyle} {...inputProps} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-workspace-border pt-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-workspace-primary-subtle text-workspace-primary">
            <UserRound aria-hidden="true" className="size-5" />
          </span>
          <FormField
            control={control}
            name="imagem"
            render={({ field }) => (
              <FormItem className="min-w-0 flex-1 space-y-1.5">
                <FormLabel>Imagem de perfil (opcional)</FormLabel>
                <FormControl>
                  <Input
                    type="url"
                    placeholder="https://exemplo.com/imagem.jpg"
                    className={inputStyle}
                    {...field}
                  />
                </FormControl>
                <ProfileImageHelp />
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-workspace-border px-4 py-4 sm:px-6">
        <p className="text-xs text-workspace-muted">* Campos obrigatórios</p>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Button
            asChild
            variant="outline"
            className="h-10 border-workspace-border focus-visible:ring-workspace-primary/70 motion-reduce:transition-none"
          >
            <Link href="/dashboard">Cancelar</Link>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-10 bg-workspace-primary px-3 text-white hover:bg-workspace-primary/90 focus-visible:ring-workspace-primary/70 motion-reduce:transition-none"
          >
            <Check aria-hidden="true" className="size-4" />
            {isSubmitting ? "Enviando…" : "Criar cadastro"}
          </Button>
        </div>
      </div>
    </form>
  );
}
