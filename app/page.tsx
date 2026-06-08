"use client";

import Link from "next/link";
import ActionCard from "@/components/home/ActionCard";
import { motion } from "framer-motion";
import { UserPlus, LayoutDashboard, User } from "lucide-react";

// ─── Componente principal ────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#f0f4f8]">
      {/* Fundo com gradiente sutil */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 50%, #ede9fe40, transparent), radial-gradient(ellipse 60% 50% at 80% 50%, #d1fae540, transparent)",
        }}
      />

      {/* ── Header ── */}
      <header className="relative z-10 flex items-center justify-between px-8 py-5">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm font-semibold tracking-widest text-gray-500 uppercase"
        >
          Teste Crud
        </motion.span>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 rounded-full border border-violet-300 bg-white/60 px-4 py-2 backdrop-blur-sm"
        >
          <span className="font-mono text-sm text-gray-600 tracking-wide">
            Dev: <strong className="text-gray-800">Matheus Alves</strong>
          </span>
          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-300 bg-violet-100">
            <User size={14} className="text-violet-600" />
          </div>
        </motion.div>
      </header>

      {/* ── Conteúdo central ── */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center md:justify-evenly gap-12 px-6 py-12">
        {/* Título */}
        <div className="flex flex-col items-center gap-3 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono text-2xl font-bold tracking-widest text-gray-800 uppercase sm:text-3xl md:text-4xl"
          >
            BEM-VINDO AO SEU SISTEMA DE GERENCIAMENTO
          </motion.h1>
        </div>

        {/* Cards */}
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:gap-12">
          {/* Cards */}
          <div className="flex flex-col justify-center items-center gap-10">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-mono text-sm tracking-wide text-gray-500"
            >
              Escolha uma ação para continuar:
            </motion.p>
            <div className="flex gap-10 md:gap-20">
              <Link href="/dashboard">
                <ActionCard
                  label="ACESSAR"
                  sublabel="DASHBOARD"
                  icon={<LayoutDashboard size={32} />}
                  accentColor="#c084fc"
                  glowColor="#a855f7"
                  gradientFrom="#4c1d95"
                  gradientTo="#7c3aed"
                  delay={0.55}
                  onClick={() => console.log("Dashboard")}
                />
              </Link>
              <Link href="/cadastro">
                <ActionCard
                  label="CADASTRAR"
                  sublabel="NOVO USUÁRIO"
                  icon={<UserPlus size={32} />}
                  accentColor="#34d399"
                  glowColor="#10b981"
                  gradientFrom="#064e3b"
                  gradientTo="#059669"
                  delay={0.4}
                  onClick={() => console.log("Cadastrar")}
                />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
