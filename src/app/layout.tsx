import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Railway Flight Recorder",
  description: "Replay, review, and recover from human and agent infrastructure changes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
