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

    const { results } = await db.prepare('SELECT * FROM categories ORDER BY created_at DESC').all();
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

    const data = await req.json() as { name: string; image_key?: string };
    const { name, image_key } = data;
    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 });

    const id = crypto.randomUUID();
    await db.prepare('INSERT INTO categories (id, name, image_key) VALUES (?1, ?2, ?3)')
      .bind(id, name, image_key || null)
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

    const data = await req.json() as { id: string; name: string; image_key?: string };
    const { id, name, image_key } = data;
    if (!id || !name) return NextResponse.json({ error: 'ID and Name are required' }, { status: 400 });

    await db.prepare('UPDATE categories SET name = ?1, image_key = ?2 WHERE id = ?3')
      .bind(name, image_key || null, id)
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

    // Check if products exist for this category
    const { results } = await db.prepare('SELECT id FROM products WHERE category_id = ?1 LIMIT 1').bind(id).all();
    if (results.length > 0) {
      return NextResponse.json({ error: 'Cannot delete category with associated products' }, { status: 400 });
    }

    await db.prepare('DELETE FROM categories WHERE id = ?1').bind(id).run();

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
