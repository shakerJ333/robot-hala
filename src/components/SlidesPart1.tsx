import { motion } from "framer-motion";
import {
  Brain,
  Bot,
  Sparkles,
  Cpu,
  Eye,
  Mic,
  Car,
  Languages,
  Target,
  Wrench,
  Cpu as CpuIcon,
  Cog,
  Wifi,
  Battery,
  Zap,
  Heart,
  Lightbulb,
  Quote,
  Calendar,
  User,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";
import {
  SlideBackground,
  SlideHeader,
  CornerOrnament,
} from "./Decorative";
import { Card } from "./Card";

/* ============================================================
   SLIDE 1 — COVER
   ============================================================ */
export function CoverSlide() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="vivid" />
      <CornerOrnament />

      {/* Hero image on the left */}
      <div className="absolute inset-y-0 left-0 hidden w-1/2 overflow-hidden md:block">
        <img
          src="/images/hero-robot.jpg"
          alt="روبوت وذكي"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-slate-950/40 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-center p-8 md:p-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/10 px-4 py-1.5 text-sm font-semibold text-violet-200 backdrop-blur">
            <Sparkles className="h-4 w-4" />
            <span>عرض تقديمي تقني</span>
          </div>

          <h1 className="mb-4 text-4xl font-black leading-[1.15] text-white md:text-6xl lg:text-7xl">
            الذكاء الاصطناعي
            <br />
            <span className="bg-gradient-to-l from-blue-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              والروبوت
            </span>
          </h1>

          <p className="mb-8 text-lg font-medium text-slate-200/90 md:text-2xl">
            الثورة التقنية التي تعيد تشكيل المستقبل
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300 md:text-base">
            <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 backdrop-blur">
              <User className="h-4 w-4 text-violet-300" />
              <span>مقدم العرض: فريق التقنية</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 backdrop-blur">
              <Calendar className="h-4 w-4 text-blue-300" />
              <span>أكتوبر 2025</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* floating icons */}
      <motion.div
        aria-hidden
        className="absolute top-8 left-8 hidden md:block"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Brain className="h-10 w-10 text-blue-300/40" />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute bottom-12 left-1/3 hidden md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Bot className="h-12 w-12 text-violet-300/40" />
      </motion.div>
    </div>
  );
}

/* ============================================================
   SLIDE 2 — INTRO
   ============================================================ */
export function IntroSlide() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="default" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="تمهيد"
          title="مقدمة"
          accent="from-blue-400 via-violet-400 to-fuchsia-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          <Card
            variant="blue"
            index={0}
            icon={Brain}
            title="الذكاء الاصطناعي"
            description="فرع من علوم الحاسب يُعنى ببناء أنظمة قادرة على محاكاة القدرات الذهنية البشرية كالتعلم والاستنتاج واتخاذ القرار."
          />
          <Card
            variant="purple"
            index={1}
            icon={Bot}
            title="الروبوت"
            description="آلة ميكانيكية أو إلكترونية مبرمجة لأداء مهام محددة بدقة وسرعة، وقد تعمل باستقلالية تامة أو بإشراف بشري."
          />
          <Card
            variant="pink"
            index={2}
            icon={Lightbulb}
            title="أهمية الموضوع"
            description="أصبح الذكاء الاصطناعي والروبوتات محورًا رئيسيًا في الصناعة والطب والتعليم والحياة اليومية، مما يجعل فهمهما ضرورة عصرية."
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
        >
          <Quote className="h-6 w-6 flex-shrink-0 text-violet-300" />
          <p className="text-sm leading-relaxed text-slate-200 md:text-base">
            <span className="font-bold text-white">لماذا الآن؟</span> لأن
            تقنيات الذكاء الاصطناعي والروبوتات تتسارع بوتيرة غير مسبوقة،
            وتعيد تشكيل سوق العمل والصحة والتعليم وجودة الحياة حول العالم.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 3 — WHAT IS AI
   ============================================================ */
