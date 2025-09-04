export const parseAdId = (adId: any) => {
  if (adId === null || adId === undefined) {
    return undefined;
  }

  if (typeof adId === 'number') {
    return adId;
  }

  if (typeof adId === 'string') {
    try {
      const parsed = JSON.parse(adId);
      return Array.isArray(parsed) ? parsed[0] : parsed;
    } catch {
      return adId;
    }
  }

  return adId;
};
