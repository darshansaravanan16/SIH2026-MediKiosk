import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MediKiosk AI — Smart Patient Check-in",
  description:
    "Capture your medical history, digitize documents, and prepare a structured summary before you meet your doctor. DPDP Act 2023 compliant.",
  keywords: ["MediKiosk", "Patient check-in", "ABHA", "Medical kiosk", "Smart India Hackathon"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AppHeader />
        <main className="flex-1 flex flex-col">{children}</main>
        <AppFooter />
        <Toaster />
      </body>
    </html>
  );
}
