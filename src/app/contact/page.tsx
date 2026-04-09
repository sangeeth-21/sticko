"use client";

import SiteLayout from "@/components/site-layout";
import { Send, MapPin, Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <SiteLayout>
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-12">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center p-4 bg-[var(--pill-bg)] rounded-3xl mb-6 shadow-sm">
             <MessageSquare className="w-8 h-8 text-[#F26522]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-[#F26522] tracking-tight mb-4">Get in touch</h1>
          <p className="text-[var(--text-3)] text-lg font-medium leading-relaxed">
            Whether you have a question about our cases, shipping, or just want to say hi — we're here for you. We typically respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[var(--card-bg)] rounded-3xl p-8 shadow-[var(--card-shadow)] border border-[var(--border)] h-full">
              <h3 className="text-xl font-bold tracking-tight text-[var(--text)] mb-6">Contact Info</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[var(--pill-bg)] rounded-xl text-[#F26522]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[var(--text-4)] uppercase tracking-wider mb-1">Email</p>
                    <a href="mailto:support@stiqr.com" className="text-sm font-semibold text-[var(--text)] hover:text-[#F26522] transition-colors">support@stiqr.com</a>
                    <p className="text-xs font-medium text-[var(--text-3)] mt-1">24/7 dedicated support</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[var(--pill-bg)] rounded-xl text-[#F26522]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[var(--text-4)] uppercase tracking-wider mb-1">Office</p>
                    <p className="text-sm font-semibold text-[var(--text)]">123 Stiqr Design Studio<br/>Creative District, NY 10012</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-[var(--card-bg)] rounded-3xl p-8 sm:p-10 shadow-[var(--card-shadow)] border border-[var(--border)] relative overflow-hidden group hover:shadow-[0_20px_40px_rgba(242,101,34,0.06)] transition-all duration-300">
              
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#F26522]/10 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none" />

              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[var(--text-2)] ml-1">First Name</label>
                    <input type="text" placeholder="John" className="w-full bg-[var(--pill-bg)] border-2 border-transparent focus:border-[#F26522]/50 focus:bg-[var(--bg)] rounded-2xl px-5 py-3.5 outline-none transition-all font-semibold text-[var(--text)] placeholder:font-medium placeholder:text-[var(--text-4)]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[var(--text-2)] ml-1">Last Name</label>
                    <input type="text" placeholder="Doe" className="w-full bg-[var(--pill-bg)] border-2 border-transparent focus:border-[#F26522]/50 focus:bg-[var(--bg)] rounded-2xl px-5 py-3.5 outline-none transition-all font-semibold text-[var(--text)] placeholder:font-medium placeholder:text-[var(--text-4)]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--text-2)] ml-1">Email Address</label>
                  <input type="email" placeholder="john@domain.com" className="w-full bg-[var(--pill-bg)] border-2 border-transparent focus:border-[#F26522]/50 focus:bg-[var(--bg)] rounded-2xl px-5 py-3.5 outline-none transition-all font-semibold text-[var(--text)] placeholder:font-medium placeholder:text-[var(--text-4)]" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--text-2)] ml-1">Message</label>
                  <textarea rows={5} placeholder="How can we help you today?" className="w-full bg-[var(--pill-bg)] border-2 border-transparent focus:border-[#F26522]/50 focus:bg-[var(--bg)] rounded-2xl px-5 py-3.5 outline-none transition-all font-semibold text-[var(--text)] placeholder:font-medium placeholder:text-[var(--text-4)] resize-y"></textarea>
                </div>

                <button type="submit" className="w-full bg-[#F26522] hover:bg-[#d95a1c] text-white font-bold py-4 rounded-xl shadow-[0_8px_20px_var(--orange-glow)] hover:shadow-[0_12px_24px_var(--orange-glow)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                   Send Message <Send className="w-4 h-4 ml-1" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </SiteLayout>
  );
}
