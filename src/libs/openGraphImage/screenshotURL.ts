import { config } from '#/src/config';

const API_URI = 'https://api.screenshotone.com';

export const SCR_WIDTH = '1152';
export const SCR_HEIGHT = '530';

export async function screenshotURL(url: string) {
  if (!config.siteshotToken) {
    return null;
  }

  const SCREENSHOT_URL = `${API_URI}/take?access_key=${config.siteshotToken}&url=${encodeURIComponent(url)}&full_page=false&viewport_width=${SCR_WIDTH}&viewport_height=${SCR_HEIGHT}&device_scale_factor=1&format=jpg&image_quality=80&block_ads=true&block_cookie_banners=true&block_banners_by_heuristics=false&block_trackers=true&delay=0&timeout=60&wait_until=networkidle2&wait_until=domcontentloaded&wait_until=load&wait_until=networkidle0`;

  return SCREENSHOT_URL;
}
