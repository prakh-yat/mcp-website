import { NOINDEX } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Archivo, Figtree, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Motion } from "@/components/motion";
import { JsonLd } from "@/components/ui";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { menus, menusJa } from "@/lib/nav";
import { LocaleHtml, LocaleSlot } from "@/components/locale";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["800", "900"], display: "swap" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
// Only Japanese pages name it in their font stack (app/jp/jp.css) and it is not preloaded,
// so English pages never download it.
const notoJp = Noto_Sans_JP({ variable: "--font-noto-jp", weight: ["400", "500", "700", "900"], display: "swap", preload: false });

const title = "Awwtomation MCP · Hosted MCP Servers for Business Tools";
const description =
  "Connect Shopify, HubSpot, Google Analytics, Stripe and 320+ tools to Claude, ChatGPT and Cursor with one hosted MCP URL. Read-only by default. Free Common plan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${SITE_NAME}` },
  description,
  applicationName: SITE_NAME,
  openGraph: { title, description, url: SITE_URL, siteName: SITE_NAME, type: "website" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/favicon.png" },
  robots: NOINDEX ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true }
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleHtml className={`${archivo.variable} ${figtree.variable} ${mono.variable} ${notoJp.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd
          data={[
            { "@context": "https://schema.org", "@type": "Organization", name: "Awwtomation", url: SITE_URL, logo: `${SITE_URL}/full-logo.svg` },
            { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: SITE_NAME,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
            }
          ]}
        />
        <Header menus={menus()} menusJa={menusJa()} />
        <main id="main">{children}</main>
        <LocaleSlot en={<Footer />} ja={<Footer locale="ja" />} />
        <Motion />
      </body>
    </LocaleHtml>
  );
}
