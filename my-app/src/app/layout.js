import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: `${PORTFOLIO_DATA.meta.fullName} — ${PORTFOLIO_DATA.meta.role}`,
  description: PORTFOLIO_DATA.meta.bio,
  icons: {
    icon: "/portfolio.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-dot-grid text-ink selection:bg-cobalt selection:text-white">
        {children}
      </body>
    </html>
  );
}
