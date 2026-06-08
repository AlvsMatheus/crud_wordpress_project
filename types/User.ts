import { z } from "zod";

export const UserSchema = z.object({
  nome: z.string().min(3, "Nome muito curto"),
  email: z.string().email("E-mail inválido"),
  cpf: z.string().min(11, "CPF deve ter 11 dígitos"),
  senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  data_de_nascimento: z.string(),
  imagem: z.any().optional(),
});

export const UserFormSchema = UserSchema.extend({
  confirmar_senha: z.string().min(6),
}).refine((data) => data.senha === data.confirmar_senha, {
  message: "As senhas não coincidem",
  path: ["confirmar_senha"],
});

export type UserForm = z.infer<typeof UserFormSchema>;
export type User = z.infer<typeof UserSchema> & {
  id: number;
};