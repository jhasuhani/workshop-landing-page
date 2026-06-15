import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "AI & Robotics Summer Workshop | Kidrove",
  description:
    "Ignite your child's curiosity with hands-on AI and robotics projects. A 4-week online adventure for young innovators aged 8–14. Enroll now for ₹2,999!",
  keywords: [
    "AI workshop for kids",
    "robotics workshop",
    "summer camp",
    "STEM education",
    "coding for kids",
    "Kidrove",
  ],
  openGraph: {
    title: "AI & Robotics Summer Workshop | Kidrove",
    description:
      "A 4-week online adventure for young innovators aged 8–14. Build robots, learn AI & Python!",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen bg-workshop-bg text-workshop-text font-sans">
        {children}
      </body>
    </html>
  );
}
