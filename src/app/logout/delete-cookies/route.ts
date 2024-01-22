import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic'; // no caching

async function handler(request: Request): Promise<Response> {
  const cookieStore = cookies();
  cookieStore.getAll().forEach((cookie) => {
    cookieStore.delete(cookie.name);
  });
  return NextResponse.json({ ok: true });
}

export const POST = handler;
