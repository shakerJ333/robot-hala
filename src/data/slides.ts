export type SlideKind =
  | "cover"
  | "intro"
  | "what-is-ai"
  | "ai-types"
  | "what-is-robot"
  | "ai-robot-relation"
  | "ai-applications"
  | "robot-types"
  | "benefits"
  | "challenges"
  | "ai-in-education"
  | "future"
  | "facts"
  | "discussion"
  | "closing";

export interface Slide {
  id: number;
  kind: SlideKind;
  title?: string;
  subtitle?: string;
  presenter?: string;
  occasion?: string;
}

export const slides: Slide[] = [
  { id: 1, kind: "cover" },
  { id: 2, kind: "intro" },
  { id: 3, kind: "what-is-ai" },
  { id: 4, kind: "ai-types" },
  { id: 5, kind: "what-is-robot" },
  { id: 6, kind: "ai-robot-relation" },
  { id: 7, kind: "ai-applications" },
  { id: 8, kind: "robot-types" },
  { id: 9, kind: "benefits" },
  { id: 10, kind: "challenges" },
  { id: 11, kind: "ai-in-education" },
  { id: 12, kind: "future" },
  { id: 13, kind: "facts" },
  { id: 14, kind: "discussion" },
  { id: 15, kind: "closing" },
];

export const slideTitles: Record<SlideKind, string> = {
  cover: "صفحة الغلاف",
  intro: "مقدمة",
  "what-is-ai": "ما هو الذكاء الاصطناعي؟",
  "ai-types": "أنواع الذكاء الاصطناعي",
  "what-is-robot": "ما هو الروبوت؟",
  "ai-robot-relation": "العلاقة بين الذكاء الاصطناعي والروبوت",
  "ai-applications": "تطبيقات الذكاء الاصطناعي",
  "robot-types": "أنواع الروبوتات",
  benefits: "الفوائد",
  challenges: "التحديات والمخاطر",
  "ai-in-education": "الذكاء الاصطناعي في التعليم",
  future: "المستقبل",
  facts: "حقائق مدهشة",
  discussion: "أسئلة ونقاش",
  closing: "الخاتمة",
};
