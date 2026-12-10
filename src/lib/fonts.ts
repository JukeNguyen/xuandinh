import { Inter, Oswald } from "next/font/google";

export const oswald = Oswald({
  subsets: ["latin", "vietnamese"],
  weight: "700",
  display: "swap",
  variable: "--font-oswald",
});

export const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
});
