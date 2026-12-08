// Plans, limits and the comparison table for /pricing and the home page.
// Every figure mirrors the product's plan catalog; change it here when a limit changes in the app.

export type PricingTier = "FREE" | "STARTER" | "STUDIO" | "SCALE" | "ENTERPRISE";

export type PricingPlan = {
  tier: PricingTier;
  title: string;
  monthlyUsd?: number;
  annualMonthlyUsd?: number;
    fromMonthlyUsd?: number;
  tagline: string;
    inheritsFrom?: string;
  features: string[];
    addOnLine?: string;
  highlight?: boolean;
  cta?: "signup" | "contact-sales";
};

export const ANNUAL_MONTHS_BILLED = 10;

function annualPerMonth(monthlyUsd: number): number {
  // Shown as a whole number, rounded down: $32.50 reads $32.
  return Math.floor((monthlyUsd * ANNUAL_MONTHS_BILLED) / 12);
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    tier: "FREE",
    title: "Common",
    monthlyUsd: 0,
    annualMonthlyUsd: 0,
    tagline: "For trying Awwtomation with one live workspace, free for good.",
    features: [
      "1 workspace",
      "2 connections",
      "1 team member",
      "Read-only tools from the curated set",
      "Community support",
      "7 days usage history"
    ],
    cta: "signup"
  },
  {
    tier: "STARTER",
    title: "Rare",
    monthlyUsd: 39,
    annualMonthlyUsd: annualPerMonth(39),
    tagline: "For one operator looking after a few accounts.",
    features: [
      "3 workspaces",
      "15 connections",
      "2 team members",
      "Full tool catalog with write actions",
      "Per-member workspace access control",
      "Email support",
      "90 days usage history"
    ],
    addOnLine: "Add connections $4/mo, workspaces $12/mo",
    cta: "signup"
  },
  {
    tier: "STUDIO",
    title: "Epic",
    monthlyUsd: 89,
    annualMonthlyUsd: annualPerMonth(89),
    tagline: "For a small agency, or a brand with several stores.",
    inheritsFrom: "Rare",
    highlight: true,
    features: [
      "10 workspaces",
      "60 connections",
      "8 team members",
      "Priority email support",
      "180 days usage history"
    ],
    addOnLine: "Add connections $4/mo, workspaces $12/mo",
    cta: "signup"
  },
  {
    tier: "SCALE",
    title: "Legendary",
    monthlyUsd: 199,
    annualMonthlyUsd: annualPerMonth(199),
    tagline: "Oversight and control for an agency that keeps growing.",
    inheritsFrom: "Epic",
    features: [
      "25 workspaces",
      "150 connections",
      "20 team members",
      "IP allowlist",
      "1 year usage history"
    ],
    addOnLine: "Add connections $4/mo, workspaces $12/mo",
    cta: "signup"
  },
  {
    tier: "ENTERPRISE",
    title: "Enterprise",
    fromMonthlyUsd: 600,
    tagline: "Security review, procurement and a scope set with you.",
    inheritsFrom: "Legendary",
    features: [
      "Custom workspaces and connections",
      "SSO and audit support",
      "Custom retention and SLA",
      "Named contact"
    ],
    cta: "contact-sales"
  }
];


/**
 * `true` renders a check, `false` renders a dash. Strings are printed verbatim,
 * which is what carries the rows where the real answer is a quantity or a
 * qualifier rather than a yes/no.
 */
export type PricingCellValue = string | boolean;

/** Every column the table renders, including the Free floor. */
export type PricingTableTier = PricingTier;

export const PRICING_TABLE_TIERS: PricingTableTier[] = [
  "FREE",
  "STARTER",
  "STUDIO",
  "SCALE",
  "ENTERPRISE"
];

export const PRICING_TABLE_TIER_LABELS: Record<PricingTableTier, string> = {
  FREE: "Common",
  STARTER: "Rare",
  STUDIO: "Epic",
  SCALE: "Legendary",
  ENTERPRISE: "Enterprise"
};

export const PRICING_TABLE_TIER_PRICES: Record<PricingTableTier, string> = {
  FREE: "$0",
  STARTER: "$39/mo",
  STUDIO: "$89/mo",
  SCALE: "$199/mo",
  ENTERPRISE: "from $600/mo"
};

export type PricingTableRow = {
  label: string;
  /** Optional clarifier shown under the label. */
  note?: string;
  values: Record<PricingTableTier, PricingCellValue>;
};

export type PricingTableGroup = {
  id: string;
  label: string;
  /** One line saying what this section answers, shown under the group heading. */
  summary: string;
  rows: PricingTableRow[];
};

const ALL = (v: PricingCellValue): Record<PricingTableTier, PricingCellValue> => ({
  FREE: v,
  STARTER: v,
  STUDIO: v,
  SCALE: v,
  ENTERPRISE: v
});

