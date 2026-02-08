import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lokprakash Babu",
  description:
    "Personal portfolio of Lokprakash Babu. Software engineer focused on thoughtful, fast, and reliable web experiences.",
  keywords: [
    "Lokprakash Babu",
    "Software Engineer",
    "Web Engineering",
    "Frontend",
    "Portfolio",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
