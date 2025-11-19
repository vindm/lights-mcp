import Link from 'next/link';
import React from 'react';
import { AdCreativesGallery } from '#/packages/ad-creative/components/AdCreativesGallery';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { PUBLIC_AD_SOURCE } from '#/packages/content-item/utils/utm';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { LogoImg } from '#/src/components/Page/Logo/LogoImg';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';

interface ContentProps {
  ad: any;
  assets: any[];
  workspaceId?: string;
  adId: string;
}

export const Content: React.FC<ContentProps> = (props) => {
  const { workspaceId, adId, assets, ad } = props;

  return (
    <PageMain className='p-4 lg:px-10 lg:pt-4 mx-auto max-w-7xl min-h-screen flex pb-12'>
      <Link
        href={workspaceId ? `/` : `https://superads.ai?utm_from=${PUBLIC_AD_SOURCE}`}
        target={workspaceId ? '_self' : '_blank'}
        className='w-full flex justify-center items-center mt-4 mb-8'
      >
        <LogoImg width={32} />
      </Link>

      <div className={'w-full border rounded overflow-hidden'}>
        <AdCreativesGallery
          idAttr={0}
          adId={adId}
          ads={[ad]}
          platform={Platform.META}
          adsAccountName={ad?.[Breakdown.AD_ACCOUNT_NAME]}
          hideFormatSelector
          assets={assets}
          className={
            'items-center [&>div:nth-child(2)>div]:sm:min-h-0 [&>div:nth-child(2)>div>div>div>div]:py-8'
          }
        />
      </div>
    </PageMain>
  );
};
