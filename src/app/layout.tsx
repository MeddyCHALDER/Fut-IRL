import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || "FUT IRL",
  description: "Crée des cartes de joueurs réels et compose ta dream team.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="border-b border-slate-700 bg-slate-900/80 backdrop-blur-sm">
            <div className="mx-auto max-w-6xl px-4">
              <div className="flex items-center justify-between py-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <span className="text-white font-bold text-lg">F</span>
                  </div>
                  <h1 className="text-xl font-bold text-white">
                    {process.env.NEXT_PUBLIC_APP_NAME || "FUT IRL"}
                  </h1>
                </Link>

                {/* Navigation Desktop */}
                <nav className="hidden md:flex items-center gap-1">
                  {[
                    { href: "/", label: "Accueil" },
                    { href: "/players/new", label: "Créer une carte" },
                    { href: "/builder", label: "Builder d'équipe" },
                    { href: "/players", label: "Joueurs" },
                    { href: "/teams", label: "Équipes" },
                    { href: "/apropos", label: "À propos" }
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all duration-200 font-medium"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                  className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                  aria-label="Ouvrir le menu de navigation"
                  title="Ouvrir le menu de navigation"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-slate-700 bg-slate-900/80 backdrop-blur-sm">
            <div className="mx-auto max-w-6xl px-4 py-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                {/* Brand */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">F</span>
                  </div>
                  <span className="text-white font-semibold">
                    {process.env.NEXT_PUBLIC_APP_NAME || "FUT IRL"}
                  </span>
                </div>

                {/* Footer Links */}
                <nav className="flex flex-wrap justify-center gap-6">
                  {[
                    { href: "/", label: "Accueil" },
                    { href: "/players", label: "Joueurs" },
                    { href: "/teams", label: "Équipes" },
                    { href: "/apropos", label: "À propos" },
                    { href: "/contact", label: "Contact" }
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                {/* Copyright */}
                <div className="text-slate-500 text-sm">
                  &copy; {new Date().getFullYear()} {process.env.NEXT_PUBLIC_APP_NAME || "FUT IRL"}. Tous droits réservés.
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
    );
  
  }
