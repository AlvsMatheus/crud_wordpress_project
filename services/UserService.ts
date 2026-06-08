import { UserSchema } from "@/types/User";
import axios from "axios";

const username = process.env.NEXT_PUBLIC_WP_USERNAME
const appPassword = process.env.NEXT_PUBLIC_WP_APP_PASSWORD
const token = btoa(`${username}:${appPassword}`);

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_WP_API_URL ,
  headers: {
    Authorization: `Basic ${token}`
  }
});

export const UserService = {
  getUsers: async () => {
    const response = await api.get("/posts");
   

    const validatedUsers = response.data.map((post: any) => {
       console.log("conteudo do post", post)
      const result = UserSchema.safeParse(post.acf);

      if (!result.success) {
        console.error(
          `Erro de validação no post ID ${post.id}`,
          result.error.format(),
        );
        return null;
      }
      return { id: post.id, ...result.data };
    });

    return validatedUsers.filter((user: any) => user !== null);
  },

  createUser: async (userData: any) => {
    return await api.post("/posts", {
      title: userData.nome,
      status: "publish",
      acf: {
      nome: userData.nome,
      email: userData.email,
      cpf: userData.cpf,
      senha: userData.senha,
      imagem: userData.imagem,
      data_de_nascimento: userData.data_de_nascimento,
    },
    });
  },

  getUserById: async (id: number) => {
  const response = await api.get(`/posts/${id}`);

  const result = UserSchema.safeParse(response.data.acf);

  if (!result.success) {
    throw new Error("Usuário inválido");
  }

  return {
    id: response.data.id,
    ...result.data,
  };
},


  updateUser: async (id: number, userData: any) => {
    return await api.post(`/posts/${id}`, {
      title: userData.nome,

      acf: {
        nome: userData.nome,
        email: userData.email,
        cpf: userData.cpf,
        senha: userData.senha,
        imagem: userData.imagem,
        data_de_nascimento: userData.data_de_nascimento
      }
    })
  },

  deleteUser: async (id: number) => {
    return await api.delete(`/posts/${id}?force=true`);
  },
};
