import { motion } from "framer-motion";

interface ActionCardProps {
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  accentColor: string;
  glowColor: string;
  gradientFrom: string;
  gradientTo: string;
  delay: number;
  onClick?: () => void;
}

export default function ActionCard({
  label,
  sublabel,
  icon,
  accentColor,
  glowColor,
  gradientFrom,
  gradientTo,
  onClick,
}: ActionCardProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4,  ease: "easeOut" }}
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="group relative flex h-40 w-40 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border p-5 text-center focus:outline-none sm:h-64 sm:w-64 md:h-72 md:w-72"
      style={{
        background: `linear-gradient(145deg, ${gradientFrom}, ${gradientTo})`,
        borderColor: accentColor,
        boxShadow: `0 0 30px ${glowColor}, 0 0 60px ${glowColor}40, inset 0 1px 0 ${accentColor}60`,
      }}
    >
      {/* Brilho interno animado */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${accentColor}30, transparent 70%)`,
        }}
      />

      {/* Borda superior luminosa */}
      <div
        className="absolute left-6 right-6 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
      />

      {/* Ícone */}
      <motion.div
        className="flex h-16 w-16 items-center justify-center rounded-xl"
        style={{
          background: `${accentColor}20`,
          border: `1px solid ${accentColor}60`,
          color: accentColor,
        }}
        whileHover={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.4 }}
      >
        {icon}
      </motion.div>

      {/* Texto */}
      <div className="flex flex-col gap-1">
        <span
          className="font-mono text-lg font-bold tracking-widest"
          style={{ color: accentColor, textShadow: `0 0 12px ${accentColor}` }}
        >
          {label}
        </span>
        <span
          className="font-mono text-sm font-bold tracking-widest"
          style={{ color: accentColor, textShadow: `0 0 12px ${accentColor}` }}
        >
          {sublabel}
        </span>
      </div>

      {/* Barra inferior decorativa */}
      <div className="absolute bottom-4 left-8 right-8 h-1 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </motion.button>
  );
}


