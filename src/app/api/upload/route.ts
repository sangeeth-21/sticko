import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('image') as File | null;
    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    let kv;
    try {
      const { env } = await getCloudflareContext();
      kv = env?.UPLOADS;
    } catch {
      kv = (process.env as any).UPLOADS || globalThis.process?.env?.UPLOADS;
    }

    if (!kv) {
       return NextResponse.json({ error: 'KV Namespace not bound' }, { status: 500 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const fileExtension = file.name.split('.').pop() || 'png';
    const key = `${crypto.randomUUID()}.${fileExtension}`;
    
    await kv.put(key, arrayBuffer);

    return NextResponse.json({ key });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || 'Failed to upload' }, { status: 500 });
  }
}
