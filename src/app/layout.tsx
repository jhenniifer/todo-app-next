import type { Metadata } from "next";
import { Pacifico, Quicksand } from "next/font/google";
import Navigation from "@/components/Navigation";
import "./globals.css";

// Configure fonts
const quicksand = Quicksand({
  subsets: ["latin"],
  variable: '--font-quicksand',
  display: 'swap',
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: '--font-pacifico',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Todo App",
  description: "A simple and beautiful todo application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${quicksand.variable} ${pacifico.variable} font-sans`}>
        <Navigation />
        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
