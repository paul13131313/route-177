import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROUTE 177",
  description: "金曜の夜、後輩と二人で飲みに行く。それだけの話のはずだった。",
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
