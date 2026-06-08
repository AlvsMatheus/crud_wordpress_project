"use client";

import Link from "next/link";
import type { UserForm } from "@/types/User";
import { UserFormSchema, User } from "@/types/User";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from "@/components/ui/form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserService } from "@/services/UserService";
import { useRouter } from "next/navigation";

export function UserForm({ defaultValues }: { defaultValues?: User }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const form = useForm<UserForm>({
    resolver: zodResolver(UserFormSchema),

    defaultValues: {
      nome: defaultValues?.nome || "",
      email: defaultValues?.email || "",
      senha: defaultValues?.senha || "",
      confirmar_senha: "",
      cpf: defaultValues?.cpf || "",
      data_de_nascimento: defaultValues?.data_de_nascimento || "",
      imagem: defaultValues?.imagem || "",
    },
  });

  async function onSubmit(values: UserForm) {
    setIsSubmitting(true);

    const { confirmar_senha, ...dadosParaEnvio } = values;

    try {
      if (defaultValues?.id) {
        await UserService.updateUser(defaultValues.id, dadosParaEnvio);

        alert("Usuário atualizado com sucesso!");
      } else {
        await UserService.createUser(dadosParaEnvio);

        alert("Usuário cadastrado com sucesso!");
      }

      router.push("/dashboard");
    } catch (error: any) {
      console.log(error.response?.status);
      console.log(error.response?.data);

      alert("Erro ao salvar usuário.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-100 flex justify-center items-center px-4">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {defaultValues?.id ? "Editar Usuário" : "Criar Conta"}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {defaultValues?.id
                ? "Editar usuario"
                : "Cadastre um novo usuário"}
            </p>
          </div>

          <Link
            href="/"
            className="
              bg-white
              border
              border-violet-200
              text-[#34d399]
              px-5
              py-2.5
              rounded-xl
              shadow-sm
              hover:bg-violet-50
              hover:border-violet-300
              transition
              font-medium
            "
          >
            ← Voltar
          </Link>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="
              bg-white/90
              backdrop-blur-sm
              border
              border-violet-100
              rounded-3xl
              p-6
              shadow-xl
              space-y-1
            "
          >
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-gray-900">
                Informações do usuário
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Preencha os dados abaixo para continuar
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px] uppercase tracking-wide text-gray-500">
                      Nome
                    </FormLabel>

                    <FormControl>
                      <Input
                        className="h-10 text-sm border-violet-100 focus-visible:ring-violet-500"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px] uppercase tracking-wide text-gray-500">
                      Email
                    </FormLabel>

                    <FormControl>
                      <Input
                        type="email"
                        className="h-10 text-sm border-violet-100 focus-visible:ring-violet-500"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cpf"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px] uppercase tracking-wide text-gray-500">
                      CPF
                    </FormLabel>

                    <FormControl>
                      <Input
                        placeholder="000.000.000-00"
                        className="h-10 text-sm border-violet-100 focus-visible:ring-violet-500"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="data_de_nascimento"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px] uppercase tracking-wide text-gray-500">
                      Data de nascimento
                    </FormLabel>

                    <FormControl>
                      <Input
                        type="date"
                        className="h-10 text-sm border-violet-100 focus-visible:ring-violet-500"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="senha"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px] uppercase tracking-wide text-gray-500">
                      Senha
                    </FormLabel>

                    <FormControl>
                      <Input
                        type="password"
                        className="h-10 text-sm border-violet-100 focus-visible:ring-violet-500"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmar_senha"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11px] uppercase tracking-wide text-gray-500">
                      Confirmar senha
                    </FormLabel>

                    <FormControl>
                      <Input
                        type="password"
                        className="h-10 text-sm border-violet-100 focus-visible:ring-violet-500"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="sm:col-span-2 border-t border-violet-100 pt-4">
                <FormField
                  control={form.control}
                  name="imagem"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11px] uppercase tracking-wide text-gray-500">
                        URL da imagem de perfil
                      </FormLabel>

                      <FormControl>
                        <Input
                          type="text"
                          placeholder="https://exemplo.com/foto.jpg"
                          className="h-10 text-sm border-violet-100 focus-visible:ring-violet-500"
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                disabled={isSubmitting}
                type="submit"
                className="
                  sm:col-span-2
                  h-11
                  bg-[#34d399]
                  hover:bg-[#064e3b]
                  text-white
                  text-sm
                  font-medium
                  rounded-xl
                  mt-2
                  shadow-lg
                  shadow-violet-200
                  transition-all
                "
              >
                {isSubmitting
                  ? "Enviando..."
                  : defaultValues?.id
                    ? "Salvar alterações"
                    : "Cadastrar usuário"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
