import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Providers } from "./providers";
import { FloatingCTA } from "@/components/floating-cta";
import { ContactWidget } from "@/components/contact-widget";
import GlobalCTABanner from "@/components/global-cta-banner";
import { ManagerTeamPopup } from "@/components/manager-team-popup";
import { GoogleAnalytics } from "@next/third-parties/google";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PilotShala",
  description:
    "Practice real-time CPL exam questions, track your progress, and build confidence with India's most trusted CPL study platform..",
    verification:{
      google:'NVZrAuVn2_tlvmhrdFz3IdHip6zeHc2uGZxVoghLf3k'
    }
  };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="NVZrAuVn2_tlvmhrdFz3IdHip6zeHc2uGZxVoghLf3k" />
      </head>
      <body
        className={`antialiased ${inter.variable}`}
        style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
      >

        <Providers>
          <GlobalCTABanner />
          <Toaster position="top-center" richColors />
         
          {children}
          <ContactWidget />
          <FloatingCTA />
          <ManagerTeamPopup />
        </Providers>
      </body>
      <GoogleAnalytics gaId="G-R2FG4SPE38" />
    </html>
  );
}
