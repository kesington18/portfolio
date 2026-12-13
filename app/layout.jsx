import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Fonts: Space Grotesk (headings), JetBrains Mono (code / terminal bits), Inter (body + navigation)
const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-head", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-face", display: "swap" });

// On Vercel this is your real domain, so share previews get absolute image URLs.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";
const title = "Abdulwakeel Kesington | Software Engineer";
const description = "Software engineer and 400-level Computer Science student at the University of Lagos, building backend systems with FastAPI and PostgreSQL.";

export const metadata = {
  metadataBase: new URL(site),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Abdulwakeel Kesington" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport = { themeColor: "#212429" };

const boot = `try{var c=JSON.parse(localStorage.getItem("pf-cfg"));if(c&&c.theme)document.documentElement.dataset.theme=c.theme}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" data-rgb="on" suppressHydrationWarning className={`${head.variable} ${sans.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>{children}</body>
    </html>
  );
}
