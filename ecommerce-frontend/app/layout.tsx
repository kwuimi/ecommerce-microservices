import "./globals.css";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import type { ReactNode } from "react";

export const metadata = {
  title: "E-commerce",
  description: "E-commerce en microservices — Next.js + Django",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-300 to-violet-400">
        
        <Navbar />

        {/* ✅ ICI (TRÈS IMPORTANT) */}
        <Toaster position="top-center" />

        {children}
        
      </body>
    </html>
  );
}