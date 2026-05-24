import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/website/template/Header";
import { Toaster } from "@/components/ui/sonner";
import WhatsappFloatButton from "@/components/website/buttons/WhatsappFloatButton";
import Footer from "@/components/website/template/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clínica Auris | Especialistas em Otoplastia e Orelha de Abano",
  description:
    "Realize seu sonho de ter orelhas harmoniosas com segurança na Clínica Auris. Somos especialistas em cirurgia de otoplastia e redução de orelha de abano. Agende sua avaliação!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <WhatsappFloatButton />
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
