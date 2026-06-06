import { motion } from "framer-motion";

/* ============================================================
   Decorative background used inside the 16:9 slide frame.
   Subtle, professional, non-distracting.
   ============================================================ */
export function SlideBackground({
  variant = "default",
}: {
  variant?: "default" | "soft" | "vivid";
}) {
  const a =
    variant === "vivid"
      ? "from-indigo-600/30 via-violet-600/20 to-fuchsia-600/30"
      : variant === "soft"
      ? "from-blue-600/15 via-indigo-600/10 to-purple-600/20"
      : "from-blue-700/20 via-indigo-700/15 to-purple-700/25";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* base gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${a}`}
        aria-hidden
      />
      {/* grid */}
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      {/* blurred blobs */}
      <motion.div
        aria-hidden
        className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-violet-500/30 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/15 blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(2,6,23,0.55) 100%)",
        }}
        aria-hidden
      />
    </div>
  );
}

/* ============================================================
   Slide header: small label + big gradient title.
   ============================================================ */
export function SlideHeader({
  label,
  title,
  accent = "from-blue-400 via-violet-400 to-fuchsia-400",
}: {
  label?: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="mb-6">
      {label && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-violet-200 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          {label}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className={`text-3xl font-extrabold leading-tight md:text-5xl bg-gradient-to-l ${accent} bg-clip-text text-transparent`}
      >
        {title}
      </motion.h2>
    </div>
  );
}

/* ============================================================
   Decorative corner ornament for the slide frame.
   ============================================================ */
export function CornerOrnament() {
  return (
    <>
      <div className="pointer-events-none absolute top-4 left-4 h-10 w-10 border-t-2 border-l-2 border-violet-400/40 rounded-tl-lg" />
      <div className="pointer-events-none absolute top-4 right-4 h-10 w-10 border-t-2 border-r-2 border-blue-400/40 rounded-tr-lg" />
      <div className="pointer-events-none absolute bottom-4 left-4 h-10 w-10 border-b-2 border-l-2 border-blue-400/40 rounded-bl-lg" />
      <div className="pointer-events-none absolute bottom-4 right-4 h-10 w-10 border-b-2 border-r-2 border-violet-400/40 rounded-br-lg" />
    </>
  );
}
