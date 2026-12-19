import type { Metadata } from "next";
import {
  Caveat,
  Orbitron,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-orbitron",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-handwriting",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Edición Iron Man",
  description:
    "Envía tu carta al Polo Norte con tecnología Stark y recibe una postal blindada firmada por Santa Iron Man.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${orbitron.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#b91c1c] selection:text-[#fef3c7]">
        {children}
      </body>
    </html>
  );
}
