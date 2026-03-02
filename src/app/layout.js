import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ["latin"],
});

export const metadata = {
  title: "ERRKA",
  description: "ERRKA is a French creative web developer collaborating with designers and studios to transform ambitious concepts into refined, high-performance digital experiences. He crafts distinctive websites where detail is never accidental.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSerif.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
