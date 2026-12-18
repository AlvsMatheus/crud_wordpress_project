"use client";

import { useEffect, useState } from "react";
import { UserService } from "@/services/UserService";
import { User } from "@/types/User";
import { UserForm } from "@/components/forms/UserForm";
import { useParams } from "next/navigation";

export default function EditUserPage() {
  const params = useParams();

  const [user, setUser] = useState<User | null>(null);

  const [failed, setFailed] = useState(false);
  useEffect(() => {
    async function loadUser() {
      const data = await UserService.getUserById(
        Number(params.id)
      );

      setUser(data);
    }

    loadUser().catch(() => setFailed(true));
  }, [params.id]);

  if (failed) return <p role="alert">Não foi possível carregar o usuário.</p>;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 via-white to-purple-100">
        <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-violet-100">
          <p className="text-violet-700 font-medium animate-pulse">
            Carregando dados do usuário...
          </p>
        </div>
      </div>
    );
  }

  return <UserForm defaultValues={user} />;
}