import { useEffect } from 'react';
import { AdCreativeUnknownAsset } from '#/packages/ad-creative/types/AdCreative';
import { AdBlockerUnknownCreative } from './AdBlockerUnknownCreative';
import { NavButton } from '../../../../src/components/NavButton';
import { useAdBlockerCheck } from '../../hooks/useAdBlockerCheck';
import { detectPlatformByPermalinkUrl } from '../../utils/detectPlatformByPermalinkUrl';
import { extractIframeAspectRatio } from '../../utils/extractIframeAspectRatio';

export const AdCreativeUnknown: React.FC<{
  asset: AdCreativeUnknownAsset;
  onLoad: () => void;
  width: number;
}> = ({ asset, onLoad }) => {
  const { iframeError, iframeRef, checkIframeContent } = useAdBlockerCheck();

  const { isLinkedIn, isYouTube, isInstagram, isFacebook } = detectPlatformByPermalinkUrl({
    permalinkUrl: asset?.permalinkUrl,
    embedHtml: asset?.embedHtml
  });

  const videoIdMatch = asset?.permalinkUrl?.match(/v=([^&]+)/);
  const videoId = videoIdMatch ? videoIdMatch[1] : null;

  const embedUrl =
    isYouTube && videoId
      ? `https://www.youtube.com/embed/${videoId}`
      : isLinkedIn
        ? asset?.permalinkUrl?.replace('linkedin.com/', 'linkedin.com/embed/')
        : asset?.permalinkUrl;

  useEffect(() => {
    if (!embedUrl || ((isInstagram || isFacebook) && (asset?.permalinkUrl || asset?.embedHtml))) {
      onLoad();
    }
  }, [isInstagram, isFacebook, asset?.permalinkUrl, asset?.embedHtml, onLoad, embedUrl]);

  if (isLinkedIn || isYouTube) {
    if (iframeError) {
      return (
        <AdBlockerUnknownCreative
          platform={isLinkedIn ? 'LinkedIn' : 'YouTube'}
          permalinkUrl={asset.permalinkUrl}
        />
      );
    }

    return (
      <iframe
        ref={iframeRef}
        title={`video-embed`}
        onLoad={() => {
          onLoad();
          checkIframeContent();
        }}
        src={embedUrl}
        allowFullScreen={true}
        height={'100%'}
        width={'100%'}
        className={isLinkedIn ? 'min-h-[500px]' : 'min-h-[315px]'}
      />
    );
  }

  if (isInstagram && asset?.permalinkUrl) {
    return <iframe src={asset?.permalinkUrl + 'embed'} className='w-full h-full min-h-[500px]' />;
  }

  const iframeDimensions = extractIframeAspectRatio(asset.embedHtml || '');

  if (isFacebook && asset?.embedHtml) {
    return (
      <div
        className='w-full [&>iframe]:w-full [&>iframe]:h-full'
        style={{
          aspectRatio: iframeDimensions?.aspectRatio
        }}
        dangerouslySetInnerHTML={{ __html: asset.embedHtml }}
        onLoad={() => {
          onLoad();
        }}
      />
    );
  }

  return (
    <div className='flex flex-col justify-center items-center gap-y-4 w-full h-full p-4 text-center'>
      <iframe
        src={embedUrl}
        onLoad={() => {
          onLoad();
        }}
        className='hidden'
        title={'onload-placeholder'}
      />
      <p className='text-sm text-gray-500'>
        We couldn't display this creative.
        <br />
        Please open it in a new tab.
      </p>
      <NavButton size='xl' weight='solid' color='primary' href={asset.permalinkUrl} target='_blank'>
        Open creative
      </NavButton>
    </div>
  );
};
