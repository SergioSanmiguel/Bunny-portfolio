import type { Metadata } from "next";
import { Cinzel, Rajdhani, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "700", "900"],
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-rajdhani",
  weight: ["300", "400", "500", "600", "700"],
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: "400",
});

export const metadata: Metadata = {
  title: "KURAI — Dark Anime Illustration Portfolio",
  description:
    "Dark anime illustrations — urban fantasy, supernatural action, shadow worlds. Custom commissions open.",
  openGraph: {
    title: "KURAI — Dark Anime Illustration Portfolio",
    description: "From the Shadows, Art Awakens.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cinzel.variable} ${rajdhani.variable} ${shareTechMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
