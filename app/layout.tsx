import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "SceneSpark — AI Video Studio",
  description: "Turn a still image and motion prompt into an AI video clip."
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
