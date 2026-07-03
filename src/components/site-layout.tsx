"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { AuthModal } from "@/components/auth-modal";

/* ── Product type ── */
interface Product {
  id: string;
  name: string;
  price: number;
  mrp: number | null;
  description: string | null;
  image_key: string | null;
  category_name: string;
  brand: string | null;
}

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
function CloseIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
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

/* ── Search Modal Component ── */
function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const router = useRouter();

  // Fetch all products once when modal opens
  useEffect(() => {
    if (isOpen && !fetched) {
      setLoading(true);
      fetch("/api/products")
        .then(r => r.json())
        .then((data: Product[]) => {
          setAllProducts(Array.isArray(data) ? data : []);
          setFetched(true);
        })
        .catch(() => setAllProducts([]))
        .finally(() => setLoading(false));
    }
  }, [isOpen, fetched]);

  // Filter products when query changes
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setActiveIndex(-1);
      return;
    }
    const q = query.toLowerCase();
    const filtered = allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category_name?.toLowerCase().includes(q) ||
      p.brand?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q)
    ).slice(0, 8);
    setResults(filtered);
    setActiveIndex(-1);
  }, [query, allProducts]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      setQuery("");
      setResults([]);
      setActiveIndex(-1);
    }
  }, [isOpen]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") { onClose(); return; }
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex(i => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(i => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = activeIndex >= 0 ? results[activeIndex] : results[0];
      if (target) { router.push(`/product/${target.id}`); onClose(); }
    }
  }, [results, activeIndex, onClose, router]);

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const item = listRef.current.children[activeIndex] as HTMLElement;
      item?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  if (!isOpen) return null;

  const formatINR = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const categoryColors: Record<string, string> = {
    "Phone Cases": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    "Posters": "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    "Tempered Glass": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[9000] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="fixed inset-x-0 top-0 z-[9001] flex justify-center px-4 pt-[5vh] sm:pt-[10vh] pb-4"
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
      >
        <div
          className="w-full max-w-2xl bg-[var(--card-bg)] rounded-2xl sm:rounded-3xl shadow-[0_32px_80px_rgba(0,0,0,0.25)] border border-[var(--border)] overflow-hidden flex flex-col"
          style={{ maxHeight: "85vh" }}
          onClick={e => e.stopPropagation()}
        >
          {/* Search Input Row */}
          <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-[var(--border)] flex-shrink-0">
            <span className="text-[var(--text-3)] flex-shrink-0">
              <SearchIcon size={20} />
            </span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search products, categories, brands…"
              className="flex-1 bg-transparent text-[var(--text)] placeholder:text-[var(--text-4)] text-base sm:text-lg font-semibold outline-none border-none min-w-0"
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="flex-shrink-0 h-7 w-7 rounded-full bg-[var(--pill-bg)] hover:bg-[var(--bg-3)] flex items-center justify-center text-[var(--text-3)] hover:text-[var(--text)] transition-all"
                aria-label="Clear search"
              >
                <CloseIcon size={14} />
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-shrink-0 hidden sm:flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[var(--text-3)] bg-[var(--pill-bg)] rounded-lg hover:bg-[var(--bg-3)] hover:text-[var(--text)] transition-all"
              aria-label="Close search"
            >
              ESC
            </button>
            <button
              onClick={onClose}
              className="flex-shrink-0 sm:hidden h-8 w-8 rounded-xl bg-[var(--pill-bg)] flex items-center justify-center text-[var(--text-3)] hover:text-[var(--text)] transition-all"
              aria-label="Close search"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            {/* Loading state */}
            {loading && (
              <div className="flex items-center justify-center py-16 gap-3 text-[var(--text-3)]">
                <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                <span className="font-semibold text-sm">Loading products…</span>
              </div>
            )}

            {/* Empty query — show popular categories */}
            {!loading && !query && (
              <div className="p-4 sm:p-5">
                <p className="text-xs font-black uppercase tracking-widest text-[var(--text-4)] mb-4">Browse Categories</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: "Phone Cases", href: "/cases", icon: "📱", desc: "Premium protection" },
                    { label: "Posters", href: "/posters", icon: "🖼️", desc: "Wall art & prints" },
                    { label: "Tempered Glass", href: "/glass", icon: "🛡️", desc: "Screen protectors" },
                  ].map(cat => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={onClose}
                      className="group flex items-center gap-3 p-4 rounded-2xl bg-[var(--pill-bg)] hover:bg-[var(--orange-tint)] border border-transparent hover:border-[var(--orange-glow)] transition-all duration-200"
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <div className="min-w-0">
                        <p className="font-bold text-[var(--text)] text-sm truncate">{cat.label}</p>
                        <p className="text-xs text-[var(--text-3)] font-semibold">{cat.desc}</p>
                      </div>
                      <span className="ml-auto text-[var(--text-4)] group-hover:text-[#F26522] transition-colors flex-shrink-0">
                        <ArrowRightIcon size={14} />
                      </span>
                    </Link>
                  ))}
                </div>
                <p className="text-xs text-[var(--text-4)] font-semibold text-center mt-5 hidden sm:block">
                  <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-3)] text-[var(--text-3)] font-mono text-[10px] border border-[var(--border)]">↑</kbd>{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-3)] text-[var(--text-3)] font-mono text-[10px] border border-[var(--border)]">↓</kbd>{" "}
                  to navigate &nbsp;·&nbsp;{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-3)] text-[var(--text-3)] font-mono text-[10px] border border-[var(--border)]">↵</kbd>{" "}
                  to open &nbsp;·&nbsp;{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-3)] text-[var(--text-3)] font-mono text-[10px] border border-[var(--border)]">Esc</kbd>{" "}
                  to close
                </p>
              </div>
            )}

            {/* No results */}
            {!loading && query && results.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-[var(--pill-bg)] flex items-center justify-center text-2xl mb-1">🔍</div>
                <p className="font-black text-[var(--text)] text-lg">No results for &ldquo;{query}&rdquo;</p>
                <p className="text-[var(--text-3)] text-sm font-semibold max-w-xs">
                  Try searching by product name, category, or brand.
                </p>
              </div>
            )}

            {/* Results list */}
            {!loading && results.length > 0 && (
              <div className="p-2 sm:p-3">
                <p className="text-xs font-black uppercase tracking-widest text-[var(--text-4)] px-3 py-2 mb-1">
                  {results.length} result{results.length !== 1 ? "s" : ""}
                </p>
                <ul ref={listRef} className="space-y-1">
                  {results.map((product, i) => {
                    const isActive = i === activeIndex;
                    const discount = product.mrp && product.mrp > product.price
                      ? Math.round((1 - product.price / product.mrp) * 100)
                      : null;
                    const catColor = categoryColors[product.category_name] || "bg-gray-500/10 text-gray-500";

                    return (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={onClose}
                          className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl transition-all duration-150 group ${
                            isActive
                              ? "bg-[var(--orange-tint)] border border-[rgba(242,101,34,0.2)]"
                              : "hover:bg-[var(--pill-bg)] border border-transparent"
                          }`}
                          onMouseEnter={() => setActiveIndex(i)}
                        >
                          {/* Product Image */}
                          <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-[var(--bg-3)] border border-[var(--border)] relative">
                            {product.image_key ? (
                              <Image
                                src={`/api/image/${product.image_key}`}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="64px"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xl">📦</div>
                            )}
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start gap-2 flex-wrap mb-1">
                              <p className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${catColor}`}>
                                {product.category_name}
                              </p>
                              {product.brand && (
                                <p className="text-[10px] font-bold text-[var(--text-4)] bg-[var(--pill-bg)] px-2 py-0.5 rounded-full">
                                  {product.brand}
                                </p>
                              )}
                            </div>
                            <p className="font-bold text-[var(--text)] text-sm sm:text-base leading-tight truncate">
                              {product.name}
                            </p>
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                              <span className="font-black text-[#F26522] text-sm sm:text-base">
                                {formatINR(product.price)}
                              </span>
                              {product.mrp && product.mrp > product.price && (
                                <>
                                  <span className="text-[var(--text-4)] text-xs font-semibold line-through">
                                    {formatINR(product.mrp)}
                                  </span>
                                  {discount && (
                                    <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                                      -{discount}%
                                    </span>
                                  )}
                                </>
                              )}
                            </div>
                          </div>

                          {/* Arrow */}
                          <span className={`flex-shrink-0 transition-all ${isActive ? "text-[#F26522] translate-x-0.5" : "text-[var(--text-4)] group-hover:text-[var(--text-3)]"}`}>
                            <ArrowRightIcon size={16} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* View all link */}
                <div className="px-3 pt-2 pb-1 mt-2 border-t border-[var(--border)]">
                  <Link
                    href={`/cases`}
                    onClick={onClose}
                    className="flex items-center gap-2 py-2 text-sm font-bold text-[var(--text-3)] hover:text-[#F26522] transition-colors"
                  >
                    <SearchIcon size={14} />
                    <span>View all products</span>
                    <ArrowRightIcon size={12} />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Site Layout Component ── */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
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

  // Global keyboard shortcut: Cmd/Ctrl+K opens search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [searchOpen]);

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

            {/* Search Button — Desktop */}
            <button
              className="icon-btn group relative"
              id="search-btn"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon size={24} />
              {/* Keyboard shortcut hint */}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap hidden group-hover:flex items-center gap-1 px-2 py-1 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg shadow-lg text-[10px] font-bold text-[var(--text-3)] pointer-events-none z-10 transition-all">
                <kbd className="font-mono">⌘K</kbd>
              </span>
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

          <div className="mobile-header-right flex items-center gap-1">
            {mounted && <ThemeToggle isDark={isDark} onToggle={toggleTheme} />}
            {/* Search button in mobile header */}
            <button
              className="icon-btn"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon size={20} />
            </button>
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

        {/* Search in mobile menu */}
        <button
          onClick={() => { setMenuOpen(false); setSearchOpen(true); }}
          className="flex items-center gap-3 w-full py-4 px-5 text-[1.1rem] font-bold text-[var(--text-2)] border-b border-[var(--border)] hover:text-[#F26522] transition-colors"
        >
          <SearchIcon size={18} />
          Search products…
        </button>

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
          {/* Search button in bottom nav */}
          <button
            className="bottom-nav-item"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon size={22} />
          </button>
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

      {/* ── Search Modal ── */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}
