import { type NextRequest, NextResponse } from 'next/server';
import freeEmailDomain from 'free-email-domains';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  const json = await request.json();

  const { email } = json;
  return NextResponse.json({ ok: !freeEmailDomain.includes(email.split('@')[1]) });
}
