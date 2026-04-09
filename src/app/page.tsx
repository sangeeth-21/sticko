"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import SiteLayout from "@/components/site-layout";
import { Loader2, ArrowRight, X } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  mrp: number | null;
  description: string;
  image_key: string;
  category_name: string;
  is_hero: number | boolean;
  hero_title: string | null;
  hero_subtitle: string | null;
}

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  link: string;
}

const heroSlides = [
  {
    id: 1,
    title: "Premium Phone Cases",
    subtitle: "Style meets ultimate device protection. Crafted for durability.",
    image: "/products/geometric-case.png",
    buttonText: "Shop Cases",
    link: "/cases"
  },
  {
    id: 2,
    title: "Abstract Posters",
    subtitle: "Bring life to your walls with vibrant, high-fidelity prints.",
    image: "/products/poster.png",
    buttonText: "View Posters",
    link: "/posters"
  },
  {
    id: 3,
    title: "Perfect Protection",
    subtitle: "9H Hardness Tempered Glass for crystal clear safety.",
    image: "/products/tempered-glass.png",
    buttonText: "Explore Glass",
    link: "/glass"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [heroSlidesDynamic, setHeroSlidesDynamic] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewSlide, setPreviewSlide] = useState<HeroSlide | null>(null);

  const openPreview = (slide: HeroSlide) => {
    setPreviewSlide(slide);
    setIsPreviewOpen(true);
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const [prodRes, heroRes] = await Promise.all([
          fetch(`/api/products?t=${Date.now()}`, { cache: 'no-store' }),
          fetch(`/api/products?hero=true&t=${Date.now()}`, { cache: 'no-store' })
        ]);

        if (prodRes.ok) {
          const data = await prodRes.json() as Product[];
          setProducts(data.slice(0, 8));
        }

        if (heroRes.ok) {
          const heroData = await heroRes.json() as Product[];
          if (heroData.length > 0) {
            const mappedSlides = heroData.map(p => ({
              id: p.id,
              title: p.hero_title || p.name,
              subtitle: p.hero_subtitle || p.description || "Premium quality product from Sticko.",
              image: `/api/image/${p.image_key}`,
              buttonText: "Shop Now",
              link: `/product/${p.id}`
            }));
            setHeroSlidesDynamic(mappedSlides);
          } else {
            // Fallback to defaults if no products marked as hero
            setHeroSlidesDynamic(heroSlides.map(s => ({ ...s, id: String(s.id) })));
          }
        }
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  useEffect(() => {
    if (heroSlidesDynamic.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlidesDynamic.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlidesDynamic.length]);

  const getGradient = (index: number) => {
    const gradients = [
      "from-[#F26522]/20 to-transparent",
      "from-blue-500/10 to-transparent",
      "from-purple-500/10 to-transparent",
      "from-emerald-500/10 to-transparent"
    ];
    return gradients[index % gradients.length];
  };

  return (
    <SiteLayout>
      {/* ── Hero Slider ── */}
      <section className="hero overflow-hidden py-6 md:py-10" id="hero-section">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="relative bg-[var(--bg-2)] rounded-[32px] md:rounded-[60px] overflow-hidden border border-[var(--border)] min-h-[750px] md:min-h-[850px] lg:min-h-[750px] shadow-2xl flex items-center">
            {/* dynamic backglow */}
            <div className={`absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[120px] opacity-20 transition-all duration-1000 ${currentSlide % 2 === 0 ? 'bg-[#F26522]' : 'bg-blue-500'}`} />
            <div className={`absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-[120px] opacity-10 transition-all duration-1000 ${currentSlide % 2 === 0 ? 'bg-blue-500' : 'bg-[#F26522]'}`} />

            <div className="relative z-10 w-full h-full min-h-inherit flex items-center">
              {heroSlidesDynamic.map((slide, index) => (
                <div 
                  key={slide.id} 
                  className={`absolute inset-0 flex flex-col md:flex-row items-center justify-center md:items-center md:justify-between px-6 md:px-24 py-20 md:py-0 gap-10 md:gap-20 transition-all duration-1000 ease-in-out ${
                    index === currentSlide 
                      ? "opacity-100 translate-y-0 visible" 
                      : "opacity-0 translate-y-12 invisible"
                  }`}
                >
                  <div className="max-w-2xl text-center md:text-left order-2 md:order-1 space-y-6 md:space-y-10 relative">
                    {/* Visual box for contrast on mobile */}
                    <div className="absolute -inset-6 bg-white/5 dark:bg-black/5 backdrop-blur-3xl rounded-[40px] -z-10 md:hidden" />
                    
                    <div className="space-y-4 md:space-y-6">
                      <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[var(--bg)]/80 backdrop-blur-xl rounded-2xl border border-[var(--border)] shadow-xl animate-in fade-in slide-in-from-left-8 duration-700">
                        <span className="flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-[#F26522] opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F26522]"></span>
                        </span>
                        <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-[var(--text-3)]">Official Drop</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight md:leading-[0.9] tracking-tighter text-[var(--text)] text-balance">
                        {slide.title}
                      </h1>
                    </div>
                    
                    <p className="text-base md:text-2xl text-[var(--text-2)] font-medium leading-relaxed max-w-lg mx-auto md:mx-0 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                      {slide.subtitle}
                    </p>
                    
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 md:gap-8 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
                      <Link 
                        href={slide.link} 
                        className="group relative h-16 md:h-20 px-10 md:px-14 bg-gradient-to-r from-[#F26522] to-[#ff844b] text-white rounded-[24px] md:rounded-[32px] font-black text-lg md:text-xl flex items-center justify-center gap-3 transition-all hover:scale-[1.03] active:scale-95 shadow-[0_20px_60px_var(--orange-glow)]"
                      >
                        {slide.buttonText}
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                      </Link>
                      
                      <button 
                        onClick={() => openPreview(slide)}
                        className="h-16 md:h-20 px-8 text-[var(--text)] font-black text-lg hover:text-[#F26522] transition-colors border-2 border-[var(--border)] rounded-[24px] md:rounded-[32px] hover:border-[#F26522]/30 bg-transparent flex items-center gap-3 group"
                      >
                        Live Preview
                        <div className="w-8 h-8 rounded-full bg-[var(--pill-bg)] group-hover:bg-[#F26522]/10 flex items-center justify-center transition-colors">
                          <ArrowRight className="w-4 h-4 -rotate-45" />
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="relative flex-1 w-full md:w-1/2 h-[300px] sm:h-[400px] md:h-[600px] order-1 md:order-2 flex items-center justify-center transition-all duration-1000 delay-300">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#F26522]/20 to-transparent rounded-full blur-3xl opacity-60 scale-125" />
                    <div className="relative w-full h-full animate-float flex items-center justify-center px-6">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        priority
                        unoptimized
                        className="object-contain drop-shadow-[0_45px_90px_rgba(0,0,0,0.3)] transition-all duration-700 hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination / Controls */}
            <div className="absolute bottom-10 left-8 md:left-24 z-30 flex items-center gap-8">
              <div className="flex items-center gap-3">
                {heroSlidesDynamic.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`group relative h-1.5 rounded-full transition-all duration-500 overflow-hidden ${
                      index === currentSlide ? "bg-[#F26522] w-16" : "bg-[var(--border)] w-4 hover:w-8 hover:bg-[var(--text-4)]"
                    }`}
                  >
                    {index === currentSlide && (
                      <div className="absolute inset-0 bg-white/30 animate-progress origin-left" />
                    )}
                  </button>
                ))}
              </div>
              <div className="hidden lg:flex items-center gap-4 text-[var(--text-4)] font-black text-[10px] tracking-[0.3em] uppercase">
                <span>0{currentSlide + 1}</span>
                <div className="w-16 h-[2px] bg-[var(--border)]" />
                <span>0{heroSlidesDynamic.length}</span>
              </div>
            </div>
          </div>
        </div>
        <PreviewModal 
          isOpen={isPreviewOpen} 
          onClose={() => setIsPreviewOpen(false)} 
          slide={previewSlide} 
        />
      </section>

      {/* ── Featured Products ── */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
              Featured <span className="text-[#F26522]">Collections</span>
            </h2>
            <p className="text-[var(--text-2)] text-lg font-medium">
              Handpicked premium essentials for your tech lifestyle.
            </p>
          </div>
          <Link href="/posters" className="flex items-center gap-2 font-black text-[#F26522] group">
            Shop All <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-[#F26522]" />
            <p className="text-[var(--text-3)] font-bold animate-pulse">Fetching Magic...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <Link 
                key={product.id} 
                href={`/product/${product.id}`}
                className="group relative flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/5] bg-[var(--bg-2)] rounded-[32px] overflow-hidden border border-[var(--border)] transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-[#F26522]/10 group-hover:-translate-y-2">
                  {product.image_key ? (
                    <Image 
                      src={`/api/image/${product.image_key}`} 
                      alt={product.name} 
                      fill 
                      unoptimized
                      className="object-contain p-8 transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center opacity-10">
                      <Image src="/favicon.svg" alt="Placeholder" width={80} height={80} />
                    </div>
                  )}
                  <div className="absolute top-6 left-6 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
                    <span className="text-[10px] font-black text-white uppercase tracking-widest leading-none">
                      {product.category_name}
                    </span>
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

        {!loading && products.length === 0 && (
          <div className="py-20 text-center border-2 border-dashed border-[var(--border)] rounded-[40px]">
            <p className="text-[var(--text-4)] font-bold text-lg">Your collection is empty.</p>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}

function PreviewModal({ isOpen, onClose, slide }: { isOpen: boolean; onClose: () => void; slide: HeroSlide | null }) {
  if (!isOpen || !slide) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl animate-in fade-in duration-500" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-6xl h-full max-h-[90vh] bg-[var(--bg-2)]/40 backdrop-blur-3xl rounded-[40px] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] animate-in zoom-in-95 slide-in-from-bottom-10 duration-700 flex flex-col">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 z-50 p-4 rounded-full bg-white/5 text-white hover:bg-white/20 transition-all border border-white/10 group"
        >
          <X className="w-7 h-7 group-hover:rotate-90 transition-transform duration-500" />
        </button>
        
        <div className="flex-1 w-full relative flex items-center justify-center p-8 md:p-20 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F26522]/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="relative w-full h-full animate-float">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              unoptimized
              className="object-contain drop-shadow-[0_60px_120px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>

        <div className="p-10 md:p-16 bg-white/5 backdrop-blur-3xl border-t border-white/10 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-3">
              <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter">{slide.title}</h3>
              <p className="text-lg text-white/60 font-medium max-w-xl">{slide.subtitle}</p>
            </div>
            <Link 
              href={slide.link} 
              className="group relative inline-flex items-center gap-4 bg-[#F26522] text-white px-10 py-5 rounded-[28px] font-black text-xl shadow-[0_20px_50px_var(--orange-glow)] transition-all hover:scale-105 active:scale-95"
            >
              Get This Product <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
