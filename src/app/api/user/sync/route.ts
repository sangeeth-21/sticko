import { NextResponse } from 'next/server';
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { uid, email } = body as { uid: string; email: string };

    if (!uid || !email) {
      return NextResponse.json({ error: 'Missing uid or email' }, { status: 400 });
    }

    let db;
    try {
      const { env } = await getCloudflareContext();
      db = env?.DB;
    } catch (e) {
      // Fallback for local development if context is unavailable
      db = (process.env as any).DB || globalThis.process?.env?.DB;
    }

    if (!db) {
       console.error("D1 database binding not found!");
       return NextResponse.json({ error: 'Database not bound' }, { status: 500 });
    }

    // Insert or ignore user
    await db.prepare('INSERT OR IGNORE INTO users (id, email) VALUES (?1, ?2)')
      .bind(uid, email)
      .run();

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Sync user error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
