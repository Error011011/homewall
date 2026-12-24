import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { QueryProvider } from '@/providers/query-provider';
import { Manrope, JetBrains_Mono } from 'next/font/google';
import { FloatingCartButton } from "@/components/FloatingCartButton";
import { Suspense } from "react";
import { Toaster } from "sonner";

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TP Kids',
  description: 'Скалодромы и зацепы собственного производства',
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <Toaster
          position="top-center"
          duration={2500}
          toastOptions={{
            classNames: {
              toast:
                "bg-background text-foreground border border-border rounded-none font-sans shadow-lg",
              title: "uppercase font-mono text-xs tracking-wide",
              icon: "text-accent",
            },
          }}
        />
          <Header />
          <main>
            {children}
          </main>
          <Footer/>
          <Suspense fallback={null}>
          <FloatingCartButton />
        </Suspense>
        </QueryProvider>
        </body>
    </html>
  );
}


// className={`${geistSans.variable} ${geistMono.variable}