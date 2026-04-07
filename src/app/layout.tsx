import type { Metadata } from "next";
import "./globals.css";
import { Footer, TopNav } from "@/components/site";

export const metadata: Metadata = {
  title: "Last Choice | Survival Simulation",
  description: "Cinematic survival simulations with dynamic branching and pressure timers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TopNav />
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
