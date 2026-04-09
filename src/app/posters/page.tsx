"use client";

import { useState, useEffect } from "react";
import SiteLayout from "@/components/site-layout";
import Image from "next/image";
import Link from "next/link";
import { Loader2, Info, ArrowRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  mrp: number | null;
  description: string;
  image_key: string;
  category_name: string;
}

export default function PostersPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosters() {
      try {
        const res = await fetch("/api/products?category=Posters");
        if (res.ok) {
          const data = await res.json() as Product[];
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to fetch posters:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPosters();
  }, []);

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <SiteLayout>
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-12">
        <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-5xl font-black text-[#F26522] tracking-tight mb-4">Premium Wall Posters</h1>
          <p className="text-[var(--text-2)] text-lg max-w-2xl font-medium leading-relaxed">
            Transform your space with our high-definition wall posters printed on archival-grade matte paper. 
            Designed to bring vibrant energy to any room.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-[#F26522]" />
            <p className="text-[var(--text-3)] font-medium animate-pulse">Loading collection...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 gap-y-12">
            {products.map((product, index) => (
              <Link 
                key={product.id} 
                href={`/product/${product.id}`}
                className="group animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/5] bg-[var(--bg-2)] rounded-2xl overflow-hidden border border-[var(--border)] transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-[#F26522]/10 group-hover:-translate-y-2">
                  <Image 
                    src={`/api/image/${product.image_key}`} 
                    alt={product.name} 
                    fill 
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                     <div className="w-full py-3 bg-white/20 backdrop-blur-md rounded-xl text-white font-bold text-sm border border-white/30 flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        View Details <ArrowRight className="w-4 h-4" />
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
            {products.length === 0 && (
              <div className="col-span-full py-24 text-center border-2 border-dashed border-[var(--border)] rounded-[32px]">
                <Info className="w-12 h-12 text-[var(--text-4)] mx-auto mb-4" />
                <p className="text-[var(--text-3)] font-bold text-lg">No posters available in the collection yet.</p>
                <p className="text-[var(--text-4)] text-sm">Check back soon for new drops!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
