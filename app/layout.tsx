import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://route-177.vercel.app";
const title = "金曜日 — ROUTE 177";
const description = "職場の後輩と、金曜の夜に二人で飲みに行く。それだけの話。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ROUTE 177",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&family=Noto+Serif+JP:wght@400;600;700&display=swap"
        />
      </head>
      <body className="min-h-full bg-neutral-900">
        <div className="mx-auto flex min-h-dvh w-full max-w-[375px] flex-col bg-background">
          {children}
        </div>
      </body>
    </html>
  );
}
