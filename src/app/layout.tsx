import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Choplife Villa | Modern Yoruba Cuisine & Lounge in Abeokuta",
  description:
    "Experience authentic Ofada rice, signature catfish pepper soup, and modern Yoruba cultural entertainment at Safari Street, Onikolobo, Abeokuta.",
  keywords: [
    "Choplife Villa",
    "Abeokuta restaurant",
    "Onikolobo food",
    "Ofada rice Abeokuta",
    "Catfish pepper soup",
    "Yoruba lounge Abeokuta",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-terracotta selection:text-cream">
        {children}
      </body>
    </html>
  );
}