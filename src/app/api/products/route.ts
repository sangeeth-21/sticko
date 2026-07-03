import { NextResponse } from 'next/server';
import { mockDb } from '@/lib/mockDb';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const hero = searchParams.get('hero');
    const id = searchParams.get('id');

    if (id) {
      const product = mockDb.getProductById(id);
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      return NextResponse.json(product);
    }

    let products = mockDb.getProducts();

    if (category) {
      products = products.filter(p => p.category_name?.toLowerCase() === category.toLowerCase());
    }

    if (brand) {
      products = products.filter(p => p.brand?.toLowerCase() === brand.toLowerCase());
    }

    if (hero === 'true') {
      products = products.filter(p => p.is_hero === 1);
    }

    // Sort by created_at descending
    products.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
