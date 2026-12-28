import { Anton, Lora } from "next/font/google";
import "./globals.css";
import { name, role } from "./content";

const anton = Anton({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const lora = Lora({ variable: "--font-body", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata = {
  title: `${name}, ${role.toLowerCase()}`,
  description: `Portfolio of ${name}, a ${role.toLowerCase()}.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
