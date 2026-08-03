import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-pitch-800/80 bg-pitch-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-display text-2xl tracking-wide text-chalk-100">
          EL <span className="text-grass-400">CAMINO</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm font-semibold text-chalk-300">
          <Link href="/ranking" className="transition-colors hover:text-grass-400">
            Ranking
          </Link>
          <Link
            href="/crear-jugador"
            className="rounded-lg bg-grass-500 px-4 py-2 text-pitch-950 transition-colors hover:bg-grass-400"
          >
            Jugar
          </Link>
        </nav>
      </div>
    </header>
  );
}
