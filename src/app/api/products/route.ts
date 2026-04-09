import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const hero = searchParams.get('hero');
    const id = searchParams.get('id');

    let db;
    try {
      const { env } = await getCloudflareContext();
      db = env?.DB;
    } catch {
      db = (process.env as any).DB || globalThis.process?.env?.DB;
    }
    
    if (!db) return NextResponse.json({ error: 'DB not bound' }, { status: 500 });

    if (id) {
      const product = await db.prepare(`
        SELECT p.*, c.name as category_name 
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.id 
        WHERE p.id = ?1
      `).bind(id).first();
      
      if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      return NextResponse.json(product);
    }

    let query = `
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE 1=1
    `;
    let params: string[] = [];

    if (category) {
      query += ` AND c.name = ?${params.length + 1} `;
      params.push(category);
    }

    if (brand) {
      query += ` AND p.brand = ?${params.length + 1} `;
      params.push(brand);
    }

    if (hero === 'true') {
      query += ` AND p.is_hero = 1 `;
    }

    query += ' ORDER BY p.created_at DESC ';

    const { results } = await db.prepare(query).bind(...params).all();
    return NextResponse.json(results);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
