import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Mirevael Hospital - Concept healthcare website",
  description:
    "A fictional premium hospital website concept for portfolio demonstration, with specialist care journeys, diagnostics and human-centered service design.",
  openGraph: {
    title: "Mirevael Hospital - Concept healthcare website",
    description:
      "A fictional premium hospital website concept for portfolio demonstration, with specialist care journeys, diagnostics and human-centered service design.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased bg-[#123F35] text-[#F2F1EB] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
