import { Inter, Space_Grotesk, Geist } from "next/font/google";
import Header from "./components_UI/Header";
import Footer from "./components_UI/Footer";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  title: "RewardYield - Trusted and Verified Crypto Websites Listing",
  description:
    "Discover trusted and verified crypto websites, reward platforms, faucets, airdrops, and earning opportunities.",
};

export default function RootLayout({ children }: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(inter.variable, spaceGrotesk.variable, "font-sans", geist.variable)}>
      <body className="min-h-screen bg-[#0B0F14] font-sans text-white selection:bg-[#F97316] selection:text-white">
        <Header />
        {children}
         <Footer />
      </body>
    </html>
  );
}