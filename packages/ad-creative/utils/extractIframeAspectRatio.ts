export interface IframeDimensions {
  width: number;
  height: number;
  aspectRatio: number;
}

export function extractIframeAspectRatio(embedHtml: string): IframeDimensions | null {
  if (!embedHtml || typeof embedHtml !== 'string') {
    return null;
  }

  const widthMatch = embedHtml.match(/width\s*=\s*["']?(\d+)["']?/i);
  const heightMatch = embedHtml.match(/height\s*=\s*["']?(\d+)["']?/i);

  if (!widthMatch || !heightMatch) {
    return null;
  }

  const width = parseInt(widthMatch[1], 10);
  const height = parseInt(heightMatch[1], 10);

  if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
    return null;
  }

  const aspectRatio = width / height;

  return {
    width,
    height,
    aspectRatio
  };
}
