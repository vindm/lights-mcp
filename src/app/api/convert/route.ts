import { NextRequest, NextResponse } from 'next/server';

const EXCHANGE_RATE_API_URL =
  'https://v6.exchangerate-api.com/v6/8a66e813973c61c9e17c360c/latest/USD';
const CACHE_DURATION = 86400;

export interface ExchangeRatesResponse {
  result: string;
  documentation: string;
  terms_of_use: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  time_next_update_unix: number;
  time_next_update_utc: string;
  base_code: string;
  conversion_rates: { [key: string]: number };
}

let exchangeRates: ExchangeRatesResponse['conversion_rates'] | null = null;
let lastFetched = 0;

async function getExchangeRates() {
  const now = Date.now();

  if (!exchangeRates || now - lastFetched > CACHE_DURATION * 1000) {
    try {
      const response = await fetch(EXCHANGE_RATE_API_URL, {
        next: { revalidate: CACHE_DURATION }
      });
      const data: ExchangeRatesResponse = await response.json();

      exchangeRates = data.conversion_rates;
      lastFetched = now;
    } catch (error) {
      console.error('Error fetching exchange rates:', error);
      throw new Error('Failed to fetch exchange rates');
    }
  }

  return exchangeRates;
}

export async function POST(request: NextRequest) {
  try {
    const { values } = await request.json();

    if (!Array.isArray(values)) {
      return NextResponse.json(
        { error: 'Invalid input: "values" must be an array' },
        { status: 400 }
      );
    }

    const exchangeRates = await getExchangeRates();

    if (!exchangeRates) {
      return NextResponse.json({ error: `Currencies unavailable` }, { status: 400 });
    }

    let conversions = {};

    for (const item of values) {
      const { amount, currency, id } = item;

      if (typeof amount !== 'number' || typeof currency !== 'string') {
        return NextResponse.json(
          { error: 'Each item must have a numeric "amount" and a string "currency"' },
          { status: 400 }
        );
      }

      const currencyCode = currency.toUpperCase() as string;
      const rate = exchangeRates[currencyCode];

      if (!rate) {
        return NextResponse.json(
          { error: `Unsupported currency: ${currencyCode}` },
          { status: 400 }
        );
      }

      const amountInUSD = amount / rate;
      conversions = { ...conversions, [id]: amountInUSD };
    }

    return NextResponse.json(conversions);
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
