import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../../../');

export const screenshotsPath = {
  FolderForReportScreenshots: path.resolve(rootDir, 'playwright/screenshots'),
  ReportPage: path.resolve(rootDir, 'playwright/screenshots/etalon-report-screenshot.png'),
  PublishedReportPage: path.resolve(
    rootDir,
    'playwright/screenshots/etalon-published-report-screenshot.png'
  ),
  TestReportPage: path.resolve(rootDir, 'playwright/screenshots/test-report-screenshot.png'),
  TestPublishedReportPage: path.resolve(
    rootDir,
    'playwright/screenshots/test-published-report-screenshot.png'
  ),

  FolderForOGImageScreenshots: path.resolve(rootDir, 'playwright/comparison'),
  OGImageScreenshot: path.resolve(rootDir, 'playwright/comparison/screenshot.png'),
  OGImageDownloaded: path.resolve(rootDir, 'playwright/comparison/downloaded-image.png'),
  OGImageDownloadedAndResized: path.resolve(
    rootDir,
    'playwright/comparison/resized-downloaded-image.png'
  )
};
