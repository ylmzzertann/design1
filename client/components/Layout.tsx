import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { BookOpen, Home, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function Layout({ children, hideNav = false }: LayoutProps) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      {!hideNav && (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity">
              <div className="bg-gradient-to-br from-primary to-accent rounded-lg p-2">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="hidden sm:inline">BookMedia</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {[
                { path: "/", label: "Anasayfa" },
                { path: "/library", label: "Kütüphane" },
                { path: "/planner", label: "Planlama" },
                { path: "/reading-mode", label: "Okuma Modu" },
                { path: "/classroom", label: "Sınıf" },
                { path: "/social", label: "Sosyal" },
              ].map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive(path)
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-primary/5"
                  )}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors md:flex items-center gap-2 hidden">
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>

            {/* Mobile menu button */}
            <button className="md:hidden p-2 hover:bg-accent/10 rounded-lg transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      {!hideNav && (
        <footer className="border-t border-border bg-background py-12">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-gradient-to-br from-primary to-accent rounded-lg p-2">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-bold">BookMedia</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Akıllı okuma platformu herkes için.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Özellikler</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/library" className="hover:text-foreground transition-colors">Kütüphane</a></li>
                  <li><a href="/reading-mode" className="hover:text-foreground transition-colors">Okuma Modu</a></li>
                  <li><a href="/classroom" className="hover:text-foreground transition-colors">Sınıf</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Şirket</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Hakkında</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">İletişim</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Yasal</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Gizlilik</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Şartlar</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Çerezler</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2024 BookMedia. Tüm hakları saklıdır.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
