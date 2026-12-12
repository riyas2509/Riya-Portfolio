import type { Metadata } from "next";
import "./globals.css";
import { MotionPreferences } from "@/components/motion-preferences";
import PortfolioCompanion from "@/components/portfolio-companion";
export const metadata: Metadata = {
  metadataBase: new URL("https://riyas25.vercel.app"),
  title: {
    default: "Riya Shah — Product, Experience & AI",
    template: "%s | Riya Shah",
  },
  description:
    "Riya Shah is an AI & ML undergraduate, product builder and industry research contributor. Explore EchoNote and selected product and research work.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Riya Shah · Product, Experience & AI",
    description:
      "I turn complex problems into researched product ideas and thoughtful digital experiences.",
    url: "/",
    siteName: "Riya Shah",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riya Shah · Little Universe of Big Ideas",
    description:
      "AI & ML undergraduate, product builder and industry research contributor.",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MotionPreferences>{children}<PortfolioCompanion /></MotionPreferences>
      </body>
    </html>
  );
}
