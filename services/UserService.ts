import type { User, UserForm } from "@/types/User";

async function request(path = "", method = "GET", data?: UserForm) {
  const response = await fetch(`/api/registrations${path}`, {
    method,
    headers: data ? { "Content-Type": "application/json" } : undefined,
    body: data ? JSON.stringify(data) : undefined,
    cache: "no-store",
  });

  if (response.status === 401) window.location.assign("/login");
  if (!response.ok) throw new Error("Não foi possível concluir a operação.");
  return response;
}

export const UserService = {
  getUsers: async (): Promise<User[]> => (await request()).json(),
  getUserById: async (id: number): Promise<User> => (await request(`/${id}`)).json(),
  createUser: (data: UserForm) => request("", "POST", data),
  updateUser: (id: number, data: UserForm) => request(`/${id}`, "PATCH", data),
  deleteUser: (id: number) => request(`/${id}`, "DELETE"),
};
