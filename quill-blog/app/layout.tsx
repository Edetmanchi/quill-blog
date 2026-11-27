import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "Quill — the engineering blog",
  description: "Notes from the team building Quill",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1 w-full max-w-6xl mx-auto px-5">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
