import { motion } from "framer-motion";
import {
  Cog,
  Heart,
  Shield,
  Rocket,
  TrendingUp,
  AlertTriangle,
  Briefcase,
  Lock,
  Scale,
  Battery,
  TrendingUp as Trend,
  UserX,
  CheckCircle2,
  XCircle,
  Sparkles,
  Cpu,
  MessageSquare,
  PenTool,
  Award,
  Lightbulb,
  Quote as QuoteIcon,
  Star,
  Zap,
  Bot,
  MessageCircle,
  Send,
  GraduationCap,
  Home,
} from "lucide-react";
import {
  SlideBackground,
  SlideHeader,
  CornerOrnament,
} from "./Decorative";
import { Card } from "./Card";

/* ============================================================
   SLIDE 8 — ROBOT TYPES
   ============================================================ */
export function RobotTypesSlide() {
  const types = [
    {
      icon: Cog,
      title: "روبوتات صناعية",
      desc: "للتصنيع والتجميع",
      variant: "blue" as const,
    },
    {
      icon: Heart,
      title: "روبوتات طبية",
      desc: "للجراحة والرعاية",
      variant: "pink" as const,
    },
    {
      icon: GraduationCap,
      title: "روبوتات تعليمية",
      desc: "للطلاب والمعلمين",
      variant: "purple" as const,
    },
    {
      icon: Home,
      title: "روبوتات منزلية",
      desc: "للتنظيف والمساعدة",
      variant: "emerald" as const,
    },
    {
      icon: Shield,
      title: "روبوتات عسكرية",
      desc: "للاستطلاع والإسناد",
      variant: "amber" as const,
    },
    {
      icon: Rocket,
      title: "روبوتات فضائية",
      desc: "لاستكشاف الكواكب",
      variant: "cyan" as const,
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="default" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 8"
          title="أنواع الروبوتات"
          accent="from-emerald-400 via-cyan-400 to-blue-400"
        />

        <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {types.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition-all hover:border-white/30"
            >
              {/* top accent line */}
              <div
                className={`absolute top-0 right-0 left-0 h-1 ${
                  t.variant === "blue"
                    ? "bg-gradient-to-l from-blue-500 to-cyan-400"
                    : t.variant === "pink"
                    ? "bg-gradient-to-l from-pink-500 to-rose-400"
                    : t.variant === "purple"
                    ? "bg-gradient-to-l from-violet-500 to-fuchsia-400"
                    : t.variant === "emerald"
                    ? "bg-gradient-to-l from-emerald-500 to-teal-400"
                    : t.variant === "amber"
                    ? "bg-gradient-to-l from-amber-500 to-orange-400"
                    : "bg-gradient-to-l from-cyan-500 to-sky-400"
                }`}
              />
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl shadow-lg ${
                    t.variant === "blue"
                      ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                      : t.variant === "pink"
                      ? "bg-gradient-to-br from-pink-500 to-rose-500"
                      : t.variant === "purple"
                      ? "bg-gradient-to-br from-violet-500 to-purple-600"
                      : t.variant === "emerald"
                      ? "bg-gradient-to-br from-emerald-500 to-teal-500"
                      : t.variant === "amber"
                      ? "bg-gradient-to-br from-amber-500 to-orange-500"
                      : "bg-gradient-to-br from-cyan-500 to-sky-500"
                  }`}
                >
                  <t.icon className="h-6 w-6 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-extrabold text-white">
                    {t.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-200/85">{t.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 9 — BENEFITS
   ============================================================ */
export function BenefitsSlide() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "زيادة الإنتاجية",
      desc: "إنجاز المهام بسرعة وكفاءة أعلى",
    },
    {
      icon: CheckCircle2,
      title: "تقليل الأخطاء",
      desc: "دقة عالية في تنفيذ العمليات",
    },
    {
      icon: Heart,
      title: "تحسين جودة الحياة",
      desc: "راحة أكبر للمستخدمين",
    },
    {
      icon: Shield,
      title: "تنفيذ المهام الخطرة",
      desc: "الحد من المخاطر على الإنسان",
    },
    {
      icon: Zap,
      title: "تسريع اتخاذ القرار",
      desc: "تحليل فوري لكميات هائلة من البيانات",
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="soft" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 9"
          title="فوائد الذكاء الاصطناعي والروبوتات"
          accent="from-emerald-400 via-cyan-400 to-blue-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-5 backdrop-blur transition-all hover:border-emerald-300/50"
            >
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-emerald-400/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-50" />
              <div className="relative flex items-start gap-3">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg">
                  <b.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-200/85">{b.desc}</p>
                </div>
              </div>
              <div className="absolute bottom-3 left-3 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                فائدة {i + 1}
              </div>
            </motion.div>
          ))}

          {/* motivational tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 to-orange-500/15 p-5 text-center backdrop-blur"
          >
            <Sparkles className="mb-2 h-8 w-8 text-amber-300" />
            <p className="text-sm font-bold text-white">
              مستقبل أكثر ذكاءً
              <br />
              وكفاءة للبشرية
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 10 — CHALLENGES
   ============================================================ */
export function ChallengesSlide() {
  const challenges = [
    {
      icon: UserX,
      title: "فقدان بعض الوظائف",
      desc: "بعض الوظائف التقليدية قد تختفي بفعل الأتمتة.",
      variant: "pink" as const,
    },
    {
      icon: Lock,
      title: "الخصوصية وأمن البيانات",
      desc: "مخاطر تسرب المعلومات وسوء الاستخدام.",
      variant: "amber" as const,
    },
    {
      icon: Scale,
      title: "الجوانب الأخلاقية",
      desc: "التحيز الخوارزمي والمسؤولية في القرارات.",
      variant: "purple" as const,
    },
    {
      icon: Battery,
      title: "الاعتماد المفرط على التقنية",
      desc: "تراجع المهارات البشرية في بعض المجالات.",
      variant: "blue" as const,
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="default" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 10"
          title="التحديات والمخاطر"
          accent="from-rose-400 via-pink-400 to-fuchsia-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
          {challenges.map((c, i) => (
            <Card
              key={c.title}
              icon={c.icon}
              title={c.title}
              description={c.desc}
              index={i}
              variant={c.variant}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 flex items-center gap-3 rounded-2xl border border-rose-400/20 bg-gradient-to-l from-rose-500/10 to-pink-500/10 p-4 backdrop-blur"
        >
          <AlertTriangle className="h-6 w-6 flex-shrink-0 text-rose-300" />
          <p className="text-sm leading-relaxed text-slate-200 md:text-base">
            <span className="font-bold text-white">تنبيه:</span> التعامل المسؤول
            مع هذه التقنيات يستلزم تشريعات واضحة، وتوعية مجتمعية، وتطويرًا
            مستمرًا للمهارات.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 11 — AI IN EDUCATION
   ============================================================ */
export function AIEducationSlide() {
  const items = [
    {
      icon: UserX,
      title: "تعليم شخصي مخصص",
      desc: "محتوى يناسب مستوى وقدرات كل طالب.",
      v: "blue" as const,
    },
    {
      icon: PenTool,
      title: "تصحيح آلي فوري",
      desc: "تقييم مستمر وتغذية راجعة لحظية.",
      v: "purple" as const,
    },
    {
      icon: MessageSquare,
      title: "مساعدات تعليمية ذكية",
      desc: "روبوتات محادثة تجيب على أسئلة الطلاب على مدار الساعة.",
      v: "pink" as const,
    },
    {
      icon: Award,
      title: "مهارات القرن 21",
      desc: "تنمية التفكير النقدي، والإبداع، والتعاون.",
      v: "amber" as const,
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="soft" />
      <CornerOrnament />

      {/* side image */}
      <div className="absolute inset-y-0 left-0 hidden w-2/5 overflow-hidden md:block">
        <img
          src="/images/education-ai.jpg"
          alt="تعليم بالذكاء الاصطناعي"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-slate-950/30 to-slate-950" />
      </div>

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 11"
          title="الذكاء الاصطناعي في التعليم"
          accent="from-blue-400 via-violet-400 to-fuchsia-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {items.map((it, i) => (
            <Card
              key={it.title}
              icon={it.icon}
              title={it.title}
              description={it.desc}
              index={i}
              variant={it.v}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 flex items-center gap-3 rounded-2xl border border-blue-400/20 bg-gradient-to-l from-blue-500/10 to-violet-500/10 p-4 backdrop-blur"
        >
          <Lightbulb className="h-6 w-6 flex-shrink-0 text-amber-300" />
          <p className="text-sm leading-relaxed text-slate-200 md:text-base">
            <span className="font-bold text-white">للمعلمين:</span> استخدام
            أدوات الذكاء الاصطناعي يوفّر وقتًا ثمينًا للتركيز على الإبداع
            والتفاعل الإنساني مع الطلاب.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 12 — FUTURE
   ============================================================ */
export function FutureSlide() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="default" />
      <CornerOrnament />

      {/* side image */}
      <div className="absolute inset-y-0 right-0 hidden w-2/5 overflow-hidden md:block">
        <img
          src="/images/future-tech.jpg"
          alt="مستقبل التقنية"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-950/30 to-slate-950" />
      </div>

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 12"
          title="مستقبل الذكاء الاصطناعي والروبوت"
          accent="from-violet-400 via-fuchsia-400 to-pink-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-extrabold text-white">
              <Sparkles className="h-5 w-5 text-violet-300" />
              التوقعات المستقبلية
            </h3>
            {[
              "روبوتات مرافقة للمسنين وذوي الاحتياجات",
              "سيارات ذاتية القيادة بشكل كامل",
              "أطباء ذكاء اصطناعي للتشخيص الفوري",
              "مدن ذكية تعتمد على البيانات والروبوتات",
            ].map((t, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur"
              >
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">
                  {i + 1}
                </div>
                <span className="text-sm text-white">{t}</span>
              </motion.div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-extrabold text-white">
              <Briefcase className="h-5 w-5 text-emerald-300" />
              وظائف جديدة
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { l: "مهندس الأخلاقيات", i: Scale, c: "from-violet-500 to-purple-600" },
                { l: "مدرب روبوتات", i: Bot, c: "from-blue-500 to-cyan-500" },
                { l: "محلل بيانات", i: Trend, c: "from-emerald-500 to-teal-500" },
                { l: "مصمم تجارب", i: Sparkles, c: "from-amber-500 to-orange-500" },
              ].map((j, i) => (
                <motion.div
                  key={j.l}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur"
                >
                  <div
                    className={`mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${j.c}`}
                  >
                    <j.i className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-xs font-bold text-white">{j.l}</div>
                </motion.div>
              ))}
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-4 backdrop-blur">
              <div className="mb-1 flex items-center gap-2 text-emerald-300">
                <Heart className="h-4 w-4" />
                <span className="text-xs font-semibold">أثرها على المجتمع</span>
              </div>
              <p className="text-sm leading-relaxed text-white/90">
                مزيد من الوقت للإبداع، خدمات صحية أفضل، تعليم مخصص، وحلول
                للتحديات الكبرى كالمناخ والأوبئة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 13 — FACTS
   ============================================================ */
export function FactsSlide() {
  const facts = [
    {
      stat: "85%",
      label: "من تفاعلات خدمة العملاء ستتم بدون بشر بحلول 2025",
      icon: MessageCircle,
      c: "from-blue-500 to-cyan-500",
    },
    {
      stat: "2.5 كوادريليون",
      label: "بايت من البيانات تُولَّد يوميًا في العالم",
      icon: Cpu,
      c: "from-violet-500 to-purple-600",
    },
    {
      stat: "20%",
      label: "نمو سنوي في استخدام الروبوتات الصناعية عالميًا",
      icon: Cog,
      c: "from-emerald-500 to-teal-500",
    },
    {
      stat: "1 من 4",
      label: "وظائف جديدة ستعتمد على الذكاء الاصطناعي",
      icon: Briefcase,
      c: "from-amber-500 to-orange-500",
    },
    {
      stat: "97%",
      label: "دقة بعض أنظمة الذكاء الاصطناعي في تشخيص الأمراض",
      icon: Heart,
      c: "from-pink-500 to-rose-500",
    },
    {
      stat: "روبوت",
      label: "أوبتيموس humanoid من تسلا يستطيع طي الملابس",
      icon: Bot,
      c: "from-cyan-500 to-sky-500",
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="vivid" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col p-8 md:p-12">
        <SlideHeader
          label="الشريحة 13"
          title="حقائق مدهشة"
          accent="from-amber-400 via-pink-400 to-fuchsia-400"
        />

        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {facts.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
            >
              <div
                className={`absolute -top-10 -left-10 h-28 w-28 rounded-full bg-gradient-to-br ${f.c} opacity-25 blur-2xl`}
              />
              <div className="relative">
                <div
                  className={`mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${f.c} shadow-lg`}
                >
                  <f.icon className="h-5 w-5 text-white" />
                </div>
                <div
                  className={`mb-1 bg-gradient-to-l ${f.c} bg-clip-text text-3xl font-black text-transparent md:text-4xl`}
                >
                  {f.stat}
                </div>
                <p className="text-sm leading-relaxed text-slate-200/90">
                  {f.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-slate-300 md:text-sm"
        >
          <Star className="h-4 w-4 text-amber-300" />
          <span>أرقام وتقديرات من تقارير تقنية عالمية حديثة</span>
          <Star className="h-4 w-4 text-amber-300" />
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 14 — DISCUSSION
   ============================================================ */
export function DiscussionSlide() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="default" />
      <CornerOrnament />

      <div className="relative z-10 flex h-full flex-col items-center justify-center p-8 text-center md:p-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-500/10 px-4 py-1.5 text-sm font-semibold text-amber-200 backdrop-blur"
        >
          <MessageCircle className="h-4 w-4" />
          <span>وقت التفاعل</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6 max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl"
        >
          <span className="bg-gradient-to-l from-amber-300 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
            هل تعتقد أن الروبوتات
          </span>
          <br />
          ستصبح جزءًا أساسيًا من حياتنا اليومية؟
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8 text-lg text-slate-200/90 md:text-xl"
        >
          ولماذا؟ 🤔
        </motion.p>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: CheckCircle2,
              title: "نعم، بالتأكيد",
              desc: "بفضل التطور المتسارع وفوائدها الكثيرة",
              c: "from-emerald-500 to-teal-500",
            },
            {
              icon: Lightbulb,
              title: "ربما، بحذر",
              desc: "مع ضرورة وضع ضوابط أخلاقية",
              c: "from-amber-500 to-orange-500",
            },
            {
              icon: XCircle,
              title: "لا، أفضّل التقليدي",
              desc: "الحفاظ على الطابع الإنساني للحياة",
              c: "from-rose-500 to-pink-500",
            },
          ].map((opt, i) => (
            <motion.div
              key={opt.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-all hover:border-white/30"
            >
              <div
                className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${opt.c} shadow-lg`}
              >
                <opt.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-1 text-lg font-extrabold text-white">
                {opt.title}
              </h3>
              <p className="text-sm text-slate-200/85">{opt.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/10 px-5 py-2 text-sm font-semibold text-violet-200 backdrop-blur"
        >
          <Send className="h-4 w-4" />
          <span>شاركنا رأيك في التعليقات</span>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
   SLIDE 15 — CLOSING
   ============================================================ */
export function ClosingSlide() {
  const points = [
    "الذكاء الاصطناعي والروبوتات ليست رفاهية، بل ضرورة للمستقبل.",
    "فرص كبيرة في التعليم والصحة والصناعة والحياة اليومية.",
    "علينا التعلّم والتكيّف مع تطورها بمسؤولية.",
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
      <SlideBackground variant="vivid" />
      <CornerOrnament />

      {/* big background quote */}
      <QuoteIcon
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 text-violet-500/10"
        strokeWidth={1}
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center p-8 text-center md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/10 px-4 py-1.5 text-sm font-semibold text-violet-200 backdrop-blur"
        >
          <Sparkles className="h-4 w-4" />
          <span>الخاتمة</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mb-4 max-w-3xl text-3xl font-black leading-tight text-white md:text-5xl"
        >
          <span className="bg-gradient-to-l from-blue-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            أهم الأفكار
          </span>
        </motion.h2>

        <div className="mb-6 w-full max-w-3xl space-y-2.5 text-right">
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12 }}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur"
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white">
                {i + 1}
              </div>
              <p className="text-base font-semibold text-white md:text-lg">
                {p}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="relative mb-5 max-w-3xl overflow-hidden rounded-2xl border border-amber-400/30 bg-gradient-to-l from-amber-500/15 via-pink-500/15 to-violet-500/15 p-5 backdrop-blur"
        >
          <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-amber-400/30 blur-2xl" />
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg">
              <Lightbulb className="h-6 w-6 text-white" />
            </div>
            <p className="text-base font-bold leading-relaxed text-white md:text-xl">
              "إن فهم الذكاء الاصطناعي والروبوتات اليوم هو
              <span className="mx-1 bg-gradient-to-l from-amber-300 to-pink-300 bg-clip-text text-transparent">
                استثمار
              </span>
              في صناعة مستقبل أفضل."
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, type: "spring" }}
          className="text-center"
        >
          <div className="mb-1 text-2xl font-extrabold text-white md:text-3xl">
            شكرًا لحسن استماعكم
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-300 md:text-base">
            <span>الذكاء الاصطناعي والروبوت</span>
            <Bot className="h-4 w-4 text-violet-300" />
            <span>•</span>
            <span>2025</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
