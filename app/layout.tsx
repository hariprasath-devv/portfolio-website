import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/layout/providers";
import { getProfile, getSiteSettings } from "@/lib/queries";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "700"],
  variable: "--font-condensed",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const [settings, profile] = await Promise.all([getSiteSettings(), getProfile()]);
  const title = settings.siteTitle || `${profile.fullName} — ${profile.role}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${profile.fullName}` },
    description: settings.seoDescription,
    authors: [{ name: profile.fullName }],
    creator: profile.fullName,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: siteUrl,
      siteName: profile.fullName,
      title,
      description: settings.seoDescription,
      ...(settings.ogImage
        ? { images: [{ url: settings.ogImage.url, width: 1200, height: 630 }] }
        : {}),
    },
    twitter: { card: "summary_large_image", title, description: settings.seoDescription },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07070A" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFC" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrains.variable} ${condensed.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        {/* Clash Display + Satoshi (Fontshare, free). Falls back to Inter if blocked. */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
