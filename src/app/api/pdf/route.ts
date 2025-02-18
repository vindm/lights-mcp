export const maxDuration = 300;
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import chromium from '@sparticuz/chromium';
import { NextRequest, NextResponse } from 'next/server';
import { sanitizeFilename } from '#/src/utils/sanitizeFilename';

const IS_DEV = process.env.NODE_ENV === 'development';

// async function getBrowser() {
//   const playwright = await import('playwright');

//   console.log('Checking Chromium path...');
//   const path = await chromium.executablePath(
//     `https://github.com/Sparticuz/chromium/releases/download/v132.0.0/chromium-v132.0.0-pack.tar`
//   );
//   console.log(`Chromium path: ${path}`);

//   return await playwright.chromium.launch({
//     executablePath: IS_DEV ? undefined : path,
//     args: [
//       ...chromium.args,
//       '--hide-scrollbars',
//       '--disable-web-security',
//       '--disable-gpu',
//       '--disable-backgrounding-occluded-windows',
//       '--no-sandbox',
//       '--disable-setuid-sandbox',
//       '--enable-logging',
//       '--v=1'
//     ],
//     headless: true
//   });
// }

async function getBrowser() {
  const playwright = await import('playwright');
  // const executablePath = await chromium.executablePath();

  const executablePath = IS_DEV
    ? undefined
    : await chromium.executablePath(
        'https://github.com/Sparticuz/chromium/releases/download/v132.0.0/chromium-v132.0.0-pack.tar'
      );

  console.log(`Chromium path: ${executablePath}`);

  return await playwright.chromium.launch({
    executablePath,
    args: chromium.args,
    headless: true
  });
}

export async function GET(request: NextRequest) {
  let browser;
  try {
    console.log('Opening browser...');
    browser = await getBrowser();
    console.log('Browser opened.');
    const context = await browser.newContext();
    const page = await context.newPage();

    const { searchParams } = new URL(request.url);
    const publicKey = searchParams.get('publicKey');

    await page.goto(
      IS_DEV
        ? `http://localhost:3001/${publicKey}?export=1`
        : `https://${process.env.NEXT_PUBLIC_DOMAIN}/${publicKey}?export=1`,
      {
        waitUntil: 'networkidle',
        timeout: 200000
      }
    );

    await page.waitForLoadState('networkidle');

    const foundAdBreakdownTable = await page.waitForFunction(
      () => {
        return document.querySelector('[data-testid="ad-breakdown-table"]')?.innerText.length > 0;
      },
      { timeout: 15000 }
    );

    if (!foundAdBreakdownTable) {
      console.warn("Element [data-testid='ad-breakdown-table'] not found, skipping PDF export.");
    }

    await page.evaluate(async () => {
      await new Promise((resolve) => {
        const interval = setInterval(() => {
          if (document.readyState === 'complete') {
            clearInterval(interval);
            resolve(true);
          }
        }, 100);
      });

      await new Promise<void>((resolve) => {
        const interval = setInterval(() => {
          if (performance.getEntriesByType('resource').every((res) => res.responseEnd > 0)) {
            clearInterval(interval);
            resolve();
          }
        }, 500);
      });

      await new Promise<void>((resolve) => {
        const checkImages = () => {
          const images = Array.from(document.images);
          if (images.every((img) => img.complete && img.naturalHeight !== 0)) {
            resolve();
          } else {
            requestIdleCallback(checkImages);
          }
        };
        checkImages();
      });

      document.documentElement.style.backgroundColor = getComputedStyle(
        document.body
      ).backgroundColor;
      document.querySelector('[data-testid="ad-breakdown-table-bar"]')?.remove();
      document.querySelector('[data-testid="ad-breakdown-table-shadow"]')?.remove();
      document.querySelectorAll('[data-testid="chart-axis-blur"]')?.forEach((el) => el.remove());
    });

    const pageTitle = await page.title();
    const sanitizedTitle = sanitizeFilename(pageTitle) || 'report';
    await new Promise((resolve) => setTimeout(resolve, 5000));
    const pdfBuffer = await page.pdf({
      format: 'A4',
      landscape: true,
      printBackground: true,
      preferCSSPageSize: true,
      scale: 0.9,
      margin: {
        top: '2mm',
        bottom: '2mm'
      }
    });

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${sanitizedTitle}.pdf"`
      }
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return new NextResponse('Error generating PDF', { status: 500 });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
