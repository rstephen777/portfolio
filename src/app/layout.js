import { Anton, Caveat, Cinzel, Lora, Share_Tech_Mono, Silkscreen } from "next/font/google";
import "./globals.css";
import { name, role } from "./content";

const anton = Anton({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const lora = Lora({ variable: "--font-body", subsets: ["latin"], style: ["normal", "italic"] });
const caveat = Caveat({ variable: "--font-hand", subsets: ["latin"] });
const cinzel = Cinzel({ variable: "--font-film", subsets: ["latin"] });
const silkscreen = Silkscreen({ variable: "--font-pixel", weight: "400", subsets: ["latin"] });
const shareTechMono = Share_Tech_Mono({ variable: "--font-tape", weight: "400", subsets: ["latin"] });

export const metadata = {
  title: `Reuben | ${role}`,
  description: `Portfolio of ${name}, a ${role.toLowerCase()}.`,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${lora.variable} ${silkscreen.variable} ${caveat.variable} ${cinzel.variable} ${shareTechMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
