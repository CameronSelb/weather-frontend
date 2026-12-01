import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  display: 'swap',
  weight: ['400', '700'],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Weather",
  description: "A Weateher web app that gives you all the needed weather infomation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bricolageGrotesque.className}>
      <body className="min-h-full flex flex-col md:flex-row">{children}</body>
    </html>
  );
}
