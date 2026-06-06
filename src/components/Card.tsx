import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "../utils/cn";

interface CardProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  index?: number;
  className?: string;
  variant?: "default" | "blue" | "purple" | "pink" | "cyan" | "amber" | "emerald";
  highlight?: string;
}

const variantMap: Record<NonNullable<CardProps["variant"]>, {
  ring: string;
  iconBg: string;
  iconColor: string;
  glow: string;
}> = {
  default: {
    ring: "ring-white/10 hover:ring-violet-300/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-violet-600",
    iconColor: "text-white",
    glow: "from-blue-500/0 to-violet-500/0",
  },
  blue: {
    ring: "ring-blue-400/20 hover:ring-blue-300/50",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    iconColor: "text-white",
    glow: "from-blue-500/10 to-cyan-500/10",
  },
  purple: {
    ring: "ring-violet-400/20 hover:ring-violet-300/50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    iconColor: "text-white",
    glow: "from-violet-500/10 to-purple-500/10",
  },
  pink: {
    ring: "ring-pink-400/20 hover:ring-pink-300/50",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    iconColor: "text-white",
    glow: "from-pink-500/10 to-rose-500/10",
  },
  cyan: {
    ring: "ring-cyan-400/20 hover:ring-cyan-300/50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-sky-500",
    iconColor: "text-white",
    glow: "from-cyan-500/10 to-sky-500/10",
  },
  amber: {
    ring: "ring-amber-400/20 hover:ring-amber-300/50",
    iconBg: "bg-gradient-to-br from-amber-500 to-orange-500",
    iconColor: "text-white",
    glow: "from-amber-500/10 to-orange-500/10",
  },
  emerald: {
    ring: "ring-emerald-400/20 hover:ring-emerald-300/50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
    iconColor: "text-white",
    glow: "from-emerald-500/10 to-teal-500/10",
  },
};

export function Card({
  icon: Icon,
  title,
  description,
  index = 0,
  className,
  variant = "default",
  highlight,
}: CardProps) {
  const v = variantMap[variant];
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 * index, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white/5 p-4 ring-1 backdrop-blur-md transition-all duration-300",
        v.ring,
        className
      )}
    >
      {/* hover glow */}
      <div
        className={cn(
          "pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          v.glow
        )}
        aria-hidden
      />
      <div className="relative flex items-start gap-3">
        {Icon && (
          <div
            className={cn(
              "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl shadow-lg",
              v.iconBg
            )}
          >
            <Icon className={cn("h-5 w-5", v.iconColor)} strokeWidth={2.2} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white">{title}</h3>
            {highlight && (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-violet-200">
                {highlight}
              </span>
            )}
          </div>
          {description && (
            <p className="mt-1 text-sm leading-relaxed text-slate-200/85">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