/** Included on every PAID tier; absent on the free floor. */
const PAID_ONLY: Record<PricingTableTier, PricingCellValue> = {
  FREE: false,
  STARTER: true,
  STUDIO: true,
  SCALE: true,
  ENTERPRISE: true
};

export const PRICING_TABLE_GROUPS: PricingTableGroup[] = [
  {
    id: "plan-limits",
    label: "Plan limits",
    summary: "What each plan includes, and what you can top up.",
    rows: [
      {
        label: "Workspaces",
        note: "Separate environments for a brand, client, or business unit.",
        values: { FREE: "1", STARTER: "3", STUDIO: "10", SCALE: "25", ENTERPRISE: "Custom" }
      },
      {
        label: "Connections",
        note: "Pooled account-wide, spread across workspaces however you like.",
        values: { FREE: "2", STARTER: "15", STUDIO: "60", SCALE: "150", ENTERPRISE: "Custom" }
      },
      {
        label: "Team members",
        values: { FREE: "1", STARTER: "2", STUDIO: "8", SCALE: "20", ENTERPRISE: "Custom" }
      },
      {
        label: "Usage history retention",
        values: {
          FREE: "7 days",
          STARTER: "90 days",
          STUDIO: "180 days",
          SCALE: "1 year",
          ENTERPRISE: "Custom"
        }
      },
      {
        label: "Tool calls",
        note: "Not metered, not billed, and not capped on any plan.",
        values: ALL("Unlimited")
      }
    ]
  },
  {
    id: "add-ons",
    label: "Add-ons and billing",
    summary: "Grow without changing plan.",
    rows: [
      {
        label: "Extra connection",
        values: {
          FREE: false,
          STARTER: "$4 / mo",
          STUDIO: "$4 / mo",
          SCALE: "$4 / mo",
          ENTERPRISE: "Custom"
        }
      },
      {
        label: "Extra workspace",
        values: {
          FREE: false,
          STARTER: "$12 / mo",
          STUDIO: "$12 / mo",
          SCALE: "$12 / mo",
          ENTERPRISE: "Custom"
        }
      },
      {
        label: "Annual billing",
        note: "Pay for 10 months, get 12.",
        values: {
          FREE: false,
          STARTER: "2 months free",
          STUDIO: "2 months free",
          SCALE: "2 months free",
          ENTERPRISE: "Custom terms"
        }
      },
      {
        label: "14-day trial, no card",
        note: "Every new account starts on Epic for 14 days, one trial per email and company domain, then moves to Common.",
        // The trial is a one-off per account and always runs on Epic, so it
        // belongs in one column rather than reading as a perk of every plan.
        values: { FREE: false, STARTER: false, STUDIO: "14 days", SCALE: false, ENTERPRISE: false }
      }
    ]
  },
  {
    id: "mcp-servers",
    label: "MCP servers and tools",
    summary: "What your AI client can actually reach.",
    rows: [
      {
        label: "Hosted Streamable HTTP MCP URL",
        note: "Nothing to deploy, host, or keep running.",
        values: ALL(true)
      },
      {
        label: "Every integration in the directory",
        values: ALL(true)
      },
      {
        label: "Curated tool catalog",
        values: ALL(true)
      },
      {
        label: "Full catalog through tool search",
        note: "Every operation a provider supports stays reachable, not just the curated set.",
        values: ALL(true)
      },
      {
        label: "Full catalog loaded per teammate",
        note: "The owner loads every tool up front for a chosen teammate and connection.",
        values: { FREE: false, STARTER: false, STUDIO: false, SCALE: true, ENTERPRISE: true }
      },
      {
        label: "Write actions",
        note: "Common is read-only: write and destructive tools are not exposed at all. On paid plans a new connection starts read-only until an owner or admin allows write actions on it.",
        values: PAID_ONLY
      },
      {
        label: "On-demand tool search",
        values: ALL(true)
      },
      {
        label: "Token trimming",
        note: "Load only the tools the current task needs.",
        values: ALL(true)
      },
      {
        label: "Multiple accounts per provider",
        note: "Each account for the same provider needs its own workspace.",
        values: {
          FREE: false,
          STARTER: true,
          STUDIO: true,
          SCALE: true,
          ENTERPRISE: true
        }
      },
      {
        label: "Every supported AI client",
        note: "Claude, ChatGPT, Cursor, Codex, Windsurf, Zed, Cline, and more.",
        values: ALL(true)
      }
    ]
  },
  {
    id: "security",
    label: "Security and access control",
    summary: "Who can reach what, and from where.",
    rows: [
      {
        label: "Bring your own credentials",
        note: "Encrypted at rest with AES-256-GCM, never exposed to the AI client.",
        values: ALL(true)
      },
      {
        label: "OAuth sign-in for AI clients",
        values: ALL(true)
      },
      {
        label: "Read-only access",
        note: "Hides write and destructive tools. An owner or admin sets each teammate to no access, read, or read and write per connection, and can switch write actions off for a whole connection.",
        values: {
          FREE: "Always",
          STARTER: true,
          STUDIO: true,
          SCALE: true,
          ENTERPRISE: true
        }
      },
      {
        label: "Audit trail",
        note: "Recorded on every plan and included in the owner's account data export. Owners and admins also get an audit log of every write an AI client attempted, whether it ran or was blocked.",
        values: ALL(true)
      },
      {
        label: "Per-member workspace access",
        note: "Scope individual teammates to individual workspaces.",
        values: {
          FREE: false,
          STARTER: true,
          STUDIO: true,
          SCALE: true,
          ENTERPRISE: true
        }
      },
      {
        label: "IP allowlist",
        note: "Restrict MCP access to named IP addresses or ranges.",
        values: {
          FREE: false,
          STARTER: false,
          STUDIO: false,
          SCALE: true,
          ENTERPRISE: true
        }
      },
      {
        label: "SSO / SAML",
        values: {
          FREE: false,
          STARTER: false,
          STUDIO: false,
          SCALE: false,
          ENTERPRISE: "On request"
        }
      }
    ]
  },
  {
    id: "visibility",
    label: "Visibility and support",
    summary: "What you can see, and who you can ask.",
    rows: [
      {
        label: "Usage analytics",
        note: "Requests, outcomes, response time, and activity by connection, teammate and tool.",
        values: ALL(true)
      },
      {
        label: "Agent cards",
        values: ALL(true)
      },
      {
        label: "Support",
        values: {
          FREE: "Community",
          STARTER: "Email",
          STUDIO: "Priority email",
          SCALE: "Priority email",
          ENTERPRISE: "Named contact"
        }
      },
      {
        label: "Onboarding",
        values: {
          FREE: "Self-serve",
          STARTER: "Self-serve",
          STUDIO: "Self-serve",
          SCALE: "Self-serve",
          ENTERPRISE: "Guided"
        }
      },
      {
        label: "SLA and custom contract",
        values: {
          FREE: false,
          STARTER: false,
          STUDIO: false,
          SCALE: false,
          ENTERPRISE: true
        }
      }
    ]
  }
];

