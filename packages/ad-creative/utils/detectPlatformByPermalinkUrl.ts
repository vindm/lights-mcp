export const detectPlatformByPermalinkUrl = ({
  permalinkUrl,
  embedHtml
}: {
  permalinkUrl?: string;
  embedHtml?: string;
}) => {
  const isLinkedIn =
    permalinkUrl?.includes('linkedin.com/') || embedHtml?.includes('linkedin.com/');
  const isYouTube = permalinkUrl?.includes('youtube.com/') || embedHtml?.includes('youtube.com/');
  const isInstagram =
    permalinkUrl?.includes('instagram.com/') || embedHtml?.includes('instagram.com/');
  const isFacebook =
    permalinkUrl?.includes('facebook.com/') || embedHtml?.includes('facebook.com/');

  return {
    isLinkedIn,
    isYouTube,
    isInstagram,
    isFacebook
  };
};
