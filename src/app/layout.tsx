import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { structuredData } from "@/lib/structured-data";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const TITLE = "SourToast | My Startup Graveyard by Pieter Borremans";
const DESCRIPTION = "A graveyard for my dead projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sourtoast.xyz"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://sourtoast.xyz",
    siteName: "SourToast",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
