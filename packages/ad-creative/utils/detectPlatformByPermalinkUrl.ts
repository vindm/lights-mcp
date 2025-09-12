export const detectPlatformByPermalinkUrl = (permalinkUrl?: string) => {
  const isLinkedIn = permalinkUrl?.includes('linkedin.com/');
  const isYouTube = permalinkUrl?.includes('youtube.com/');
  const isInstagram = permalinkUrl?.includes('instagram.com/');
  const isFacebook = permalinkUrl?.includes('facebook.com/');

  return {
    isLinkedIn,
    isYouTube,
    isInstagram,
    isFacebook
  };
};
