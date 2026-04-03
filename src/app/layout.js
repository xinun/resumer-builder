import { Inter } from "next/font/google";
import "../styles/tokens.css";
import "../styles/animations.css";
import "../styles/globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Aura Resume | Build Your Professional Resume",
  description: "A premium, visually appealing resume builder that lets you create and export beautiful resumes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
