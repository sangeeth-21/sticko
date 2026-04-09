"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { Loader2, Mail, Lock } from "lucide-react";

export function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("admin@stiqr.in");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Strict Admin Shield
      if (userCredential.user.email !== "admin@stiqr.in") {
        await signOut(auth);
        setError("Unauthorized identity. This panel is restricted strictly to admin@stiqr.in.");
        setLoading(false);
        return;
      }

      router.push(callbackUrl || "/admin");
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      <div className="rounded-lg bg-orange-50 dark:bg-[#F26522]/10 p-4 border border-orange-200 dark:border-[#F26522]/20 mb-6">
        <p className="text-sm text-orange-800 dark:text-[#F26522] font-medium">Restricted Administrative Area</p>
        <p className="text-xs text-orange-600 dark:text-[#F26522]/80 mt-1">
          Identity restricted to: <strong>admin@stiqr.in</strong>
        </p>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4 border border-red-200 dark:border-red-900/50">
          <p className="text-sm text-red-800 dark:text-red-400 font-semibold">{error}</p>
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Administrator Email
        </label>
        <div className="mt-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Mail className="h-5 w-5" />
          </div>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="appearance-none block w-full pl-10 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#F26522] focus:border-[#F26522] sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Passphrase
        </label>
        <div className="mt-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Lock className="h-5 w-5" />
          </div>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="appearance-none block w-full pl-10 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#F26522] focus:border-[#F26522] sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white transition-colors"
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-2.5 px-4 rounded-lg shadow-[0_4px_14px_var(--orange-glow)] hover:shadow-[0_6px_20px_var(--orange-glow)] text-sm font-bold text-white bg-[#F26522] hover:bg-[#d95a1c] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
             "Authenticate"
          )}
        </button>
      </div>
    </form>
  );
}
