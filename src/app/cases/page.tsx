"use client";

import { useState, useEffect } from "react";
import SiteLayout from "@/components/site-layout";
import Image from "next/image";
import Link from "next/link";
import { Loader2, Filter, Smartphone, Check, ChevronRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  mrp: number | null;
  description: string;
  image_key: string;
  brand: string | null;
}

export default function CasesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState<string>("All");

  useEffect(() => {
    async function fetchCases() {
      try {
        const res = await fetch("/api/products?category=Phone Cases");
        if (res.ok) {
          const data = await res.json() as Product[];
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to fetch cases:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCases();
  }, []);

  const brands = ["All", ...Array.from(new Set(products.map(p => p.brand).filter(Boolean))) as string[]];
  const filteredProducts = selectedBrand === "All" 
    ? products 
    : products.filter(p => p.brand === selectedBrand);

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <SiteLayout>
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-12 md:py-20">
        
        {/* Hero Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-black text-[#F26522] tracking-tighter mb-6">
              Phone Cases
            </h1>
            <p className="text-[var(--text-2)] text-xl font-medium leading-relaxed">
              Ultimate protection meets breathtaking design. Our cases are drop-tested and engineered 
              for every generation of your favorite devices.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-[var(--text-4)]">
             <span>Home</span>
             <ChevronRight className="w-4 h-4" />
             <span className="text-[#F26522]">Collections</span>
          </div>
        </div>

        {/* Brand Filter Bar */}
        <div className="mb-12 flex flex-col gap-6">
          <div className="flex items-center gap-3 text-[var(--text)]">
            <Filter className="w-5 h-5 text-[#F26522]" />
            <h3 className="font-black uppercase tracking-wider text-sm">Filter by Brand</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {brands.map(brand => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center gap-2 border ${
                  selectedBrand === brand 
                  ? "bg-[#F26522] text-white border-[#F26522] shadow-[0_4px_14px_var(--orange-glow)]" 
                  : "bg-[var(--pill-bg)] text-[var(--text-2)] border-[var(--border)] hover:border-[#F26522]/30"
                }`}
              >
                {selectedBrand === brand && <Check className="w-4 h-4" />}
                {brand}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <Loader2 className="w-12 h-12 animate-spin text-[#F26522]" />
            <p className="text-[var(--text-3)] font-bold animate-pulse text-lg">Curating cases...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <Link 
                key={product.id} 
                href={`/product/${product.id}`}
                className="group relative flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both" 
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative aspect-[4/5] bg-[var(--bg-2)] rounded-[32px] overflow-hidden border border-[var(--border)] transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-[#F26522]/10 group-hover:-translate-y-2">
                  <Image 
                    src={`/api/image/${product.image_key}`} 
                    alt={product.name} 
                    fill 
                    unoptimized
                    className="object-contain p-12 transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl" 
                  />
                  
                  {/* Brand Badge */}
                  {product.brand && (
                    <div className="absolute top-6 left-6 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-xl border border-white/10 flex items-center gap-2">
                      <Smartphone className="w-3.5 h-3.5 text-white/80" />
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">{product.brand}</span>
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-8">
                     <div className="w-full py-4 bg-white text-black font-black rounded-2xl shadow-xl flex items-center justify-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-all">
                        View Product <ChevronRight className="w-5 h-5" />
                     </div>
                  </div>
                  {product.mrp && product.mrp > product.price && (
                    <div className="absolute top-6 right-6 px-2.5 py-1.5 bg-red-500 text-white rounded-xl shadow-[0_4px_12px_rgba(239,68,68,0.3)] border border-red-400/20 z-10">
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                        {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-6 px-2">
                  <h3 className="text-lg font-black text-[var(--text)] tracking-tight line-clamp-1 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-end gap-3 flex-wrap">
                    <span className="text-2xl font-black text-[#F26522]">
                      {formatINR(product.price)}
                    </span>
                    {product.mrp && product.mrp > product.price && (
                      <span className="text-[var(--text-4)] text-sm line-through font-bold mb-1">
                        {formatINR(product.mrp)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="py-32 text-center border-2 border-dashed border-[var(--border)] rounded-[40px] animate-in fade-in zoom-in-95 duration-500">
            <Smartphone className="w-16 h-16 text-[var(--text-4)] mx-auto mb-6 opacity-20" />
            <h3 className="text-2xl font-black text-[var(--text)] mb-3">No Cases Found</h3>
            <p className="text-[var(--text-3)] font-medium max-w-sm mx-auto">
              We couldn't find any {selectedBrand !== "All" ? selectedBrand : ""} cases in this collection. Try another filter!
            </p>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}

// Missing import fix
import { Plus } from "lucide-react";
