"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import SiteLayout from "@/components/site-layout";
import { LogOut, Package, User as UserIcon, ShieldCheck, Mail, Calendar } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        // If not logged in, boot them to home page (where they can sign in)
        router.push("/");
      } else {
        setUser(currentUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  // Loading state placeholder matching the design language
  if (loading || !user) {
    return (
      <SiteLayout>
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-12 min-h-[60vh] flex items-center justify-center">
           <div className="w-12 h-12 rounded-full border-4 border-[#F26522]/30 border-t-[#F26522] animate-spin" />
        </div>
      </SiteLayout>
    );
  }

  const creationDate = user.metadata.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })
    : "Recently";

  return (
    <SiteLayout>
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-12 md:py-16 animate-in fade-in duration-500">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-[#F26522] tracking-tight mb-2">My Profile</h1>
            <p className="text-[var(--text-3)] text-lg font-medium">Manage your account and view recent orders.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Account Details Card */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--card-bg)] rounded-[32px] p-8 shadow-[var(--card-shadow)] border border-[var(--border)] relative overflow-hidden group h-full">
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#F26522]/10 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F26522] to-orange-400 shadow-[0_4px_12px_var(--orange-glow)] flex items-center justify-center">
                   <span className="text-white text-2xl font-black">{user.email?.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--text)] tracking-tight">User Account</h3>
                  <p className="text-[var(--text-4)] text-sm font-semibold flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Verified
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-[0.75rem] font-bold text-[var(--text-4)] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> Email Address
                  </p>
                  <p className="text-[var(--text)] font-semibold truncate bg-[var(--pill-bg)] px-4 py-2.5 rounded-xl border border-[var(--border)]">{user.email}</p>
                </div>

                <div>
                  <p className="text-[0.75rem] font-bold text-[var(--text-4)] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Member Since
                  </p>
                  <p className="text-[var(--text)] font-semibold bg-[var(--pill-bg)] px-4 py-2.5 rounded-xl border border-[var(--border)]">{creationDate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders (Mock placeholder) */}
          <div className="lg:col-span-2">
            <div className="bg-[var(--card-bg)] rounded-[32px] p-8 md:p-10 shadow-[var(--card-shadow)] border border-[var(--border)] h-full min-h-[400px] flex flex-col">
               <div className="flex items-center justify-between mb-8">
                 <h2 className="text-2xl font-bold text-[var(--text)] tracking-tight flex items-center gap-3">
                   <Package className="w-6 h-6 text-[#F26522]" /> Order History
                 </h2>
               </div>

               <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto opacity-70">
                 <div className="w-20 h-20 bg-[var(--pill-bg)] rounded-full flex items-center justify-center mb-6">
                   <Package className="w-8 h-8 text-[var(--text-4)]" />
                 </div>
                 <h3 className="text-lg font-bold text-[var(--text)] mb-2">No past orders found</h3>
                 <p className="text-[var(--text-3)] text-sm font-medium">When you purchase cases or posters, your shipping status and digital receipts will appear here.</p>
                 <a href="/cases" className="mt-8 px-6 py-3 bg-[var(--pill-bg)] hover:bg-[#F26522] hover:text-white transition-all text-[#F26522] font-bold rounded-xl text-sm border-2 border-transparent hover:shadow-[0_4px_12px_rgba(242,101,34,0.3)]">
                   Start Shopping
                 </a>
               </div>
            </div>
          </div>

        </div>

        <div className="mt-12 flex justify-center lg:justify-start">
          <button 
            onClick={() => signOut(auth)}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 font-black hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors w-full md:w-auto shadow-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </SiteLayout>
  );
}
