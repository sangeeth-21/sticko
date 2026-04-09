import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';

export async function GET() {
  try {
    let db;
    try {
      const { env } = await getCloudflareContext();
      db = env?.DB;
    } catch {
      db = (process.env as any).DB || globalThis.process?.env?.DB;
    }
    if (!db) return NextResponse.json({ error: 'DB not bound' }, { status: 500 });

    const { results } = await db.prepare(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      ORDER BY p.created_at DESC
    `).all();
    return NextResponse.json(results);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    let db;
    try {
      const { env } = await getCloudflareContext();
      db = env?.DB;
    } catch {
      db = (process.env as any).DB || globalThis.process?.env?.DB;
    }
    if (!db) return NextResponse.json({ error: 'DB not bound' }, { status: 500 });

    const data = await req.json() as { category_id: string; name: string; description?: string; price: number | string; mrp?: number | string; image_key?: string; brand?: string; is_hero?: boolean; hero_title?: string; hero_subtitle?: string };
    const { category_id, name, description, price, mrp, image_key, brand, is_hero, hero_title, hero_subtitle } = data;
    if (!name || !category_id || price === undefined) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const id = crypto.randomUUID();
    await db.prepare('INSERT INTO products (id, category_id, name, description, price, mrp, image_key, brand, is_hero, hero_title, hero_subtitle) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)')
      .bind(id, category_id, name, description || null, parseFloat(String(price)), mrp ? parseFloat(String(mrp)) : null, image_key || null, brand || null, is_hero ? 1 : 0, hero_title || null, hero_subtitle || null)
      .run();

    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    let db;
    try {
      const { env } = await getCloudflareContext();
      db = env?.DB;
    } catch {
      db = (process.env as any).DB || globalThis.process?.env?.DB;
    }
    if (!db) return NextResponse.json({ error: 'DB not bound' }, { status: 500 });

    const data = await req.json() as { id: string; category_id: string; name: string; description?: string; price: number | string; mrp?: number | string; image_key?: string; brand?: string; is_hero?: boolean; hero_title?: string; hero_subtitle?: string };
    const { id, category_id, name, description, price, mrp, image_key, brand, is_hero, hero_title, hero_subtitle } = data;
    if (!id || !name || !category_id || price === undefined) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    await db.prepare('UPDATE products SET category_id = ?1, name = ?2, description = ?3, price = ?4, mrp = ?5, image_key = ?6, brand = ?7, is_hero = ?8, hero_title = ?9, hero_subtitle = ?10 WHERE id = ?11')
      .bind(category_id, name, description || null, parseFloat(String(price)), mrp ? parseFloat(String(mrp)) : null, image_key || null, brand || null, is_hero ? 1 : 0, hero_title || null, hero_subtitle || null, id)
      .run();

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    let db;
    try {
      const { env } = await getCloudflareContext();
      db = env?.DB;
    } catch {
      db = (process.env as any).DB || globalThis.process?.env?.DB;
    }
    if (!db) return NextResponse.json({ error: 'DB not bound' }, { status: 500 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

    await db.prepare('DELETE FROM products WHERE id = ?1').bind(id).run();

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
