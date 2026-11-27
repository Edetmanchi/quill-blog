import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-to-br from-rust to-amber-500 text-white text-sm">Q</span>
          quill<span className="text-rust -ml-2">.blog</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm text-gray-500">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-ink">GitHub</a>
          <a href="#" className="hover:text-ink">RSS</a>
          <a href="#" className="rounded-full bg-ink text-white px-4 py-1.5 hover:bg-rust transition-colors">Subscribe</a>
        </nav>
      </div>
    </header>
  );
}
