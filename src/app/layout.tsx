import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/context/LanguageContext";
import Providers from "@/components/Providers";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "700", "900"] });

export const metadata: Metadata = {
  title: "BLJ Services | Creative Digital Agency",
  description: "Web development, digital marketing, branding, content creation, and advertising.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark scroll-smooth">
      <body className={`${outfit.className} bg-background text-foreground`}>
        <GoogleAnalytics />
        <Providers>
          <LanguageProvider>
            {children}
            <Toaster position="top-right" richColors />
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}
