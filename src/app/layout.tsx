import type { Metadata } from "next";
import "./globals.css";
import { MotionPreferences } from "@/components/motion-preferences";
export const metadata: Metadata = {
  metadataBase: new URL("https://riyas25.vercel.app"),
  title: {
    default: "Riya Shah — Product, AI & Research",
    template: "%s | Riya Shah",
  },
  description:
    "Riya Shah is an AI & ML undergraduate, product builder and industry research contributor. Explore EchoNote and selected product and research work.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Riya Shah · Product / AI / Research",
    description:
      "I turn complex questions into clear possibilities through product thinking, research and human-centred AI.",
    url: "/",
    siteName: "Riya Shah",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riya Shah · Product / AI / Research",
    description:
      "AI & ML undergraduate, product builder and researcher exploring human-centred AI.",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MotionPreferences>{children}</MotionPreferences>
      </body>
    </html>
  );
}
