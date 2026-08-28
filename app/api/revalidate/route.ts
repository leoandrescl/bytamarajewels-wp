import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const authHeader = req.headers.get('authorization');

  if (!secret || authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const type = body?.type as string | undefined;

  if (type === 'product' || type === 'products') {
    (revalidateTag as (tag: string) => void)('products');
    revalidatePath('/collections', 'layout');
    revalidatePath('/', 'layout');
  } else if (type === 'collection' || type === 'categories') {
    (revalidateTag as (tag: string) => void)('categories');
    revalidatePath('/collections', 'layout');
  } else if (type === 'page' || type === 'pages') {
    (revalidateTag as (tag: string) => void)('pages');
  } else {
    (revalidateTag as (tag: string) => void)('products');
    (revalidateTag as (tag: string) => void)('categories');
    (revalidateTag as (tag: string) => void)('pages');
    revalidatePath('/', 'layout');
    revalidatePath('/collections', 'layout');
  }

  return NextResponse.json({ status: 'ok', revalidated: true });
}
