"use client";

import { useState, useEffect, use } from "react";
import SiteLayout from "@/components/site-layout";
import Image from "next/image";
import Link from "next/link";
import { 
  Loader2, 
  ShoppingCart, 
  ArrowLeft, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Star
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  mrp: number | null;
  description: string;
  image_key: string;
  category_name: string;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products?id=${id}`);
        if (res.ok) {
          const data = await res.json() as Product;
          setProduct(data);
        }
      } catch (err) {
        console.error("Failed to fetch product:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return (
      <SiteLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-[#F26522]" />
          <p className="text-[var(--text-3)] font-medium animate-pulse">Loading product details...</p>
        </div>
      </SiteLayout>
    );
  }

  if (!product) {
    return (
      <SiteLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-6 text-center">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-red-500" />
          </div>
          <div>
            <h1 className="text-2xl font-black mb-2">Product Not Found</h1>
            <p className="text-[var(--text-3)] max-w-xs">The product you are looking for doesn't exist or has been removed.</p>
          </div>
          <Link href="/" className="px-8 py-3 bg-[#F26522] text-white font-bold rounded-2xl shadow-lg">
             Back to Home
          </Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-8 md:py-16">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-8 md:mb-12 flex items-center gap-2 text-sm font-bold text-[var(--text-3)]">
          <Link href={`/${product.category_name.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-[#F26522] transition-colors">
            {product.category_name}
          </Link>
          <span className="opacity-30">/</span>
          <span className="text-[var(--text)] truncate">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Column: Image Showcase */}
          <div className="lg:w-1/2">
            <div className="relative aspect-[4/5] md:aspect-square bg-[var(--bg-2)] rounded-[40px] overflow-hidden border border-[var(--border)] group">
              <Image 
                src={`/api/image/${product.image_key}`} 
                alt={product.name} 
                fill 
                unoptimized
                className="object-cover transition-transform duration-1000 group-hover:scale-105" 
              />
              <div className="absolute top-6 left-6">
                 <Link 
                   href={`/${product.category_name.toLowerCase().replace(/\s+/g, '-')}`}
                   className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"
                 >
                   <ArrowLeft className="w-6 h-6 text-white" />
                 </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Product Specs */}
          <div className="lg:w-1/2 flex flex-col pt-4">
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 bg-[#F26522]/10 text-[#F26522] text-[10px] font-black tracking-widest uppercase rounded-lg">
                  New Arrival
                </span>
                <div className="flex items-center gap-1 text-orange-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-xs font-bold text-[var(--text-2)]">4.9 (120+ Reviews)</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[var(--text)] tracking-tight mb-6 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-end gap-5 mb-8 flex-wrap">
                <p className="text-[#F26522] text-5xl md:text-6xl font-black tracking-tighter">
                  {formatINR(product.price)}
                </p>
                {product.mrp && product.mrp > product.price && (
                  <p className="text-[var(--text-4)] text-2xl line-through decoration-red-500/30 font-black mb-2">
                    {formatINR(product.mrp)}
                  </p>
                )}
                {product.mrp && product.mrp > product.price && (
                  <span className="bg-red-500/10 text-red-500 px-4 py-2 rounded-2xl text-sm font-black uppercase tracking-widest mb-2 border border-red-500/20">
                    Save {Math.round(((product.mrp - product.price) / product.mrp) * 100)}%
                  </span>
                )}
              </div>

              <div className="p-6 bg-[var(--card-bg)] border border-[var(--border)] rounded-3xl mb-10 shadow-sm">
                <h3 className="text-sm font-black uppercase tracking-wider text-[var(--text-3)] mb-4">Product Story</h3>
                <p className="text-[var(--text-2)] text-lg leading-relaxed font-medium">
                  {product.description || "Elevate your everyday aesthetic with this premium piece. Crafted for those who demand excellence, our posters use archival-grade inks and museum-quality paper to ensure your visuals stay vibrant and sharp for a lifetime."}
                </p>
              </div>

              {/* Action Stack */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="flex-[2] py-5 bg-[#F26522] text-white font-black rounded-2xl shadow-[0_8px_30px_var(--orange-glow)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-lg">
                  <ShoppingCart className="w-6 h-6" /> Add to Cart
                </button>
                <button className="flex-1 py-5 bg-[var(--pill-bg)] text-[var(--text)] font-bold rounded-2xl hover:bg-[var(--pill-active-bg)] transition-all flex items-center justify-center gap-3 text-lg border border-[var(--border)]">
                  Quick Buy
                </button>
              </div>

              {/* Value Propositions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[var(--border)]">
                <div className="flex flex-col items-center sm:items-start gap-2 text-center sm:text-left">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                    <Truck className="w-5 h-5 text-blue-500" />
                  </div>
                  <h4 className="text-xs font-bold">Free Shipping</h4>
                  <p className="text-[10px] text-[var(--text-4)]">On all orders above ₹999</p>
                </div>
                <div className="flex flex-col items-center sm:items-start gap-2 text-center sm:text-left">
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  </div>
                  <h4 className="text-xs font-bold">Secure Checkout</h4>
                  <p className="text-[10px] text-[var(--text-4)]">100% encrypted payment</p>
                </div>
                <div className="flex flex-col items-center sm:items-start gap-2 text-center sm:text-left">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-purple-500" />
                  </div>
                  <h4 className="text-xs font-bold">Easy Returns</h4>
                  <p className="text-[10px] text-[var(--text-4)]">7-day replacement policy</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
