"use client";

import { LogOut } from "lucide-react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
         await signOut(auth);
         router.push("/login");
      }}
      className="flex items-center gap-3 px-4 py-3 w-full rounded-2xl text-[0.9rem] font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-200 group border border-transparent hover:border-red-200 dark:hover:border-red-500/20"
    >
      <LogOut className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
      Sign out
    </button>
  );
}
