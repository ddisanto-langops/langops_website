import "./globals.css";
import { Plus_Jakarta_Sans, Newsreader } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${newsreader.variable}`}>
      <body className="bg-[hsl(211,37%,21%)] font-sans antialiased">{children}</body>
    </html>
  );
}