export function WhatIsAISlide() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="soft" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 3"
          title="ما هو الذكاء الاصطناعي؟"
          accent="from-cyan-400 via-blue-400 to-violet-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/10 to-violet-500/10 p-5 backdrop-blur">
              <div className="mb-2 flex items-center gap-2 text-blue-300">
                <Sparkles className="h-5 w-5" />
                <span className="text-sm font-semibold">المفهوم</span>
              </div>
              <p className="text-base leading-relaxed text-white/90">
                الذكاء الاصطناعي (AI) هو قدرة الأنظمة الحاسوبية على تنفيذ
                مهام تتطلب عادةً ذكاءً بشريًا، مثل التعلم، والاستنتاج، وفهم
                اللغة، والتعرف على الصور.
              </p>
            </div>

            <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 p-5 backdrop-blur">
              <div className="mb-3 flex items-center gap-2 text-violet-300">
                <Target className="h-5 w-5" />
                <span className="text-sm font-semibold">الأهداف الأساسية</span>
              </div>
              <ul className="space-y-2 text-sm text-white/90">
                {[
                  "محاكاة الذكاء البشري في الحواسيب",
                  "تحليل البيانات الضخمة بكفاءة",
                  "اتخاذ قرارات دقيقة وسريعة",
                  "أتمتة المهام المتكررة",
                ].map((g) => (
                  <li key={g} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-300" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-sky-500/10 p-5 backdrop-blur">
            <div className="mb-3 flex items-center gap-2 text-cyan-300">
              <Eye className="h-5 w-5" />
              <span className="text-sm font-semibold">
                أمثلة من الحياة اليومية
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Mic, label: "مساعد صوتي", desc: "Siri / Google" },
                { icon: Eye, label: "بصمة الوجه", desc: "فتح الهاتف" },
                { icon: Languages, label: "الترجمة", desc: "ترجمة جوجل" },
                { icon: Car, label: "القيادة", desc: "سيارات ذكية" },
                { icon: Brain, label: "التوصيات", desc: "يوتيوب/نتفلكس" },
                { icon: Sparkles, label: "روبوتات دردشة", desc: "ChatGPT" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10"
                >
                  <item.icon className="mb-1.5 h-5 w-5 text-cyan-300" />
                  <div className="text-sm font-bold text-white">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-300">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 4 — AI TYPES
   ============================================================ */
export function AITypesSlide() {
  const types = [
    {
      key: "narrow",
      title: "الذكاء الاصطناعي الضيق",
      en: "Narrow AI (ANI)",
      icon: Target,
      variant: "blue" as const,
      desc: "متخصص في مهمة واحدة فقط، مثل المساعدات الصوتية أو التعرف على الصور.",
      examples: "Siri، Alexa، أنظمة التوصية",
      level: 25,
    },
    {
      key: "general",
      title: "الذكاء الاصطناعي العام",
      en: "General AI (AGI)",
      icon: Brain,
      variant: "purple" as const,
      desc: "يستطيع فهم وتعلم أي مهمة ذهنية يؤديها الإنسان، ولا يزال في طور البحث.",
      examples: "نماذج بحثية متقدمة",
      level: 65,
    },
    {
      key: "super",
      title: "الذكاء الاصطناعي الفائق",
      en: "Super AI (ASI)",
      icon: Sparkles,
      variant: "pink" as const,
      desc: "يتفوق على الذكاء البشري في جميع المجالات، وهو مفهوم مستقبلي نظري.",
      examples: "سيناريوهات المستقبل",
      level: 95,
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="default" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 4"
          title="أنواع الذكاء الاصطناعي"
          accent="from-violet-400 via-fuchsia-400 to-pink-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-3">
          {types.map((t, i) => (
            <motion.div
              key={t.key}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-all hover:border-white/30"
            >
              {/* top icon */}
              <div className="mb-3 flex items-center justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ${
                    t.variant === "blue"
                      ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                      : t.variant === "purple"
                      ? "bg-gradient-to-br from-violet-500 to-purple-600"
                      : "bg-gradient-to-br from-pink-500 to-rose-500"
                  }`}
                >
                  <t.icon className="h-7 w-7 text-white" />
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-slate-200">
                  {t.en}
                </span>
              </div>

              <h3 className="mb-1 text-xl font-extrabold text-white">
                {t.title}
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-slate-200/85">
                {t.desc}
              </p>

              {/* progress */}
              <div className="mt-auto">
                <div className="mb-1 flex items-center justify-between text-[11px] text-slate-300">
                  <span>مستوى التطور</span>
                  <span className="font-bold text-white">{t.level}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${t.level}%` }}
                    transition={{ delay: 0.4 + i * 0.15, duration: 1 }}
                    className={`h-full rounded-full ${
                      t.variant === "blue"
                        ? "bg-gradient-to-l from-blue-400 to-cyan-400"
                        : t.variant === "purple"
                        ? "bg-gradient-to-l from-violet-400 to-fuchsia-400"
                        : "bg-gradient-to-l from-pink-400 to-rose-400"
                    }`}
                  />
                </div>
                <div className="mt-2 text-[11px] text-slate-300">
                  <span className="font-semibold text-white">أمثلة: </span>
                  {t.examples}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 text-center text-xs text-slate-300 md:text-sm"
        >
          الفارق الجوهري: نطاق المهام، مستوى الفهم، والقدرة على التعميم.
        </motion.p>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 5 — WHAT IS ROBOT
   ============================================================ */
export function WhatIsRobotSlide() {
  const parts = [
    { icon: CpuIcon, label: "المعالج", desc: "العقل المدبر" },
    { icon: Cog, label: "المحركات", desc: "للحركة" },
    { icon: Eye, label: "الحساسات", desc: "للإدراك" },
    { icon: Wifi, label: "الاتصال", desc: "للربط بالشبكة" },
    { icon: Battery, label: "الطاقة", desc: "للتشغيل" },
    { icon: Wrench, label: "الهيكل", desc: "الجسم الميكانيكي" },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="soft" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 5"
          title="ما هو الروبوت؟"
          accent="from-emerald-400 via-cyan-400 to-blue-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-5">
          {/* definition + how it works */}
          <div className="space-y-4 md:col-span-3">
            <div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-5 backdrop-blur">
              <div className="mb-2 flex items-center gap-2 text-emerald-300">
                <Bot className="h-5 w-5" />
                <span className="text-sm font-semibold">التعريف</span>
              </div>
              <p className="text-base leading-relaxed text-white/90">
                الروبوت هو آلة مبرمجة قادرة على تنفيذ المهام بشكل تلقائي،
                مزوّدة بأجهزة استشعار ومشغلات، وقد تعمل باستقلالية تامة أو
                بتوجيه بشري.
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-5 backdrop-blur">
              <div className="mb-3 flex items-center gap-2 text-cyan-300">
                <Zap className="h-5 w-5" />
                <span className="text-sm font-semibold">كيف يعمل؟</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-center text-xs md:text-sm">
                {[
                  { n: "1", t: "استشعار", c: "from-blue-500 to-cyan-500" },
                  { n: "2", t: "تحليل", c: "from-violet-500 to-purple-500" },
                  { n: "3", t: "قرار", c: "from-fuchsia-500 to-pink-500" },
                  { n: "4", t: "تنفيذ", c: "from-emerald-500 to-teal-500" },
                ].map((step, i) => (
                  <div key={step.n} className="flex flex-1 items-center gap-2">
                    <div className="flex-1">
                      <div
                        className={`mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${step.c} text-sm font-extrabold text-white shadow-lg`}
                      >
                        {step.n}
                      </div>
                      <div className="font-bold text-white">{step.t}</div>
                    </div>
                    {i < 3 && (
                      <div className="h-0.5 w-3 flex-shrink-0 bg-white/20" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* components */}
          <div className="md:col-span-2">
            <div className="mb-3 flex items-center gap-2 text-violet-300">
              <Cpu className="h-5 w-5" />
              <span className="text-sm font-semibold">المكونات الأساسية</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {parts.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 * i + 0.2 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur transition-all hover:border-violet-300/40"
                >
                  <div className="mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
                    <p.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-sm font-bold text-white">{p.label}</div>
                  <div className="text-[11px] text-slate-300">{p.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 6 — AI + ROBOT RELATION
   ============================================================ */
export function AIRobotRelationSlide() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="default" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 6"
          title="العلاقة بين الذكاء الاصطناعي والروبوت"
          accent="from-blue-400 via-fuchsia-400 to-violet-400"
        />

        <div className="grid flex-1 grid-cols-1 items-center gap-6 md:grid-cols-2">
          {/* left: equation visual */}
          <div className="relative flex h-full items-center justify-center">
            <div className="flex w-full items-stretch justify-center gap-3 md:gap-5">
              {/* robot card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex-1 rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-500/15 to-cyan-500/15 p-5 text-center backdrop-blur"
              >
                <Bot className="mx-auto mb-2 h-12 w-12 text-blue-300" />
                <div className="text-lg font-extrabold text-white">روبوت</div>
                <div className="text-xs text-slate-300">جسم + حساسات</div>
              </motion.div>

              <div className="flex flex-col items-center justify-center gap-2">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-2xl font-black text-white shadow-lg shadow-violet-500/50"
                >
                  +
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-2xl font-black text-white shadow-lg shadow-emerald-500/50"
                >
                  =
                </motion.div>
              </div>

              {/* AI card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex-1 rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/15 p-5 text-center backdrop-blur"
              >
                <Brain className="mx-auto mb-2 h-12 w-12 text-violet-300" />
                <div className="text-lg font-extrabold text-white">
                  ذكاء اصطناعي
                </div>
                <div className="text-xs text-slate-300">عقل + تعلم</div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-2 right-0 left-0 mx-auto w-fit rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/15 to-orange-500/15 px-5 py-2.5 backdrop-blur"
            >
              <Sparkles className="mb-0.5 inline h-4 w-4 text-amber-300" />
              <span className="text-sm font-bold text-white">
                روبوت ذكي يتعلم ويتخذ القرار باستقلالية
              </span>
            </motion.div>
          </div>

          {/* right: examples */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-amber-300">
              <Heart className="h-5 w-5" />
              <span className="text-sm font-semibold">أمثلة تطبيقية</span>
            </div>
            <div className="space-y-3">
              {[
                {
                  icon: Bot,
                  title: "روبوت التنظيف الذكي",
                  desc: "يتعلم خريطة المنزل ويتجنب العوائق تلقائيًا.",
                },
                {
                  icon: Car,
                  title: "السيارة ذاتية القيادة",
                  desc: "تحلل الطريق وتتخذ قرارات فورية دون سائق.",
                },
                {
                  icon: Heart,
                  title: "الروبوت الجراحي",
                  desc: "ينفذ عمليات دقيقة جدًا بمساعدة ذكاء اصطناعي.",
                },
                {
                  icon: GraduationCap,
                  title: "روبوت تعليمي",
                  desc: "يتفاعل مع الطلاب ويكيّف شرحه حسب مستواهم.",
                },
              ].map((ex, i) => (
                <Card
                  key={ex.title}
                  icon={ex.icon}
                  title={ex.title}
                  description={ex.desc}
                  index={i}
                  variant={
                    ["blue", "purple", "pink", "amber"][i] as
                      | "blue"
                      | "purple"
                      | "pink"
                      | "amber"
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 7 — AI APPLICATIONS
   ============================================================ */
export function AIApplicationsSlide() {
  const apps = [
    {
      icon: GraduationCap,
      title: "التعليم",
      desc: "تعليم مخصص لكل طالب",
      variant: "blue" as const,
    },
    {
      icon: Heart,
      title: "الطب",
      desc: "تشخيص ومساعدة الأطباء",
      variant: "pink" as const,
    },
    {
      icon: Cog,
      title: "الصناعة",
      desc: "أتمتة خطوط الإنتاج",
      variant: "amber" as const,
    },
    {
      icon: Eye,
      title: "الأمن",
      desc: "مراقبة ذكية وتحليل",
      variant: "purple" as const,
    },
    {
      icon: Sparkles,
      title: "التجارة الإلكترونية",
      desc: "توصيات وإعلانات ذكية",
      variant: "emerald" as const,
    },
    {
      icon: Mic,
      title: "المساعدات الذكية",
      desc: "مساعد صوتي شخصي",
      variant: "cyan" as const,
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="soft" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 7"
          title="تطبيقات الذكاء الاصطناعي"
          accent="from-blue-400 via-violet-400 to-fuchsia-400"
        />

        <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {apps.map((app, i) => (
            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-all hover:border-white/30"
            >
              <div
                className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ${
                  app.variant === "blue"
                    ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                    : app.variant === "pink"
                    ? "bg-gradient-to-br from-pink-500 to-rose-500"
                    : app.variant === "amber"
                    ? "bg-gradient-to-br from-amber-500 to-orange-500"
                    : app.variant === "purple"
                    ? "bg-gradient-to-br from-violet-500 to-purple-600"
                    : app.variant === "emerald"
                    ? "bg-gradient-to-br from-emerald-500 to-teal-500"
                    : "bg-gradient-to-br from-cyan-500 to-sky-500"
                }`}
              >
                <app.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-1 text-lg font-extrabold text-white">
                {app.title}
              </h3>
              <p className="text-sm text-slate-200/85">{app.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
