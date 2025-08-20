import { Navbar } from "@/components/navbar";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TubeInsights",
  description:
    "Download YouTube transcripts in bulk. Download transcripts of entire YouTube playlists/channels. Talk to YouTube videos/playlists/channels/creators with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-primary antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
