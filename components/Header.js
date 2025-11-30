import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[var(--background)] shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">

        <a href="/" className="w-40">
          <img src="/img/logo-new.png" />
        </a>

        <nav className="hidden md:flex space-x-6 text-lg">
          <a href="/" className="text-[var(--heading)] font-medium hover:text-[var(--text-primary)] font-title">Home</a>
          <a href="/services" className="text-[var(--heading)] font-medium hover:text-[var(--text-primary)] font-title">Services</a>
          <a href="/blog" className="text-[var(--heading)] font-medium hover:text-[var(--text-primary)] font-title">Blog</a>
          <a href="/contact" className="text-[var(--heading)] font-medium hover:text-[var(--text-primary)] font-title">Contact</a>
        </nav>
          
        {/* Mobile menu button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 py-4 space-y-4">
          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
        </div>
      )}
    </header>
  );
}
