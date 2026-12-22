import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif } from "next/font/google";
import Nav from "./Nav";
import Footer from "./Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Car Rat Protection Bangalore — Door-to-Door Rat Mesh Service",
    template: "%s | Car Rat Protection Bangalore",
  },
  description:
    "100% mobile, door-to-door car rat meshing from Nagarbhavi across West and North-West Bengaluru. Rust-proof SS 304 stainless steel wire mesh. Open 9 AM to 9 PM, 7 days a week. Call 086183 45804.",
  keywords: [
    "car rat protection bangalore",
    "car rat mesh bengaluru",
    "rat meshing bangalore",
    "door to door car service bengaluru",
    "rat protection car",
    "rat mesh nagarbhavi",
    "rat mesh vijayanagar",
    "rat mesh rajajinagar",
    "rat mesh malleshwaram",
    "rat mesh chandra layout",
    "rat mesh basaveshwar nagar",
    "rat mesh sadashivanagar",
    "auto electrical service bengaluru",
    "pest control service bengaluru",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
