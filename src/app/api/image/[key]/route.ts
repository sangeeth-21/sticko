import { mockDb } from '@/lib/mockDb';
import fs from 'fs';
import path from 'path';

export async function GET(req: Request, { params }: { params: Promise<{ key: string }> }) {
  try {
    const { key } = await params;

    // 1. Check in mockDb uploaded images
    const upload = mockDb.getUpload(key);
    if (upload) {
      const buffer = Buffer.from(upload.data, 'base64');
      return new Response(buffer, {
        headers: {
          'Content-Type': upload.contentType,
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });
    }

    // 2. Check in public/products/
    const productPath = path.join(process.cwd(), 'public/products', key);
    if (fs.existsSync(productPath)) {
      const buffer = fs.readFileSync(productPath);
      const contentType = key.endsWith('.png') ? 'image/png' : 
                          key.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
      return new Response(buffer, {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });
    }

    // 3. Check in public/
    const publicPath = path.join(process.cwd(), 'public', key);
    if (fs.existsSync(publicPath)) {
      const buffer = fs.readFileSync(publicPath);
      const contentType = key.endsWith('.png') ? 'image/png' : 
                          key.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
      return new Response(buffer, {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });
    }

    return new Response('Image not found', { status: 404 });
  } catch (error) {
    console.error("Error reading image:", error);
    return new Response('Failed to read image', { status: 500 });
  }
}
