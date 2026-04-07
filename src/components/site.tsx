import Link from "next/link";
import { defaultBrand } from "@/lib/branding";

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-abyss/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold tracking-widest text-frost">
          {defaultBrand.productName}
        </Link>
        <div className="flex gap-4 text-sm text-frost/80">
          <Link href="/scenarios">Scenarios</Link>
          <Link href="/leaderboard">Leaderboard</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/auth">Login</Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 px-4 py-8 text-sm text-frost/70">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-4">
        <Link href="/terms">Terms</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </footer>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="panel p-5">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
