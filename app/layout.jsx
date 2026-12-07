import { Newsreader, Hanken_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";

const display = Newsreader({ subsets: ["latin"], variable: "--font-news", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dmmono", display: "swap" });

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
    <html lang="en" data-theme="dark" data-rgb="on" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>{children}</body>
    </html>
  );
}
