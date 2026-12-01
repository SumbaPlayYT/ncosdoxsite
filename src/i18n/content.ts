import {
  CATEGORY_LABELS,
  CONSULTATION_STEPS,
  EXPERT_INFO,
  FAQ_ITEMS,
  PRODUCTS,
  TRUST_CARDS,
  type FAQItem,
  type Product,
} from "@/config";
import type { Lang } from "./config";
import {
  KK_BIO,
  KK_CATEGORY_LABELS,
  KK_COMPANY,
  KK_FAQ,
  KK_PRODUCTS,
  KK_STEPS,
  KK_TRUST_CARDS,
} from "./kk-content";

export type SiteContent = {
  companyName: string;
  legalAddress: string;
  officeAddress: string;
  bio: string[];
  trustCards: { title: string; description: string }[];
  steps: { step: string; title: string; description: string }[];
  faq: FAQItem[];
  categoryLabels: Record<Product["category"], string>;
  products: Product[];
};

const ru: SiteContent = {
  companyName: EXPERT_INFO.companyName,
  legalAddress: EXPERT_INFO.legalAddress,
  officeAddress: EXPERT_INFO.officeAddress,
  bio: EXPERT_INFO.bio,
  trustCards: TRUST_CARDS,
  steps: CONSULTATION_STEPS,
  faq: FAQ_ITEMS,
  categoryLabels: CATEGORY_LABELS,
  products: PRODUCTS,
};

const kk: SiteContent = {
  ...KK_COMPANY,
  bio: KK_BIO,
  trustCards: KK_TRUST_CARDS,
  steps: KK_STEPS,
  faq: KK_FAQ,
  categoryLabels: KK_CATEGORY_LABELS,
  products: PRODUCTS.map((p) => ({ ...p, ...KK_PRODUCTS[p.id] })),
};

export function getContent(lang: Lang): SiteContent {
  return lang === "kk" ? kk : ru;
}
