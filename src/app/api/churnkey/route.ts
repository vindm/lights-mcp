import crypto from 'crypto';
import { type NextRequest, NextResponse } from 'next/server';

const API_KEY = process.env.CHURNKEY_API_KEY;

export async function POST(req: NextRequest) {
  const { customerId } = await req.json();

  if (!customerId) {
    return NextResponse.json({ error: 'Missing customerId' }, { status: 400 });
  }

  if (!API_KEY) {
    return NextResponse.json({ error: 'Missing API key' }, { status: 400 });
  }

  const userHash = crypto.createHmac('sha256', API_KEY).update(customerId).digest('hex');

  return NextResponse.json({ userHash });
}
