"use client";

import { useState } from "react";
import { auth, googleProvider } from "@/lib/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup,
  sendEmailVerification,
  signOut
} from "firebase/auth";
import { X, Loader2, Mail, Lock, CheckCircle2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [verificationMessage, setVerificationMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setError(null);
    setVerificationMessage(null);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    resetForm();

    try {
      if (isLogin) {
        // Sign In Logic
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        
        if (!userCredential.user.emailVerified) {
          await signOut(auth); // Immediately sign them back out
          setError("Please verify your email address before logging in. Check your inbox.");
          setLoading(false);
          return;
        }

        // Sync with Cloudflare D1 Database
        fetch("/api/user/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ uid: userCredential.user.uid, email: userCredential.user.email })
        }).catch(err => console.error("D1 Sync Error:", err));

        onClose(); // Clean success
      } else {
        // Registration Logic
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
          setLoading(false);
          return;
        }

        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await sendEmailVerification(userCredential.user);
        
        // Sync with Cloudflare D1 Database
        fetch("/api/user/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ uid: userCredential.user.uid, email: userCredential.user.email })
        }).catch(err => console.error("D1 Sync Error:", err));

        // Force sign out until they verify
        await signOut(auth);
        
        // Prepare UI for login side
        setPassword("");
        setConfirmPassword("");
        setIsLogin(true);
        setVerificationMessage("Registration successful! Please check your email to verify your account. Once verified, you can sign in.");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during authentication.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    resetForm();
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      
      // Sync with Cloudflare D1 Database
      fetch("/api/user/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: userCredential.user.uid, email: userCredential.user.email })
      }).catch(err => console.error("D1 Sync Error:", err));

      onClose(); // External providers like Google automatically handle email verification trust
    } catch (err: any) {
      setError(err.message || "Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Blurred overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-[var(--card-bg)] rounded-[32px] shadow-2xl border border-[var(--border)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-[#F26522]/20 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="p-8 relative z-10">
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-2 rounded-full bg-[var(--pill-bg)] text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--pill-active-bg)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="text-3xl font-black text-[var(--text)] tracking-tight mb-2">
            {isLogin ? "Welcome back" : "Create account"}
          </h2>
          <p className="text-[var(--text-3)] text-sm font-semibold mb-8">
            {isLogin ? "Sign in to access your Stiqr profile." : "Join Stiqr securely today."}
          </p>

          {/* Social Auth */}
          <button 
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-[var(--pill-bg)] hover:bg-[#F26522]/10 text-[var(--text)] font-bold py-3.5 px-4 rounded-xl transition-colors border border-[var(--border)] hover:border-[#F26522]/30 mb-6 disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-[var(--border)]"></div>
            <span className="text-[var(--text-4)] text-xs font-bold uppercase tracking-wider">Or continue with email</span>
            <div className="h-px flex-1 bg-[var(--border)]"></div>
          </div>

          {verificationMessage && (
            <div className="p-4 mb-6 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-700 dark:text-emerald-300 font-bold leading-snug">{verificationMessage}</p>
            </div>
          )}

          {error && (
            <div className="p-3 mb-6 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl">
              <p className="text-xs text-red-600 dark:text-red-400 font-semibold">{error}</p>
            </div>
          )}

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-4)]">
                <Mail className="h-5 w-5" />
              </div>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address" 
                required
                className="w-full bg-[var(--pill-bg)] text-[var(--text)] border-2 border-transparent focus:border-[#F26522]/50 focus:bg-[var(--bg)] rounded-xl pl-11 px-4 py-3.5 outline-none transition-all font-semibold text-[0.9rem] placeholder:font-medium placeholder:text-[var(--text-4)]" 
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-4)]">
                <Lock className="h-5 w-5" />
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password" 
                required
                className="w-full bg-[var(--pill-bg)] text-[var(--text)] border-2 border-transparent focus:border-[#F26522]/50 focus:bg-[var(--bg)] rounded-xl pl-11 px-4 py-3.5 outline-none transition-all font-semibold text-[0.9rem] placeholder:font-medium placeholder:text-[var(--text-4)]" 
              />
            </div>

            {!isLogin && (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-4)]">
                  <Lock className="h-5 w-5" />
                </div>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password" 
                  required
                  className="w-full bg-[var(--pill-bg)] text-[var(--text)] border-2 border-transparent focus:border-[#F26522]/50 focus:bg-[var(--bg)] rounded-xl pl-11 px-4 py-3.5 outline-none transition-all font-semibold text-[0.9rem] placeholder:font-medium placeholder:text-[var(--text-4)]" 
                />
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#F26522] text-white font-bold py-3.5 rounded-xl mt-2 hover:bg-[#d95a1c] transition-all shadow-[0_4px_14px_var(--orange-glow)] hover:shadow-[0_6px_20px_var(--orange-glow)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center disabled:opacity-70 disabled:hover:translate-y-0"
            >
               {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? "Sign In" : "Create Account")}
            </button>
          </form>

          <p className="text-center text-sm font-semibold text-[var(--text-3)] mt-8">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button 
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                resetForm();
                setLoading(false);
              }}
              className="text-[#F26522] hover:text-[#d95a1c] transition-colors hover:underline"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}
