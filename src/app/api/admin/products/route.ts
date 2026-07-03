import { NextResponse } from 'next/server';
import { mockDb } from '@/lib/mockDb';

export async function GET() {
  try {
    const products = mockDb.getProducts();
    // Sort by created_at descending
    products.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json() as { category_id: string; name: string; description?: string; price: number | string; mrp?: number | string; image_key?: string; brand?: string; is_hero?: boolean; hero_title?: string; hero_subtitle?: string };
    const { category_id, name, description, price, mrp, image_key, brand, is_hero, hero_title, hero_subtitle } = data;
    if (!name || !category_id || price === undefined) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const newProd = mockDb.addProduct({
      category_id,
      name,
      description: description || null,
      price: parseFloat(String(price)),
      mrp: mrp ? parseFloat(String(mrp)) : null,
      image_key: image_key || null,
      brand: brand || null,
      is_hero: is_hero ? 1 : 0,
      hero_title: hero_title || null,
      hero_subtitle: hero_subtitle || null
    });

    return NextResponse.json({ success: true, id: newProd.id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const data = await req.json() as { id: string; category_id: string; name: string; description?: string; price: number | string; mrp?: number | string; image_key?: string; brand?: string; is_hero?: boolean; hero_title?: string; hero_subtitle?: string };
    const { id, category_id, name, description, price, mrp, image_key, brand, is_hero, hero_title, hero_subtitle } = data;
    if (!id || !name || !category_id || price === undefined) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const success = mockDb.updateProduct(id, {
      category_id,
      name,
      description: description || null,
      price: parseFloat(String(price)),
      mrp: mrp ? parseFloat(String(mrp)) : null,
      image_key: image_key || null,
      brand: brand || null,
      is_hero: is_hero ? 1 : 0,
      hero_title: hero_title || null,
      hero_subtitle: hero_subtitle || null
    });

    if (!success) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

    const success = mockDb.deleteProduct(id);
    if (!success) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
