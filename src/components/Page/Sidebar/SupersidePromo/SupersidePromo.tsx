'use client';

import { useFlag } from '@unleash/nextjs';
import Image from 'next/image';
import React, { useState } from 'react';
import { Button, Modal, ModalCloseButton } from '#/packages/ui';
import { useAnalytics } from '#/src/app/analytics';
import supersidePromoPng from '#/src/assets/superside-promo.png';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { submitChiliPiperFormAndScheduleCall, useChiliPiper } from '#/src/hooks/useChilipiper';
import { useUserQuery } from '#/src/queries/useUserQuery';
import { SupersideFullLogo } from './SupersideFullLogo';
import { SupersideLogo } from './SupersideLogo';

export const SupersidePromo: React.FC = () => {
  const analytics = useAnalytics();
  const isSupersidePromo = useFlag('superads.superside.promo');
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

  useChiliPiper();

  const closeModal = () => {
    analytics.track('supersidePromo.modal.close');
    setOpen(false);
  };

  if (!isSupersidePromo || !lead.firstname || !lead.email) {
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
        <div className='flex sm:flex-row flex-col bg-[#EAE4DF] relative rounded-lg'>
          <div className='absolute right-4 top-4'>
            <ModalCloseButton onPress={() => closeModal()} className={'bg-transparent'} />
          </div>

          <div className='w-1/2 md:min-w-[420px] min-h-[200px] relative'>
            <Image
              {...supersidePromoPng}
              alt={'Superside Promo'}
              className='object-contain object-top sm:-mt-4 sm:-ml-4'
              placeholder='blur'
            />
          </div>

          <div className='w-full min-h-full flex flex-col my-0 sm:px-10 sm:pt-8 sm:pb-10 p-6'>
            <SupersideFullLogo className='w-32 mb-5' />
            <h1 className={'text-3xl mb-8 font-semibold'}>
              Supercharge your ads with creative that performs
            </h1>
            <p>
              Marketers at the world’s top companies trust Superside for AI-powered creative
              services—from strategy and concepting to video production, animation and ad design.
              <br />
              <br />
              Forget traditional agencies, get high-performance creative that drive results.
            </p>

            <div className='mt-8 gap-4 flex flex-row items-center '>
              <Button
                color={'secondary'}
                size={'xl'}
                onClick={() => {
                  submitChiliPiperFormAndScheduleCall({
                    lead,
                    analytics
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

      <div className='flex flex-col text-[11px] gap-3'>
        <div className={'rounded-full w-6 h-6 bg-black p-1'}>
          <SupersideLogo className={'w-4 h-4 text-[#5cff85]'} />
        </div>
        <div className='flex flex-col gap-1'>
          <span className='font-semibold'>Need creative support?</span>
          <span>
            Superside’s AI-driven creative services outperform traditional agencies - better,
            faster, and more affordable.
          </span>
        </div>
        <Button
          onClick={() => {
            analytics.track('supersidePromo.modal.open');
            setOpen(true);
          }}
          size={'xs'}
          color={'neutral'}
          flex
          className='w-fit text-[11px]'
        >
          Request access
        </Button>
      </div>
    </>
  );
};
