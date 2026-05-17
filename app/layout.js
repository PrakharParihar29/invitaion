import { Playfair_Display, Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600"],
});

export const metadata = {
  title: "Pranjal & Praveen | Wedding Invitation",
  description: "Together with their families, Pranjal & Praveen invite you to celebrate their wedding blessings ceremony.",
  openGraph: {
    title: "Pranjal & Praveen | Wedding Invitation",
    description: "Join us to celebrate our wedding blessings ceremony on 24 June 2026.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="antialiased bg-navy min-h-screen text-ivory" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
