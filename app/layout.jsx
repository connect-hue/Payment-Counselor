import "./globals.css";
import Header from "@/src/Components/Header";
import Footer from "@/src/Components/Footer";
import { Poppins, Outfit } from "next/font/google";

// Self-hosted at build time: no render-blocking request to Google Fonts.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: "Academically",
  description: "Academically Placements and Courses Management",
  icons: {
    icon: "/Assets/logo.svg",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
      <body className="antialiased">
        <Header />
        <div className="min-h-screen">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
