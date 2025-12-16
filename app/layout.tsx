import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bottleneck God - Judge Your Rig",
  description: "AI-powered PC bottleneck calculator that roasts your build before you wreck your wallet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
