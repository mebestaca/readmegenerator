import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "README, committed — GitHub profile README builder",
  description: "Build your GitHub profile README and watch it commit line by line.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
