export function sanitizeFilename(title: string): string {
  return title
    .replace(/[\\/\\?<>\\:\\*\\|"]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 100)
    .trim();
}
