import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';

export async function GET(req: Request, { params }: { params: Promise<{ key: string }> }) {
  try {
    const { key } = await params;
    let kv;
    try {
      const { env } = await getCloudflareContext();
      kv = env?.UPLOADS;
    } catch {
      kv = (process.env as any).UPLOADS || globalThis.process?.env?.UPLOADS;
    }

    if (!kv) {
       return new Response('KV Namespace not bound', { status: 500 });
    }

    const value = await kv.get(key, 'arrayBuffer');
    
    if (!value) {
      return new Response('Image not found', { status: 404 });
    }

    const contentType = key.endsWith('.png') ? 'image/png' : 
                        key.endsWith('.webp') ? 'image/webp' : 'image/jpeg';

    return new Response(value, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    });
  } catch (error) {
    return new Response('Failed to read image', { status: 500 });
  }
}
