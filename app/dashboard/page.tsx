"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { UserService } from "@/services/UserService";
import { User } from "@/types/User";

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await UserService.getUsers();
        setUsers(data);
      } catch (error) {
        console.error("Erro ao carregar usuários:", error);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  async function handleDelete(id: number) {
    const confirmDelete = confirm(
      "Tem certeza que deseja excluir este usuário?",
    );

    if (!confirmDelete) return;

    try {
      await UserService.deleteUser(id);

      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));

      alert("Usuário excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);

      alert("Erro ao excluir usuário.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 via-white to-purple-100">
        <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-violet-100">
          <p className="text-violet-700 font-medium animate-pulse">
            Carregando usuários...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Usuários</h1>

            <p className="text-gray-500 mt-1">
              Gerencie os usuários cadastrados
            </p>
          </div>

          <Link
            href="/"
            className="
              bg-white
              border
              border-violet-200
              text-violet-700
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

        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-xl text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-violet-500"></span>
            {users.length} usuário
            {users.length !== 1 ? "s" : ""} cadastrado
            {users.length !== 1 ? "s" : ""}
          </div>
        </div>

        {users.length === 0 ? (
          <div className="bg-white border border-violet-100 rounded-2xl p-10 text-center shadow-sm">
            <p className="text-gray-500">Nenhum usuário encontrado.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {users.map((user) => (
              <div
                key={user.cpf}
                className="
                  group
                  bg-white/80
                  backdrop-blur-sm
                  border
                  border-violet-100
                  rounded-2xl
                  p-6
                  shadow-sm
                  hover:shadow-2xl
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-violet-200">
                    <img
                      src={
                        user.imagem ||
                        `https://ui-avatars.com/api/?name=${user.nome}`
                      }
                      alt={user.nome}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h2 className="font-semibold text-lg text-gray-900">
                      {user.nome}
                    </h2>

                    <p className="text-sm text-violet-600">Usuário ativo</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-violet-50 rounded-xl p-3">
                    <p className="text-xs uppercase tracking-wide text-violet-500 mb-1">
                      Email
                    </p>

                    <p className="text-sm text-gray-700 break-all">
                      {user.email}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
                      CPF
                    </p>

                    <p className="text-sm text-gray-700">{user.cpf}</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
                      Data de nascimento
                    </p>

                    <p className="text-sm text-gray-700">
                      {user.data_de_nascimento}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Link
                    href={`/editar/${user.id}`}
                    className="
                      text-center
                      flex-1
                      bg-violet-600
                      hover:bg-violet-700
                      text-white
                      py-2.5
                      rounded-xl
                      text-sm
                      font-medium
                      transition
                    "
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => handleDelete(user.id)}
                    className="
                      flex-1
                      border
                      border-red-200
                      text-red-500
                      hover:bg-red-50
                      hover:cursor-pointer
                      py-2.5
                      rounded-xl
                      text-sm
                      font-medium
                      transition
                      "
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