export const PRICING_FAQ = [
  {
    question: "What counts as a connection?",
    answer:
      "One connection is one provider account you have authorized in Awwtomation, and every connection is reachable through the same hosted MCP URL. Connecting two Shopify stores is two connections. The included allowance is pooled account-wide, so you can spread it across your workspaces however you like."
  },
  {
    question: "Are tool calls metered or limited?",
    answer:
      "No. Tool calls are not a billable metric on any plan, so there is no quota, no overage and nothing to estimate up front. A single AI conversation can run eight to fifteen calls, so asking you to predict a monthly number was never a fair way to price this. We charge for connections and workspaces, which you can count."
  },
  {
    question: "How does the free trial work?",
    answer:
      "Every new account gets 14 days on Epic with no credit card, one trial per email and company domain. At the end you move to the permanent Common plan, which keeps your oldest workspace, its two oldest connections, and read-only tools. Nothing is deleted straight away: anything above those limits is locked for 90 days and comes straight back when you subscribe."
  },
  {
    question: "What is on the Common plan?",
    answer:
      "One workspace, two connections, one member, seven days of usage history, and read-only tools, with the curated set loaded and the rest of the catalog searchable. It runs indefinitely with no card. Write actions start on Rare."
  },
  {
    question: "Can I add connections or workspaces without upgrading?",
    answer:
      "Yes. Extra connections are $4 per month and extra workspaces are $12 per month on Rare, Epic and Legendary alike. Capacity you add is available immediately and prorated for the rest of the period."
  },
  {
    question: "How does annual billing work?",
    answer:
      "Annual plans bill 10 months up front and cover 12, so two months are free. Add-ons follow the same cadence and earn the same discount, which keeps the plan and its add-ons on one renewal date."
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes. Upgrades apply immediately and are prorated, and you review the exact amount before it is charged. Downgrades also apply immediately, with a prorated credit. If a downgrade would put you over the new plan's limits, you choose what to keep. Anything above the limit is locked, not deleted, and kept for 90 days."
  },
  {
    question: "When should I talk to sales instead?",
    answer:
      "Talk to us about Enterprise if you need custom workspace or connection volumes, SSO, a signed DPA with custom terms, a procurement or security review, or a named contact with an SLA."
  }
];

export const ADD_ONS = [
  { label: "Extra connection", price: "$4 / mo", text: "Add capacity to the account-wide connection pool without moving up a tier." },
  { label: "Extra workspace", price: "$12 / mo", text: "One more environment for a brand, a client, or a second account on the same provider." }
];
