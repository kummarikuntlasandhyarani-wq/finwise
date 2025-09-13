import type { Metadata } from "next";
import { Alegreya } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const alegreya = Alegreya({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "FinWise",
  description: "AI-powered financial tool for smart expense management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${alegreya.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
