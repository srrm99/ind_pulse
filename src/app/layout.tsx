import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IndPulse Chat",
  description: "Generative UI App powered by Thesys C1",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

