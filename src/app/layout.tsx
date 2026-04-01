import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Social Security Card Navigator",
  description:
    "Free step-by-step guide to getting your Social Security card — replacement, new, or name change",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
