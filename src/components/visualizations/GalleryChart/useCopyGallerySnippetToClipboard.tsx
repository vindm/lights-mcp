import { toBlob } from 'html-to-image';
import { useRef } from 'react';

async function convertImageToBase64(relativeUrl: string): Promise<string> {
  const apiUrl = `/api/image-proxy?url=${encodeURIComponent(relativeUrl)}`;

  const response = await fetch(apiUrl);
  const blob = await response.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result?.toString() || '');
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export const useCopyGallerySnippetToClipboard = ({
  largeThumbnailUrl
}: {
  largeThumbnailUrl: string;
}) => {
  const gallerySnippetRef = useRef<HTMLDivElement>(null);

  const copyGallerySnippetToClipboard = () => {
    return new Promise<void>((resolve, reject) => {
      convertImageToBase64(largeThumbnailUrl)
        .then((base64: string) => {
          if (!gallerySnippetRef.current) {
            reject('Gallery snippet reference not found');
            return;
          }

          const imgElement = gallerySnippetRef.current.querySelector('img');
          const originalSrc = imgElement?.src;

          if (!originalSrc || !imgElement) {
            reject('Failed to find image element or its source');
            return;
          }

          if (!base64) {
            reject('Failed to get base64 image');
            return;
          }

          imgElement.src = base64;

          toBlob(gallerySnippetRef.current)
            .then((blob) => {
              if (!blob) {
                reject('Failed to create image blob');
                return;
              }

              const clipboardItem = new ClipboardItem({ 'image/png': blob });

              navigator.clipboard
                .write([clipboardItem])
                .then(() => {
                  resolve();
                })
                .catch((error) => {
                  reject(`Error copying to clipboard: ${error}`);
                });
            })
            .catch((error) => {
              reject(`Error creating image: ${error}`);
            })
            .finally(() => {
              if (imgElement) {
                imgElement.src = originalSrc;
              }
            });
        })
        .catch((error) => {
          reject(`Error converting image to base64: ${error}`);
        });
    });
  };

  return { gallerySnippetRef, copyGallerySnippetToClipboard };
};
