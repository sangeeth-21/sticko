"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { AuthModal } from "@/components/auth-modal";

/* ── Icons ── */
function SearchIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function CartIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
function CartNavIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
function UserIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}
function TwitterIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
    </svg>
  );
}

/* ── Theme Toggle Component ── */
function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      className={`theme-toggle ${isDark ? "theme-toggle--dark" : ""}`}
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="tt-track">
        <span className="tt-thumb">
          {isDark ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}

/* ── Site Layout Component ── */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  
  const { theme, setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const isDark = mounted && (resolvedTheme === "dark" || theme === "dark");

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Posters", href: "/posters" },
    { label: "Phone Cases", href: "/cases" },
    { label: "Tempered Glass", href: "/glass" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="page-wrapper fade-in animate-in">

      {/* ── Desktop Header ── */}
      <header className="header" id="desktop-header">
        <div className="header-inner">
          <Link href="/" className="logo logo-text">Stiqr</Link>

          <nav className="desktop-nav" id="desktop-nav">
            {navLinks.map((link) => (
              <Link 
                key={link.label} 
                href={link.href} 
                className={pathname === link.href ? "active" : ""}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions flex items-center">
            {mounted && <ThemeToggle isDark={isDark} onToggle={toggleTheme} />}
            <button className="icon-btn" id="search-btn" aria-label="Search">
              <SearchIcon size={24} />
            </button>
            {user ? (
               <Link href="/profile" className="icon-btn" aria-label="Profile" title="Profile">
                <div className="w-[24px] h-[24px] rounded-full bg-gradient-to-tr from-[#F26522] to-orange-400 border border-[var(--border)] shadow-[0_2px_8px_var(--orange-glow)] overflow-hidden flex items-center justify-center">
                 <span className="text-white text-[11px] font-black tracking-wider">{user.email?.charAt(0).toUpperCase() || "U"}</span>
                </div>
               </Link>
            ) : (
               <button onClick={() => setIsAuthModalOpen(true)} className="icon-btn" aria-label="Sign In">
                 <UserIcon size={24} />
               </button>
            )}
            <button className="icon-btn cart-btn" id="cart-btn" aria-label="Cart">
              <CartIcon size={24} />
              <span className="cart-badge">2</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Header ── */}
      <header className="mobile-header" id="mobile-header">
        <div className="mobile-header-inner">
          <button className="hamburger" id="hamburger-btn" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <span /><span /><span />
          </button>

          <Link href="/" className="logo logo-text" style={{ fontSize: "1.5rem" }}>Stiqr</Link>

          <div className="mobile-header-right">
            {mounted && <ThemeToggle isDark={isDark} onToggle={toggleTheme} />}
            <button className="icon-btn cart-btn" id="mobile-cart-btn" aria-label="Cart">
              <CartIcon size={18} />
              <span className="cart-badge">2</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <div className={`mobile-menu-overlay${menuOpen ? " active" : ""}`} onClick={() => setMenuOpen(false)} />
      <nav className={`mobile-menu${menuOpen ? " active" : ""}`} id="mobile-menu">
        <button className="mobile-menu-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
          <CloseIcon />
        </button>
        <div className="mobile-menu-logo logo-text">Stiqr</div>
        {navLinks.map((link) => (
          <Link 
            key={link.label} 
            href={link.href} 
            className={pathname === link.href ? "active" : ""} 
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        {user ? (
          <button 
            onClick={() => { setMenuOpen(false); signOut(auth); }} 
            className="w-full text-left py-4 px-5 text-[1.25rem] font-bold text-[#F26522] border-b border-[var(--border)]"
          >
            Logout
          </button>
        ) : (
          <button 
            onClick={() => { setMenuOpen(false); setIsAuthModalOpen(true); }} 
            className="w-full text-left py-4 px-5 text-[1.25rem] font-bold text-[var(--text)] border-b border-[var(--border)]"
          >
            Sign In
          </button>
        )}
      </nav>

      {/* ── Page Content ── */}
      <main className="w-full">
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className="max-w-[1280px] mx-auto px-4 sm:px-8 pb-32 md:pb-12 mt-12 md:mt-24">
        <div className="bg-[var(--card-bg)] rounded-[32px] p-8 md:p-16 border border-[var(--border)] shadow-[var(--card-shadow)] relative overflow-hidden transition-colors duration-300 transform-gpu hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all">
          
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(242,101,34,0.15)_0%,transparent_70%)] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            <div className="lg:col-span-2 space-y-6">
              <Link href="/" className="text-[2.2rem] font-black tracking-tight text-[#F26522] hover:text-[#d95a1c] transition-colors logo-text inline-block">
                Stiqr<span className="text-[var(--text)]">.</span>
              </Link>
              <p className="text-[var(--text-3)] text-[1.05rem] leading-relaxed max-w-[320px] font-semibold">
                Elevating everyday aesthetics. Shop premium designer phone cases, pristine wall art, and unparalleled device protection.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="h-12 w-12 rounded-2xl bg-[var(--pill-bg)] flex items-center justify-center text-[var(--text-2)] hover:bg-[#F26522] hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-[0_8px_20px_var(--orange-glow)]">
                   <InstagramIcon />
                </a>
                <a href="#" className="h-12 w-12 rounded-2xl bg-[var(--pill-bg)] flex items-center justify-center text-[var(--text-2)] hover:bg-[#F26522] hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-[0_8px_20px_var(--orange-glow)]">
                   <TwitterIcon />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[1.1rem] font-black text-[var(--text)] mb-6 tracking-tight">Shop</h4>
              <ul className="space-y-4">
                <li><Link href="/cases" className="text-[var(--text-3)] hover:text-[#F26522] font-bold transition-colors text-[0.95rem]">Phone Cases</Link></li>
                <li><Link href="/posters" className="text-[var(--text-3)] hover:text-[#F26522] font-bold transition-colors text-[0.95rem]">Wall Posters</Link></li>
                <li><Link href="/glass" className="text-[var(--text-3)] hover:text-[#F26522] font-bold transition-colors text-[0.95rem]">Screen Protectors</Link></li>
                <li><Link href="#" className="text-[var(--text-3)] hover:text-[#F26522] font-bold transition-colors text-[0.95rem]">Bundles & Offers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[1.1rem] font-black text-[var(--text)] mb-6 tracking-tight">Stay in the loop</h4>
              <p className="text-[var(--text-3)] text-sm font-semibold mb-5 leading-relaxed">
                Join our newsletter for exclusive drops and 10% off your first order.
              </p>
              <form className="relative group">
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="w-full bg-[var(--pill-bg)] text-[var(--text)] border border-[var(--border)] focus:border-[#F26522] rounded-2xl px-4 py-4 focus:outline-none transition-all font-bold text-[0.9rem] placeholder:font-semibold placeholder:text-[var(--text-4)] shadow-inner" 
                />
                <button 
                  type="button" 
                  className="absolute right-2 top-2 bottom-2 px-5 bg-[#F26522] text-white rounded-[12px] font-bold text-[0.8rem] hover:bg-[#d95a1c] transition-all shadow-[0_4px_12px_var(--orange-glow)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <p className="text-[var(--text-4)] font-bold text-[0.85rem]">
              © 2026 Stiqr. All rights reserved.
            </p>
            <div className="flex gap-8 text-[0.85rem] font-bold">
              <Link href="/contact" className="text-[var(--text-4)] hover:text-[var(--text)] transition-colors">Contact Us</Link>
              <a href="/admin" className="text-[var(--text-4)] hover:text-[var(--text)] transition-colors">Admin Portal</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Mobile Bottom Nav ── */}
      <nav className="mobile-bottom-nav" id="mobile-bottom-nav">
        <div className="mobile-bottom-nav-inner">
          <Link href="/" className={`bottom-nav-item ${pathname === '/' ? "active" : ""}`} aria-label="Home"><HomeIcon /></Link>
          <Link href="/posters" className={`bottom-nav-item ${pathname === '/posters' ? "active" : ""}`} aria-label="Posters"><HeartIcon /></Link>
          <Link href="/cases" className={`bottom-nav-item ${pathname === '/cases' ? "active" : ""}`} aria-label="Cases">
            <CartNavIcon /><span className="nav-badge">2</span>
          </Link>
          {user ? (
            <Link href="/profile" className={`bottom-nav-item ${pathname === '/profile' ? "active" : ""}`} aria-label="Profile">
                <div className="w-[24px] h-[24px] rounded-full bg-gradient-to-tr from-[#F26522] to-orange-400 border border-[var(--border)] shadow-[0_2px_8px_var(--orange-glow)] overflow-hidden flex items-center justify-center transition-transform active:scale-95">
                 <span className="text-white text-[11px] font-black tracking-wider">{user.email?.charAt(0).toUpperCase() || "U"}</span>
                </div>
            </Link>
          ) : (
            <button onClick={() => setIsAuthModalOpen(true)} className={`bottom-nav-item`} aria-label="Sign In">
              <UserIcon size={24} />
            </button>
          )}
        </div>
      </nav>

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}
