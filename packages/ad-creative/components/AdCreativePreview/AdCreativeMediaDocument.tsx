'use client';

import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import React, { useCallback, useMemo, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Button, Spinner, classNames } from '#/packages/ui';
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();
import type { AdCreativeDocumentAsset } from '#/packages/ad-creative/types/AdCreative';

// Configure PDF.js worker to avoid "No GlobalWorkerOptions.workerSrc specified" error
// Uses CDN with the version matching the bundled pdfjs version

export const AdCreativeMediaDocument: React.FC<{
  asset: AdCreativeDocumentAsset;
  width: number;
  onLoad: () => void;
}> = ({ asset, width, onLoad }) => {
  const [error, setError] = useState<string | null>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState<number>(1);

  const height = useMemo(() => (ratio ? Math.round(width * ratio) : undefined), [width, ratio]);

  const canPrev = pageNumber > 1;
  const canNext = !!numPages && pageNumber < numPages;

  const goPrev = useCallback(() => {
    if (canPrev) setPageNumber((p) => p - 1);
  }, [canPrev]);

  const goNext = useCallback(() => {
    if (canNext) setPageNumber((p) => p + 1);
  }, [canNext]);

  return (
    <div className='relative' style={{ width, height: height ?? Math.round(width * 1.3) }}>
      {/* Error state */}
      {error ? (
        <div className='flex items-center justify-center w-full h-full p-4 bg-red-50 text-red-700 border border-red-200 rounded'>
          <span className='text-sm'>Failed to load document: {error}</span>
        </div>
      ) : (
        <>
          {/* Left/Right pagination controls */}
          {numPages && numPages > 1 ? (
            <>
              <div className='absolute inset-y-0 left-0 flex items-center justify-center z-10'>
                <Button
                  size={'lg'}
                  color={'neutral'}
                  weight={'ghost'}
                  className={classNames(
                    '-translate-y-2.5 p-2 rounded-full bg-white shadow ring-1 ring-black/10 text-gray-700 hover:bg-white',
                    canPrev ? '' : 'invisible'
                  )}
                  noBorder
                  icon={ChevronLeftIcon}
                  onClick={goPrev}
                />
              </div>
              <div className='absolute inset-y-0 right-0 flex items-center justify-center z-10'>
                <Button
                  size={'lg'}
                  color={'neutral'}
                  weight={'ghost'}
                  className={classNames(
                    '-translate-y-2.5 p-2 rounded-full bg-white shadow ring-1 ring-black/10 text-gray-700 hover:bg-white',
                    canNext ? '' : 'invisible'
                  )}
                  noBorder
                  icon={ChevronRightIcon}
                  onClick={goNext}
                />
              </div>
            </>
          ) : null}

          <Document
            file={asset.source}
            onLoadError={(e) => setError((e as any)?.message || 'Failed to load PDF')}
            onLoadSuccess={(pdf) => {
              // total pages available
              setNumPages(pdf.numPages || 1);
            }}
            loading={
              <div className='flex items-center justify-center w-full h-full py-6 bg-gray-100'>
                <Spinner />
              </div>
            }
          >
            <Page
              key={pageNumber}
              pageNumber={pageNumber}
              width={width}
              onLoadSuccess={(page: any) => {
                try {
                  const vp = page.getViewport({ scale: 1 });
                  const nextRatio = vp?.height && vp?.width ? vp.height / vp.width : 1.3;
                  setRatio(nextRatio);
                } catch {
                  setRatio(1.3);
                }
                // fire onLoad when first page is rendered
                if (pageNumber === 1) onLoad();
              }}
              onRenderError={(e: any) => setError(e?.message || 'Failed to render PDF')}
              loading={
                <div className='flex items-center justify-center w-full h-full py-6 bg-gray-100'>
                  <Spinner />
                </div>
              }
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </Document>
        </>
      )}
    </div>
  );
};

export default AdCreativeMediaDocument;
