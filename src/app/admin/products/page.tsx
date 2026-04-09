"use client";

import { useState, useEffect } from "react";
import { Plus, Image as ImageIcon, Loader2, Package, Tag, Edit, Trash2 } from "lucide-react";

interface Category {
  id: string;
  name: string;
  image_key: string | null;
}

interface Product {
  id: string;
  category_id: string;
  category_name: string;
  name: string;
  description: string;
  price: number;
  mrp: number | null;
  image_key: string | null;
  brand: string | null;
  is_hero: boolean;
  hero_title: string | null;
  hero_subtitle: string | null;
}

export default function AdminProductsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState("All");

  const [isCategoryModalOpen, setCategoryModalOpen] = useState(false);
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [categoryName, setCategoryName] = useState("");
  const [categoryFile, setCategoryFile] = useState<File | null>(null);

  const [productName, setProductName] = useState("");
  const [productCategoryId, setProductCategoryId] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productMrp, setProductMrp] = useState("");
  const [productBrand, setProductBrand] = useState("");
  const [productIsHero, setProductIsHero] = useState(false);
  const [productHeroTitle, setProductHeroTitle] = useState("");
  const [productHeroSubtitle, setProductHeroSubtitle] = useState("");
  const [productFile, setProductFile] = useState<File | null>(null);

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const fetchData = async () => {
    try {
      const [catRes, prodRes] = await Promise.all([
        fetch("/api/admin/categories"),
        fetch("/api/admin/products")
      ]);
      if (catRes.ok) setCategories(await catRes.json());
      if (prodRes.ok) setProducts(await prodRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFileUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (!res.ok) throw new Error("Upload failed");
    const data = (await res.json()) as { key: string };
    return data.key;
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      let image_key = null;
      if (categoryFile) {
        image_key = await handleFileUpload(categoryFile);
      }
      await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: categoryName, image_key })
      });
      setCategoryModalOpen(false);
      setCategoryName("");
      setCategoryFile(null);
      fetchData();
    } catch (error) {
      console.error("Failed to create category", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      let image_key = null;
      if (productFile) {
        image_key = await handleFileUpload(productFile);
      }
      await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: productName,
          category_id: productCategoryId,
          description: productDescription,
          price: productPrice,
          mrp: productMrp,
          image_key,
          brand: productBrand,
          is_hero: productIsHero,
          hero_title: productHeroTitle,
          hero_subtitle: productHeroSubtitle
        })
      });
      setProductModalOpen(false);
      setProductName("");
      setProductDescription("");
      setProductPrice("");
      setProductMrp("");
      setProductBrand("");
      setProductIsHero(false);
      setProductHeroTitle("");
      setProductHeroSubtitle("");
      setProductCategoryId("");
      setProductFile(null);
      fetchData();
    } catch (error) {
      console.error("Failed to create product", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleUpdateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    setIsUploading(true);
    try {
      let image_key = editingCategory.image_key;
      if (categoryFile) {
        image_key = await handleFileUpload(categoryFile);
      }
      await fetch("/api/admin/categories", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingCategory.id, name: categoryName, image_key })
      });
      setCategoryModalOpen(false);
      setEditingCategory(null);
      setCategoryName("");
      setCategoryFile(null);
      fetchData();
    } catch (error) {
      console.error("Failed to update category", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setIsUploading(true);
    try {
      let image_key = editingProduct.image_key;
      if (productFile) {
        image_key = await handleFileUpload(productFile);
      }
      await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingProduct.id,
          name: productName,
          category_id: productCategoryId,
          description: productDescription,
          price: productPrice,
          mrp: productMrp,
          image_key,
          brand: productBrand,
          is_hero: productIsHero,
          hero_title: productHeroTitle,
          hero_subtitle: productHeroSubtitle
        })
      });
      setProductModalOpen(false);
      setEditingProduct(null);
      setProductName("");
      setProductDescription("");
      setProductPrice("");
      setProductMrp("");
      setProductBrand("");
      setProductIsHero(false);
      setProductHeroTitle("");
      setProductHeroSubtitle("");
      setProductCategoryId("");
      setProductFile(null);
      fetchData();
    } catch (error) {
      console.error("Failed to update product", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category? This will fail if products exist.")) return;
    try {
      const res = await fetch(`/api/admin/categories?id=${id}`, { method: "DELETE" });
      const data = await res.json() as { error?: string };
      if (!res.ok) alert(data.error);
      fetchData();
    } catch (error) {
      console.error("Failed to delete category", error);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
      fetchData();
    } catch (error) {
      console.error("Failed to delete product", error);
    }
  };

  const openEditCategory = (cat: Category) => {
    setEditingCategory(cat);
    setCategoryName(cat.name);
    setCategoryModalOpen(true);
  };

  const openEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductName(prod.name);
    setProductCategoryId(prod.category_id);
    setProductDescription(prod.description || "");
    setProductPrice(prod.price.toString());
    setProductMrp(prod.mrp ? prod.mrp.toString() : "");
    setProductBrand(prod.brand || "");
    setProductIsHero(Boolean(prod.is_hero));
    setProductHeroTitle(prod.hero_title || "");
    setProductHeroSubtitle(prod.hero_subtitle || "");
    setProductModalOpen(true);
  };

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };

  if (loading) return (
    <div className="flex h-64 items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-[#F26522]" />
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Categories Section */}
      <section className="bg-[var(--card-bg)] border border-[var(--border)] rounded-[24px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className="p-2.5 bg-[#F26522]/10 rounded-xl">
               <Tag className="w-5 h-5 text-[#F26522]" />
             </div>
             <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">Categories</h2>
          </div>
          <button 
            onClick={() => {
              setEditingCategory(null);
              setCategoryName("");
              setCategoryFile(null);
              setCategoryModalOpen(true);
            }}
            className="flex items-center gap-2 bg-[var(--pill-bg)] hover:bg-[var(--pill-active-bg)] border border-[var(--border)] px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" /> New Category
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map(cat => {
            const isPosters = cat.name === "Posters";
            const isCases = cat.name === "Phone Cases";
            const isGlass = cat.name === "Tempered Glass";
            
            return (
              <div key={cat.id} className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] aspect-[4/3] flex flex-col items-center justify-center text-center p-4 hover:border-[#F26522]/30 transition-all duration-300 hover:shadow-lg">
                <div className={`absolute inset-0 opacity-5 bg-gradient-to-br ${
                  isPosters ? "from-purple-500 to-blue-500" :
                  isCases ? "from-orange-500 to-red-500" :
                  "from-emerald-500 to-cyan-500"
                }`} />
                
                {cat.image_key ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={`/api/image/${cat.image_key}`} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                ) : (
                  <div className="mb-2 relative">
                    {isPosters && <ImageIcon className="w-10 h-10 text-purple-500/60" />}
                    {isCases && <Package className="w-10 h-10 text-orange-500/60" />}
                    {isGlass && <Tag className="w-10 h-10 text-emerald-500/60" />}
                  </div>
                )}
                <div className="relative z-10">
                   <h3 className="font-bold text-sm bg-[var(--bg)]/90 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[var(--border)] shadow-sm">{cat.name}</h3>
                </div>

              {/* Edit/Delete Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-20 backdrop-blur-[2px]">
                <button 
                  onClick={() => openEditCategory(cat)}
                  className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-lg backdrop-blur-md transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDeleteCategory(cat.id)}
                  className="p-2 bg-red-500/40 hover:bg-red-500/60 text-white rounded-lg backdrop-blur-md transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )})}
          {categories.length === 0 && <p className="col-span-full text-sm text-[var(--text-4)] text-center py-6">No categories mapped yet.</p>}
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-[var(--card-bg)] border border-[var(--border)] rounded-[24px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className="p-2.5 bg-blue-500/10 rounded-xl">
               <Package className="w-5 h-5 text-blue-500" />
             </div>
             <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">Products Inventory</h2>
          </div>
          <button 
            onClick={() => {
              setEditingProduct(null);
              setProductName("");
              setProductDescription("");
              setProductPrice("");
              setProductCategoryId("");
              setProductFile(null);
              setProductModalOpen(true);
            }}
            className="flex items-center gap-2 bg-[#F26522] text-white shadow-[0_4px_14px_var(--orange-glow)] hover:shadow-[0_6px_20px_var(--orange-glow)] px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-8 p-1.5 bg-[var(--bg)] border border-[var(--border)] rounded-2xl w-fit">
          {["All", "Posters", "Phone Cases", "Tempered Glass"].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterCategory === cat 
                ? "bg-[#F26522] text-white shadow-md scale-105" 
                : "text-[var(--text-3)] hover:bg-[var(--pill-bg)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products
            .filter(p => filterCategory === "All" || p.category_name === filterCategory)
            .map(product => (
            <div key={product.id} className="group flex flex-col bg-[var(--bg)] border border-[var(--border)] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-[4/3] bg-[var(--bg-2)] relative border-b border-[var(--border)]">
                {product.image_key ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={`/api/image/${product.image_key}`} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="w-10 h-10 text-[var(--text-4)]" />
                  </div>
                )}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="bg-black/60 backdrop-blur-md text-white text-[9px] font-black px-2 py-1.5 rounded-lg shadow-sm tracking-widest uppercase w-fit">
                    {product.category_name}
                  </span>
                  {product.brand && (
                    <span className="bg-[#F26522]/90 backdrop-blur-md text-white text-[9px] font-black px-2 py-1.5 rounded-lg shadow-sm tracking-widest uppercase w-fit">
                      {product.brand}
                    </span>
                  )}
                  {product.is_hero === true && (
                    <span className="bg-emerald-500/90 backdrop-blur-md text-white text-[9px] font-black px-2 py-1.5 rounded-lg shadow-sm tracking-widest uppercase w-fit">
                      Hero
                    </span>
                  )}
                </div>

                {/* Edit/Delete Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-20 backdrop-blur-[2px]">
                  <button 
                    onClick={() => openEditProduct(product)}
                    className="p-2.5 bg-white/20 hover:bg-white/40 text-white rounded-xl backdrop-blur-md transition-colors border border-white/20"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleDeleteProduct(product.id)}
                    className="p-2.5 bg-red-500/40 hover:bg-red-500/60 text-white rounded-xl backdrop-blur-md transition-colors border border-white/20"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-black text-lg text-[var(--text)] leading-tight mb-1.5">{product.name}</h3>
                <p className="text-xs text-[var(--text-3)] line-clamp-2 mb-4 flex-1">{product.description}</p>
                <div className="flex items-center justify-between mt-auto">
                   <div className="flex items-center gap-2 mt-auto">
                      <div className="text-[#F26522] font-black text-lg">
                        {formatINR(product.price)}
                      </div>
                      {product.mrp && product.mrp > product.price && (
                        <div className="text-[var(--text-4)] text-xs line-through font-bold">
                          {formatINR(product.mrp)}
                        </div>
                      )}
                   </div>
                </div>
              </div>
            </div>
          ))}
          {products.length === 0 && <p className="col-span-full text-sm text-[var(--text-4)] text-center py-8">Your product inventory is empty.</p>}
        </div>
      </section>

      {/* Category Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => { setCategoryModalOpen(false); setEditingCategory(null); }} />
          <div className="relative w-full max-w-sm bg-[var(--card-bg)] rounded-[32px] shadow-2xl border border-[var(--border)] p-8 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <h2 className="text-2xl font-black mb-6">{editingCategory ? "Edit Category" : "New Category"}</h2>
            <form onSubmit={editingCategory ? handleUpdateCategory : handleCreateCategory} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Category Title</label>
                <select 
                  required 
                  value={categoryName} 
                  onChange={e => setCategoryName(e.target.value)} 
                  className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select category type</option>
                  <option value="Posters">Posters</option>
                  <option value="Phone Cases">Phone Cases</option>
                  <option value="Tempered Glass">Tempered Glass</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Cover Element (Optional)</label>
                <input type="file" accept="image/*" onChange={e => setCategoryFile(e.target.files?.[0] || null)} className="w-full text-sm file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-[var(--pill-bg)] file:text-[var(--text)] hover:file:bg-[var(--pill-active-bg)] transition-colors cursor-pointer" />
              </div>
              <button type="submit" disabled={isUploading || !categoryName.trim()} className="w-full bg-[#F26522] text-white font-bold py-3.5 rounded-xl mt-4 flex items-center justify-center disabled:opacity-50 shadow-[0_4px_14px_var(--orange-glow)] hover:shadow-[0_6px_20px_var(--orange-glow)] transition-all">
                {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : (editingCategory ? "Update Category" : "Deploy Category")}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => { setProductModalOpen(false); setEditingProduct(null); }} />
          <div className="relative w-full max-w-md bg-[var(--card-bg)] rounded-[32px] shadow-2xl border border-[var(--border)] p-8 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <h2 className="text-2xl font-black mb-6">{editingProduct ? "Edit Product Model" : "New Product Model"}</h2>
            <form onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <div className="col-span-2">
                   <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Model Name</label>
                   <input required value={productName} onChange={e => setProductName(e.target.value)} placeholder="e.g. Classic Overfit Hoodie" className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium" />
                 </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Sale Price (INR)</label>
                    <input required type="number" step="0.01" value={productPrice} onChange={e => setProductPrice(e.target.value)} placeholder="0.00" className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-bold text-[var(--text-2)] mb-1">MRP (Strike-out Price)</label>
                    <input type="number" step="0.01" value={productMrp} onChange={e => setProductMrp(e.target.value)} placeholder="0.00" className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Category Map</label>
                    <select required value={productCategoryId} onChange={e => setProductCategoryId(e.target.value)} className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium appearance-none cursor-pointer">
                       <option value="" disabled>Select category</option>
                       {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>
                  </div>
                 <div className="col-span-2">
                    <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Model Description (Optional)</label>
                    <textarea rows={3} value={productDescription} onChange={e => setProductDescription(e.target.value)} placeholder="Craft details and specifications..." className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium resize-none" />
                  </div>
                  
                  {/* Brand Field - Conditionally Hidden for Posters */}
                  {categories.find(c => c.id === productCategoryId)?.name !== "Posters" && (
                    <div className="col-span-2">
                      <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Brand Name (e.g. Apple, Samsung)</label>
                      <input 
                        value={productBrand} 
                        onChange={e => setProductBrand(e.target.value)} 
                        placeholder="Specify the brand/model line" 
                        className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium" 
                      />
                    </div>
                  )}

                  <div className="col-span-2">
                    <input type="file" accept="image/*" onChange={e => setProductFile(e.target.files?.[0] || null)} className="w-full text-sm file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-[var(--pill-bg)] file:text-[var(--text)] hover:file:bg-[var(--pill-active-bg)] transition-colors cursor-pointer" />
                  </div>

                  <div className="col-span-2 flex items-center gap-3 p-4 bg-[var(--pill-bg)] rounded-xl border border-[var(--border)]">
                    <input 
                      type="checkbox" 
                      id="isHero" 
                      checked={productIsHero} 
                      onChange={e => setProductIsHero(e.target.checked)}
                      className="w-5 h-5 accent-[#F26522] rounded-lg cursor-pointer"
                    />
                    <label htmlFor="isHero" className="text-sm font-bold text-[var(--text)] cursor-pointer">
                      Include in Home Hero Slider
                    </label>
                  </div>

                  {productIsHero && (
                    <div className="col-span-2 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div>
                        <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Hero Title (Premium Big Text)</label>
                        <input 
                          value={productHeroTitle} 
                          onChange={e => setProductHeroTitle(e.target.value)} 
                          placeholder="e.g. CRAFTED FOR DURABILITY" 
                          className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[var(--text-2)] mb-1">Hero Subtitle (Premium Subtext)</label>
                        <textarea 
                          rows={2}
                          value={productHeroSubtitle} 
                          onChange={e => setProductHeroSubtitle(e.target.value)} 
                          placeholder="Detailed premium description..." 
                          className="w-full bg-[var(--pill-bg)] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#F26522]/50 font-medium resize-none" 
                        />
                      </div>
                    </div>
                  )}
              </div>
              <button type="submit" disabled={isUploading || !productCategoryId || (!editingProduct && !productFile) || !productName.trim() || !productPrice} className="w-full bg-[#F26522] text-white font-bold py-3.5 rounded-xl mt-4 flex items-center justify-center disabled:opacity-50 shadow-[0_4px_14px_var(--orange-glow)] hover:shadow-[0_6px_20px_var(--orange-glow)] transition-all">
                {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : (editingProduct ? "Update Model" : "Publish Model")}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
