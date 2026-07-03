import { NextResponse } from 'next/server';
import { mockDb } from '@/lib/mockDb';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { uid, email } = body as { uid: string; email: string };

    if (!uid || !email) {
      return NextResponse.json({ error: 'Missing uid or email' }, { status: 400 });
    }

    mockDb.addUser(uid, email);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Sync user error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
