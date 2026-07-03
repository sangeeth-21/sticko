import { NextResponse } from 'next/server';
import { mockDb } from '@/lib/mockDb';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('image') as File | null;
    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Data = buffer.toString('base64');
    
    const fileExtension = file.name.split('.').pop() || 'png';
    const key = `${crypto.randomUUID()}.${fileExtension}`;
    const contentType = file.type || 'image/png';

    mockDb.addUpload(key, base64Data, contentType);

    return NextResponse.json({ key });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || 'Failed to upload' }, { status: 500 });
  }
}
