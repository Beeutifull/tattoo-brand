import type { Metadata } from "next";
import {
  Albert_Sans,
  DM_Serif_Display,
  Playfair_Display,
  EB_Garamond,
  Cormorant_Garamond,
  Space_Mono,
} from "next/font/google";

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
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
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
    <div
      className={`${albert.variable} ${dmSerif.variable} ${playfair.variable} ${ebGaramond.variable} ${cormorant.variable} ${spaceMono.variable} contents`}
    >
      {children}
    </div>
  );
}
