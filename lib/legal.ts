import data from "@/data/legal.json";

export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "subheading"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };
export type LegalSection = { id: string; label: string; title: string; blocks: LegalBlock[] };
export type LegalContent = { title: string; updatedOn: string; intro: string[]; sections: LegalSection[] };
export type LegalCategory = "customer" | "privacy" | "commercial";
export type LegalDoc = { key: string; slug: string; href: string; title: string; summary: string; updatedOn: string; category: LegalCategory; categoryLabel: string };

export const COMPANY = { entity: "AussiesTech", abn: "65315814160", country: "Australia", brand: "Awwtomation" };

export const LEGAL_DOCS = data.docs as LegalDoc[];
const CONTENT = data.content as unknown as Record<string, LegalContent>;
export const legalDoc = (slug: string) => LEGAL_DOCS.find((d) => d.slug === slug) || null;
export const legalContent = (key: string) => CONTENT[key];

export const LEGAL_CATEGORIES: { id: LegalCategory; label: string; text: string }[] = [
  { id: "customer", label: "Customer terms", text: "The agreement you accept, what the Service may be used for, and what you are responsible for as a customer." },
  { id: "privacy", label: "Privacy and security", text: "How we collect, protect and process account and usage data, the companies that help us, and how the platform is secured." },
  { id: "commercial", label: "Billing and refunds", text: "Renewals, cancellations, plan changes and refunds for paid plans." }
];
