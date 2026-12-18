import { z } from "zod";

export const UserSchema = z.object({
  nome: z.string().trim().min(3, "Nome muito curto").max(200),
  email: z.email("E-mail inválido").max(254),
  cpf: z.string().regex(/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/, "CPF deve ter 11 dígitos"),
  data_de_nascimento: z.iso.date(),
  imagem: z.union([z.literal(""), z.url({ protocol: /^https?$/ }).max(2048)]).optional(),
});

export const UserFormSchema = UserSchema.strict();
export type UserForm = z.infer<typeof UserFormSchema>;
export type User = UserForm & { id: number };
