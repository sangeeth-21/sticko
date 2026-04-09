"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  Package, 
  ShoppingCart, 
  Bell,
  Search
} from "lucide-react";
import { LogoutButton } from "./logout-button";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      // Strict Identity Authentication Guard
      if (!currentUser || currentUser.email !== "admin@stiqr.in") {
         if (currentUser) await signOut(auth); // Forcibly log them out to be secure
         router.push("/login?callbackUrl=/admin");
      } else {
         setUser(currentUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  if (loading || !user) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[var(--bg-2)]">
        <div className="w-12 h-12 rounded-full border-4 border-[#F26522]/30 border-t-[#F26522] animate-spin" />
      </div>
    );
  }

  const navItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="h-screen overflow-hidden bg-[var(--bg-2)] text-[var(--text)] flex font-sans selection:bg-[#F26522] selection:text-white transition-colors duration-300">
      
      {/* 
        DESKTOP LAYOUT WRAPPER 
        Adds outer padding to create the floating app effect on md+ screens.
      */}
      <div className="flex-1 flex w-full h-full max-w-[1600px] mx-auto md:p-4 lg:p-6 md:gap-4 lg:gap-6 relative">
        
        {/* Floating Sidebar */}
        <aside className="w-64 shrink-0 rounded-3xl bg-[var(--card-bg)] shadow-[var(--card-shadow)] border border-[var(--border)] hidden md:flex flex-col overflow-hidden transition-colors duration-300">
          <div className="h-20 flex items-center px-6 border-b border-[var(--border)] pt-2">
            <Link href="/admin" className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight text-[#F26522] hover:text-[#d95a1c] transition-colors logo-text">
                Stiqr
              </span>
              <span className="font-bold text-lg tracking-tight text-[var(--text-3)] ml-1">Admin</span>
            </Link>
          </div>
          
          <nav className="flex-1 p-5 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === "/admin"; 
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-[0.9rem] font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-[var(--pill-active-bg)] text-[#F26522] shadow-[0_2px_12px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.2)] border border-[var(--border)]" 
                      : "text-[var(--text-2)] hover:bg-[var(--pill-bg)] hover:text-[var(--text)] border border-transparent"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-[#F26522]" : "opacity-80"}`} />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          <div className="p-5 border-t border-[var(--border)]">
            <LogoutButton />
          </div>
        </aside>

        {/* Main Content Area Container */}
        <div className="flex-1 flex flex-col min-w-0 md:bg-[var(--card-bg)] md:rounded-3xl md:shadow-[var(--card-shadow)] md:border border-[var(--border)] overflow-hidden relative transition-colors duration-300">
          
          {/* Glassy Top Header */}
          <header className="h-[72px] sticky top-0 z-20 bg-[var(--header-bg)] backdrop-blur-[24px] saturate-[180%] border-b border-[var(--border)] flex items-center justify-between px-4 sm:px-8 transition-colors duration-300">
            
            {/* Mobile Branding */}
            <div className="flex items-center justify-between w-full md:hidden">
              <Link href="/admin" className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-[#F26522] logo-text">
                  Stiqr
                </span>
                <span className="font-bold text-sm tracking-tight text-[var(--text-3)]">Admin</span>
              </Link>
            </div>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="h-[18px] w-[18px] text-[var(--text-3)]" />
                </div>
                <input
                  type="text"
                  placeholder="Search orders, customers, or products..."
                  className="block w-full pl-10 pr-3 py-2.5 border-none rounded-xl leading-5 bg-[var(--pill-bg)] text-[var(--text)] placeholder-[var(--text-3)] focus:outline-none focus:ring-1 focus:ring-[#F26522] focus:bg-[var(--bg)] sm:text-[0.9rem] transition-all duration-200"
                />
              </div>
            </div>

            {/* Actions Context */}
            <div className="flex items-center gap-4 ml-auto">
              <ThemeSwitcher />
              
              <button className="h-[38px] w-[38px] flex items-center justify-center rounded-xl bg-[var(--pill-bg)] text-[var(--text-2)] hover:bg-[var(--pill-active-bg)] hover:text-[var(--text)] border border-transparent hover:border-[var(--border)] transition-all duration-200 relative mb-[1px]">
                <span className="absolute top-2 right-2.5 w-[7px] h-[7px] bg-[#F26522] rounded-full shadow-[0_0_8px_rgba(242,101,34,0.6)]"></span>
                <Bell className="w-[18px] h-[18px]" />
              </button>

              <div className="h-[38px] w-[38px] rounded-xl bg-gradient-to-tr from-[#F26522] to-orange-400 border border-[var(--border)] shadow-[0_2px_8px_var(--orange-glow)] overflow-hidden flex items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-200">
                 <span className="text-white text-[11px] font-black tracking-wider">{user?.email?.charAt(0).toUpperCase() || "A"}</span>
              </div>
            </div>
          </header>

          {/* Main Scrollable Content */}
          <main className="flex-1 overflow-y-auto bg-[var(--bg-2)] md:bg-transparent p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-[1280px]">
              {children}
            </div>
            {/* Mobile spacing block to prevent content from hiding behind nav */}
            <div className="h-24 md:hidden"></div>
          </main>
        </div>

        {/* Mobile Bottom Nav - Matching front page .mobile-bottom-nav logic */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))]">
          <div className="flex items-center justify-around bg-[var(--bottom-bg)] backdrop-blur-[24px] saturate-[180%] rounded-2xl shadow-[var(--bottom-shadow)] p-[6px] border border-[var(--border)]">
             {navItems.slice(0, 4).map((item) => {
               const isActive = item.href === "/admin"; 
               return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={`flex flex-col items-center gap-[2px] p-2.5 rounded-[14px] transition-all duration-200 ${
                    isActive 
                      ? "text-[#F26522] bg-[var(--orange-tint)]" 
                      : "text-[var(--text-4)] hover:text-[#F26522]"
                  }`}
                >
                  <item.icon className={`w-[22px] h-[22px] ${isActive ? "stroke-[2.2]" : "stroke-[1.8]"}`} />
                  <span className="text-[10px] font-semibold">{item.name}</span>
                </Link>
               )
             })}
          </div>
        </div>

      </div>
    </div>
  );
}
