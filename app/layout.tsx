import { organization, socialImage } from "@/lib/seo";
import { NOINDEX } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Archivo, Figtree, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import Script from "next/script";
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
  "Connect Shopify, HubSpot, Google Analytics, Stripe and 400+ tools to Claude, ChatGPT and Cursor with one hosted MCP URL. Read-only by default. Free Common plan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Awwtomation" },
  description,
  applicationName: SITE_NAME,
  openGraph: { title, description, url: SITE_URL, siteName: SITE_NAME, type: "website", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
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
            { "@context": "https://schema.org", ...organization },
            {
              "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`,
              name: "Awwtomation", alternateName: SITE_NAME, url: SITE_URL,
              publisher: { "@id": organization["@id"] }
            }
          ]}
        />
        <Header menus={menus()} menusJa={menusJa()} />
        <main id="main">{children}</main>
        <LocaleSlot en={<Footer />} ja={<Footer locale="ja" />} />
        <Motion />
        <Script id="tawk-chat-widget" strategy="lazyOnload">{`
          window.Tawk_API = window.Tawk_API || {};
          window.Tawk_LoadStart = new Date();
          const tawkScript = document.createElement("script");
          tawkScript.async = true;
          tawkScript.src = "https://embed.tawk.to/6b1a87bf0ada1a43cb42ea56/1k9fq4hff";
          tawkScript.charset = "UTF-8";
          tawkScript.crossOrigin = "anonymous";
          document.head.appendChild(tawkScript);
        `}</Script>
      </body>
    </LocaleHtml>
  );
}
