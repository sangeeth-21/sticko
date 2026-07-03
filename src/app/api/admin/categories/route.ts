import { NextResponse } from 'next/server';
import { mockDb } from '@/lib/mockDb';

export async function GET() {
  try {
    const categories = mockDb.getCategories();
    // Sort by created_at descending
    categories.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return NextResponse.json(categories);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json() as { name: string; image_key?: string };
    const { name, image_key } = data;
    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 });

    const newCat = mockDb.addCategory(name, image_key || null);
    return NextResponse.json({ success: true, id: newCat.id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const data = await req.json() as { id: string; name: string; image_key?: string };
    const { id, name, image_key } = data;
    if (!id || !name) return NextResponse.json({ error: 'ID and Name are required' }, { status: 400 });

    const success = mockDb.updateCategory(id, name, image_key || null);
    if (!success) return NextResponse.json({ error: 'Category not found' }, { status: 404 });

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

    // Check if products exist for this category
    const products = mockDb.getProducts();
    const hasProducts = products.some(p => p.category_id === id);
    if (hasProducts) {
      return NextResponse.json({ error: 'Cannot delete category with associated products' }, { status: 400 });
    }

    const success = mockDb.deleteCategory(id);
    if (!success) return NextResponse.json({ error: 'Category not found' }, { status: 404 });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
