export const isValidRelativePath = (path: string | null): boolean => {
  if (!path) {
    return true;
  }

  if (path === 'popup') {
    return true;
  }

  try {
    const url = new URL(path, window.location.origin);
    return url.origin === window.location.origin;
  } catch {
    return path.startsWith('/') && !path.startsWith('//');
  }
};
