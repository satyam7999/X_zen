import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "RAINBOW SIX SIEGE | IMMERSIVE TACTICAL DEPLOYMENT",
  description: "Register for the Beta, join the Siege Tournament, and get exclusive tactical military rewards. Pre-order Rainbow Six Siege now.",
  keywords: ["Rainbow Six Siege", "Tactical Shooter", "Ubisoft", "FPS", "Pre-Order", "Beta Registration", "Siege Tournament"],
  authors: [{ name: "Ubisoft" }],
  openGraph: {
    title: "RAINBOW SIX SIEGE | IMMERSIVE TACTICAL DEPLOYMENT",
    description: "Join the tactical combat breach operations. Register for the Beta and Siege Esports Tournaments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-brand-dark text-white flex flex-col font-sans relative">
        {/* Elite Custom Crosshair Mouse Cursor */}
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
