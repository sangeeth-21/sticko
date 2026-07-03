import fs from 'fs';
import path from 'path';

export interface Category {
  id: string;
  name: string;
  image_key: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  category_name?: string;
  name: string;
  description: string | null;
  price: number;
  mrp: number | null;
  image_key: string | null;
  brand: string | null;
  is_hero: number;
  hero_title: string | null;
  hero_subtitle: string | null;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface Upload {
  key: string;
  data: string; // Base64 encoded file data
  contentType: string;
}

const DB_FILE_PATH = path.join(process.cwd(), 'src/lib/mock_database_store.json');

// In-memory fallback if file system operations fail
let memoryDb: {
  categories: Category[];
  products: Product[];
  users: User[];
  uploads: Record<string, { data: string; contentType: string }>;
} = {
  categories: [
    {
      id: "cat-1",
      name: "Phone Cases",
      image_key: "phone-cases.png",
      created_at: new Date().toISOString()
    },
    {
      id: "cat-2",
      name: "Posters",
      image_key: "posters.png",
      created_at: new Date().toISOString()
    },
    {
      id: "cat-3",
      name: "Tempered Glass",
      image_key: "tempered-glass.png",
      created_at: new Date().toISOString()
    }
  ],
  products: [
    {
      id: "prod-1",
      category_id: "cat-1",
      name: "Geometric Pattern Phone Case",
      description: "Sleek geometric lines with military-grade drop protection. Designed to keep your phone looking sharp and safe.",
      price: 699,
      mrp: 1299,
      image_key: "geometric-case.png",
      brand: "Apple",
      is_hero: 1,
      hero_title: "Style Meets Ultimate Protection",
      hero_subtitle: "Military-grade drop-tested geometric cases for iPhone.",
      created_at: new Date(Date.now() - 100000).toISOString()
    },
    {
      id: "prod-2",
      category_id: "cat-1",
      name: "Sunset Orange Phone Case",
      description: "Vibrant liquid silicone case with a soft microfiber lining. Sleek profile with excellent grip.",
      price: 599,
      mrp: 999,
      image_key: "orange-case.png",
      brand: "Samsung",
      is_hero: 0,
      hero_title: "",
      hero_subtitle: "",
      created_at: new Date(Date.now() - 200000).toISOString()
    },
    {
      id: "prod-3",
      category_id: "cat-2",
      name: "Nebula Abstract Art Poster",
      description: "Deep space nebula abstract design printed on 220 GSM archival-grade matte paper. Perfect for modern home aesthetics.",
      price: 399,
      mrp: 799,
      image_key: "poster.png",
      brand: null,
      is_hero: 1,
      hero_title: "Nebula Space Abstract Art",
      hero_subtitle: "Vibrant high-fidelity cosmic wall art for your room.",
      created_at: new Date(Date.now() - 300000).toISOString()
    },
    {
      id: "prod-4",
      category_id: "cat-3",
      name: "9H Ultra-Clear Tempered Glass",
      description: "Premium double-tempered glass protector. 9H hardness, oil-resistant coating, and bubble-free installation.",
      price: 299,
      mrp: 599,
      image_key: "tempered-glass.png",
      brand: "Apple",
      is_hero: 1,
      hero_title: "9H Glass Shield",
      hero_subtitle: "Flawless touch sensitivity and ultimate screen safety.",
      created_at: new Date(Date.now() - 400000).toISOString()
    }
  ],
  users: [],
  uploads: {}
};

function loadDb() {
  try {
    if (fs.existsSync(DB_FILE_PATH)) {
      const data = fs.readFileSync(DB_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(data);
      memoryDb = {
        categories: parsed.categories || memoryDb.categories,
        products: parsed.products || memoryDb.products,
        users: parsed.users || memoryDb.users,
        uploads: parsed.uploads || memoryDb.uploads
      };
    } else {
      saveDb();
    }
  } catch (err) {
    console.error("Failed to load mock database from file, using memory only:", err);
  }
}

function saveDb() {
  try {
    const dir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(memoryDb, null, 2), 'utf-8');
  } catch (err) {
    console.error("Failed to save mock database to file:", err);
  }
}

// Initial load
loadDb();

export const mockDb = {
  // Categories
  getCategories: () => {
    loadDb();
    return memoryDb.categories;
  },
  getCategoryById: (id: string) => {
    loadDb();
    return memoryDb.categories.find(c => c.id === id) || null;
  },
  addCategory: (name: string, image_key: string | null) => {
    loadDb();
    const newCategory: Category = {
      id: 'cat-' + crypto.randomUUID(),
      name,
      image_key,
      created_at: new Date().toISOString()
    };
    memoryDb.categories.push(newCategory);
    saveDb();
    return newCategory;
  },
  updateCategory: (id: string, name: string, image_key: string | null) => {
    loadDb();
    const index = memoryDb.categories.findIndex(c => c.id === id);
    if (index !== -1) {
      memoryDb.categories[index] = {
        ...memoryDb.categories[index],
        name,
        image_key
      };
      saveDb();
      return true;
    }
    return false;
  },
  deleteCategory: (id: string) => {
    loadDb();
    const index = memoryDb.categories.findIndex(c => c.id === id);
    if (index !== -1) {
      memoryDb.categories.splice(index, 1);
      saveDb();
      return true;
    }
    return false;
  },

  // Products
  getProducts: () => {
    loadDb();
    return memoryDb.products.map(p => {
      const cat = memoryDb.categories.find(c => c.id === p.category_id);
      return { ...p, category_name: cat ? cat.name : 'Unknown' };
    });
  },
  getProductById: (id: string) => {
    loadDb();
    const p = memoryDb.products.find(p => p.id === id);
    if (!p) return null;
    const cat = memoryDb.categories.find(c => c.id === p.category_id);
    return { ...p, category_name: cat ? cat.name : 'Unknown' };
  },
  addProduct: (productData: Omit<Product, 'id' | 'created_at'>) => {
    loadDb();
    const newProduct: Product = {
      ...productData,
      id: 'prod-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    memoryDb.products.push(newProduct);
    saveDb();
    return newProduct;
  },
  updateProduct: (id: string, productData: Omit<Product, 'id' | 'created_at'>) => {
    loadDb();
    const index = memoryDb.products.findIndex(p => p.id === id);
    if (index !== -1) {
      memoryDb.products[index] = {
        ...memoryDb.products[index],
        ...productData
      };
      saveDb();
      return true;
    }
    return false;
  },
  deleteProduct: (id: string) => {
    loadDb();
    const index = memoryDb.products.findIndex(p => p.id === id);
    if (index !== -1) {
      memoryDb.products.splice(index, 1);
      saveDb();
      return true;
    }
    return false;
  },

  // Users
  addUser: (id: string, email: string) => {
    loadDb();
    const existing = memoryDb.users.find(u => u.id === id);
    if (!existing) {
      memoryDb.users.push({
        id,
        email,
        created_at: new Date().toISOString()
      });
      saveDb();
    }
  },

  // Uploads
  addUpload: (key: string, base64Data: string, contentType: string) => {
    loadDb();
    memoryDb.uploads[key] = {
      data: base64Data,
      contentType
    };
    saveDb();
  },
  getUpload: (key: string) => {
    loadDb();
    return memoryDb.uploads[key] || null;
  }
};
