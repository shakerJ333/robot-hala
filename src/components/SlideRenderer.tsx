import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Maximize2,
  Minimize2,
  Grid3x3,
  X,
  Bot,
} from "lucide-react";
import { slides } from "../data/slides";
import {
  CoverSlide,
  IntroSlide,
  WhatIsAISlide,
  AITypesSlide,
  WhatIsRobotSlide,
  AIRobotRelationSlide,
  AIApplicationsSlide,
} from "./SlidesPart1";
import {
  RobotTypesSlide,
  BenefitsSlide,
  ChallengesSlide,
  AIEducationSlide,
  FutureSlide,
  FactsSlide,
  DiscussionSlide,
  ClosingSlide,
} from "./SlidesPart2";
import { slideTitles } from "../data/slides";

/* map slide kind -> component */
function renderSlide(index: number) {
  const kind = slides[index].kind;
  switch (kind) {
    case "cover":
      return <CoverSlide />;
    case "intro":
      return <IntroSlide />;
    case "what-is-ai":
      return <WhatIsAISlide />;
    case "ai-types":
      return <AITypesSlide />;
    case "what-is-robot":
      return <WhatIsRobotSlide />;
    case "ai-robot-relation":
      return <AIRobotRelationSlide />;
    case "ai-applications":
      return <AIApplicationsSlide />;
    case "robot-types":
      return <RobotTypesSlide />;
    case "benefits":
      return <BenefitsSlide />;
    case "challenges":
      return <ChallengesSlide />;
    case "ai-in-education":
      return <AIEducationSlide />;
    case "future":
      return <FutureSlide />;
    case "facts":
      return <FactsSlide />;
    case "discussion":
      return <DiscussionSlide />;
    case "closing":
      return <ClosingSlide />;
    default:
      return null;
  }
}

export function Presentation() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const goTo = useCallback(
    (i: number) => {
      if (i < 0 || i >= slides.length) return;
      setDirection(i > index ? 1 : -1);
      setIndex(i);
    },
    [index]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  /* keyboard navigation */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "PageDown") {
        // In RTL, ArrowLeft is "next" in flow sense
        setDirection(1);
        setIndex((i) => Math.min(i + 1, slides.length - 1));
      } else if (e.key === "ArrowRight" || e.key === "PageUp") {
        setDirection(-1);
        setIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Home") {
        setDirection(-1);
        setIndex(0);
      } else if (e.key === "End") {
        setDirection(1);
        setIndex(slides.length - 1);
      } else if (e.key === "Escape") {
        if (showGrid) setShowGrid(false);
        else if (isFullscreen && document.fullscreenElement) {
          document.exitFullscreen?.();
        }
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "g" || e.key === "G") {
        setShowGrid((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen, showGrid]);

  /* fullscreen */
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.97,
    }),
  };

  const progress = ((index + 1) / slides.length) * 100;

  return (
    <div
      dir="rtl"
      className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-white"
    >
      {/* outer decorative background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.15),transparent_50%)]" />

      {/* Top bar */}
      <header className="relative z-30 flex items-center justify-between gap-3 px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-extrabold text-white">
              الذكاء الاصطناعي والروبوت
            </div>
            <div className="text-[11px] text-slate-400">
              عرض تقديمي احترافي
            </div>
          </div>
        </div>

        {/* slide counter */}
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold backdrop-blur">
          <span className="text-slate-300">شريحة</span>
          <span className="text-white">{index + 1}</span>
          <span className="text-slate-400">/ {slides.length}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGrid(true)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 backdrop-blur transition hover:bg-white/10"
            title="عرض الشرائح (G)"
          >
            <Grid3x3 className="h-4 w-4" />
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 backdrop-blur transition hover:bg-white/10"
            title="شاشة كاملة (F)"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Progress bar */}
      <div className="relative z-30 h-1 w-full bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-l from-blue-500 via-violet-500 to-fuchsia-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Slide area */}
      <main className="relative z-10 flex min-h-[calc(100vh-110px)] items-center justify-center px-3 py-4 md:px-6 md:py-6">
        <div className="slide-frame relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              {renderSlide(index)}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom navigation */}
      <footer className="relative z-30 flex items-center justify-between gap-3 px-4 py-3 md:px-6">
        <button
          onClick={prev}
          disabled={index === 0}
          className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-slate-200 backdrop-blur transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
          <span className="hidden sm:inline">السابق</span>
        </button>

        <div className="hidden flex-1 items-center justify-center gap-1.5 md:flex">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index
                  ? "w-10 bg-gradient-to-l from-blue-400 to-fuchsia-400"
                  : i < index
                  ? "w-2.5 bg-violet-400/40 hover:bg-violet-400/70"
                  : "w-2.5 bg-white/15 hover:bg-white/30"
              }`}
              title={slideTitles[s.kind]}
              aria-label={`الانتقال إلى شريحة ${i + 1}: ${slideTitles[s.kind]}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={index === slides.length - 1}
          className="group flex items-center gap-2 rounded-xl border border-violet-400/30 bg-gradient-to-l from-blue-500/20 to-violet-500/20 px-3 py-2 text-sm font-semibold text-white backdrop-blur transition hover:from-blue-500/30 hover:to-violet-500/30 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span className="hidden sm:inline">التالي</span>
          <ChevronLeft className="h-4 w-4" />
        </button>
      </footer>

      {/* Floating slide indicator (mobile) */}
      <div className="absolute bottom-20 right-0 left-0 z-20 flex items-center justify-center gap-1.5 md:hidden">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index
                ? "w-6 bg-violet-400"
                : "w-1.5 bg-white/20"
            }`}
            aria-label={slideTitles[s.kind]}
          />
        ))}
      </div>

      {/* Grid overlay */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
            onClick={() => setShowGrid(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur md:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-white">
                  نظرة عامة على الشرائح
                </h3>
                <button
                  onClick={() => setShowGrid(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                  aria-label="إغلاق"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      goTo(i);
                      setShowGrid(false);
                    }}
                    className={`group relative overflow-hidden rounded-xl border p-3 text-right transition ${
                      i === index
                        ? "border-violet-400 bg-violet-500/15"
                        : "border-white/10 bg-white/5 hover:border-white/30"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between text-[10px]">
                      <span className="font-bold text-violet-300">
                        {i + 1}
                      </span>
                      <span className="text-slate-400">/{slides.length}</span>
                    </div>
                    <div className="text-sm font-bold text-white">
                      {slideTitles[s.kind]}
                    </div>
                    <div className="mt-2 h-12 rounded-md bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-fuchsia-500/20" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard hint (first time) */}
      <KeyboardHint />
    </div>
  );
}

/* small bottom-left hint that fades out */
function KeyboardHint() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 5000);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="fixed bottom-20 left-3 z-30 hidden max-w-xs rounded-xl border border-white/10 bg-slate-900/80 p-3 text-[11px] text-slate-300 backdrop-blur md:block"
    >
      <div className="mb-1 font-bold text-white">اختصارات لوحة المفاتيح</div>
      <div>← → للتنقل • G للشرائح • F لملء الشاشة</div>
    </motion.div>
  );
}
