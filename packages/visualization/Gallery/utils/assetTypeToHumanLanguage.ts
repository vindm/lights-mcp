export const assetTypeToHumanLanguage = (value?: string) => {
  if (!value) {
    return undefined;
  }

  return value
    .split(/[_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
};
