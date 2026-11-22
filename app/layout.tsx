import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: "variable",
  variable: "--fredoka",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: "variable",
  variable: "--nunito",
});

export const metadata: Metadata = {
  title: "OpenDayCare",
  description: "OpenDayCare",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
