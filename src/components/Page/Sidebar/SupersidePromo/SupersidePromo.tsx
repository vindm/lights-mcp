'use client';

import { useVariant } from '@unleash/nextjs';
import Image from 'next/image';
import React, { useCallback, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button, Modal, ModalCloseButton, classNames } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { useWorkspace } from '#/src/api/session/hooks/useWorkspace';
import supersidePromoSpotifyPng from '#/src/assets/superside-promo-spotify.png';
import supersidePromoPng from '#/src/assets/superside-promo.png';
import {
  submitChiliPiperFormAndScheduleCall,
  useChiliPiper
} from '#/src/libs/chilipiper/useChilipiper';
import { SupersideLogo } from './SupersideLogo';
import { Spotify } from './Variants/Spotify';
import { Warhol } from './Variants/Warhol';

const variants = {
  spotify: { text: <Spotify />, image: supersidePromoSpotifyPng },
  warhol: { text: <Warhol />, image: supersidePromoPng }
};

export const SupersidePromo: React.FC = () => {
  const analytics = useAnalytics();
  const isSupersidePromo = useVariant('superads.superside.promo');
  const variantName = isSupersidePromo.name as keyof typeof variants;
  // const variantName = 'warhol';

  const [open, setOpen] = useState(false);
  const { data: userInfo } = useUserQuery();
  const [workspace] = useWorkspace();

  const lead = {
    firstname: userInfo?.user.firstName ?? '',
    lastname: userInfo?.user.lastName ?? '',
    email: userInfo?.user.email ?? '',
    company: workspace?.name ?? '',
    companySize: '51-200',
    chili_piper_latest_form__c: 'superads'
  };

  const trackSegmentWithUnleash = useCallback(
    (event: string, options?: object) => {
      analytics.track(`supersidePromo.${event}`, { variantName, ...options });
    },
    [analytics, variantName]
  );

  useChiliPiper();

  const closeModal = () => {
    trackSegmentWithUnleash('modal.close');
    setOpen(false);
  };

  if (!isSupersidePromo.enabled || !lead.firstname || !lead.email) {
    return null;
  }

  return (
    <>
      <Modal
        type={'announcement'}
        size={'4xl'}
        show={open}
        onClose={() => closeModal()}
        noPadding
        overflowHidden={false}
        dialogClassName={'overflow-y-visible'}
      >
        <div
          className={classNames(
            'flex md:flex-row flex-col relative rounded-lg bg-neutral-100',
            variantName === 'warhol' && 'bg-[#EAE4DF]'
          )}
        >
          <div className='absolute right-4 top-4'>
            <ModalCloseButton
              onPress={() => closeModal()}
              className={classNames(
                'bg-transparent',
                variantName === 'spotify' && 'max-md:text-white'
              )}
            />
          </div>

          <div
            className={classNames(
              'rounded-tl-lg rounded-tr-lg md:rounded-tl-lg md:rounded-bl-lg',
              variantName === 'spotify' && 'bg-[#004C3F]'
            )}
          >
            <div
              className={classNames(
                'w-1/2 md:min-w-[420px] min-h-[200px] relative',
                variantName === 'spotify' && 'mx-auto'
              )}
            >
              <Image
                {...variants[variantName].image}
                alt={'Superside Promo'}
                className={classNames(
                  'object-contain object-top md:rounded-tl-lg md:rounded-bl-lg',
                  variantName === 'warhol' && 'md:-mt-4 md:-ml-4'
                )}
                placeholder='blur'
              />
            </div>
          </div>

          <div className='w-full min-h-full flex flex-col justify-center my-0 md:px-10 md:pt-8 md:pb-10 p-6'>
            {variantName ? variants[variantName].text : null}

            <div className='mt-8 gap-4 flex flex-row items-center '>
              <Button
                color={'secondary'}
                size={'xl'}
                onClick={() => {
                  submitChiliPiperFormAndScheduleCall({
                    lead,
                    trackSegmentWithUnleash
                  });
                }}
                target={'_blank'}
                className='px-[72px]'
              >
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      <div className='flex flex-col text-[11px] gap-3 relative'>
        <div className={'rounded-full w-6 h-6 bg-black p-1'}>
          <SupersideLogo className={'w-4 h-4 text-[#5cff85]'} />
        </div>
        <div className='flex flex-col gap-1'>
          <span className='font-medium'>Need creative support?</span>
          <span>
            Superside’s AI-driven creative services outperform traditional agencies - better,
            faster, and more affordable.
          </span>
        </div>
        <Button
          onClick={() => {
            trackSegmentWithUnleash('modal.open');
            setOpen(true);
          }}
          size={'xs'}
          color={'neutral'}
          flex
          clickArea
          className='w-fit text-[11px]'
        >
          Request access
        </Button>
      </div>
    </>
  );
};
