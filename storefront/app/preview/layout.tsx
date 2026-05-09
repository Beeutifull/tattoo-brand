import type { Metadata } from "next";
import {
  Albert_Sans,
  DM_Serif_Display,
  Playfair_Display,
  Inter,
  EB_Garamond,
  Anton,
  Cormorant_Garamond,
  JetBrains_Mono,
  Space_Mono,
} from "next/font/google";
import "../globals.css";

const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert" });
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
});
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "Design Previews · INKLINE",
};

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="sr"
      className={`${albert.variable} ${dmSerif.variable} ${playfair.variable} ${inter.variable} ${ebGaramond.variable} ${anton.variable} ${cormorant.variable} ${jetbrains.variable} ${spaceMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
