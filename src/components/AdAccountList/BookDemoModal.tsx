/* eslint-disable no-irregular-whitespace */

import cookie from 'js-cookie';
import React, { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button, Image, Loader, Modal } from '#/packages/ui';
import { ELEGIBLE_FOR_DEMO } from '#/packages/workspace/types/AdSpendRange';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { NavButton } from '../NavButton';

const BOOK_DEMO_SHOWN_COOKIE = 'bookDemoModalShown';
const COOKIE_OPTIONS = { path: '/', expires: 365, sameSite: 'lax' as const };

export const BookDemoModal: React.FC = () => {
  const analytics = useAnalytics();
  const [show, setShow] = useState<boolean | undefined>(undefined);
  const workspace = useWorkspace()[0];
  const adsAccounts = workspace?.adsAccount;
  const noAdAccounts = adsAccounts?.length === 0;
  const eligibleForDemo =
    workspace?.adSpendRange && ELEGIBLE_FOR_DEMO.includes(workspace?.adSpendRange);

  useEffect(() => {
    const eligible = noAdAccounts && show === undefined && eligibleForDemo;

    if (!eligible || !workspace?.id) return;

    const cookieKey = `${BOOK_DEMO_SHOWN_COOKIE}-${workspace?.id}`;
    const hasSeen = cookie.get(cookieKey) === '1';

    if (hasSeen) {
      setShow(false);
      return;
    }

    setShow(true);
    cookie.set(cookieKey, '1', COOKIE_OPTIONS);
  }, [eligibleForDemo, noAdAccounts, show, workspace?.id]);

  return (
    <Modal show={show} onClose={() => setShow(false)} size={'2xl'} noPadding withClose={false}>
      <div className='w-full min-w-full flex flex-col gap-2 md:gap-4 aspect-[12/7]'>
        <Image
          fill
          Loader={Loader}
          className='w-full h-full [&_>img]:object-contain [&_>img]:object-left md:[&_>img]:object-center'
          src={'/book-demo-modal.jpg'}
          alt={'Book demo'}
          unoptimized
        />
      </div>

      <div className='w-full flex flex-col gap-4 md:gap-9 p-4 md:p-9 text-center justify-center items-center'>
        <div className='flex flex-col gap-2 w-full'>
          <h2 className='text-lg md:text-2xl'>Get the most out of Superads: book a free demo</h2>
          <p className='text-sm md:text-base'>
            You’re eligible for a free 1:1 session with our team. We’ll guide you through the basics
            to get started quickly or help you customize the setup for your company’s needs.
            Sessions usually last 30–60 minutes.
          </p>
        </div>

        <div className='flex flex-col gap-2 w-full'>
          <NavButton
            size={'lg'}
            color={'primary'}
            href={'https://calendly.com/superads-team/new-meeting'}
            className={'text-center items-center justify-center'}
            target={'_blank'}
            onClick={() => {
              analytics.track('book-demo-modal.schedule-demo');
            }}
          >
            Schedule your demo
          </NavButton>

          <Button
            size={'lg'}
            color={'secondary'}
            weight={'ghost'}
            onClick={() => {
              analytics.track('book-demo-modal.dismiss');
              setShow(false);
            }}
          >
            Dismiss
          </Button>
        </div>
      </div>
    </Modal>
  );
};
