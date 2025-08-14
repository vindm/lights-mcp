import { ArrowUpOnSquareIcon, CalendarIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import cookie from 'js-cookie';
import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button, Image, Loader, Modal } from '#/packages/ui';
import { CubeIcon } from '#/packages/ui/src/icons/CubeIcon';
import { ReportIcon } from '#/packages/ui/src/icons/ReportIcon';
import { SignalIcon } from '#/packages/ui/src/icons/SignalIcon';
import { NavButton } from '#/src/components/NavButton';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { TRIAL_DAYS } from '../constants/subscription-info';
import { useSubscription } from '../hooks/useSubscription';
import { PAYWALL_TYPE, SubscriberStatus } from '../types/Checkout';

const UPGRADE_PROMO_SHOWN_COOKIE = 'upgradePromoInitialAfterAdAccountsShown';
const COOKIE_OPTIONS = { path: '/', expires: 365, sameSite: 'lax' as const };

export const UpgradePromoModal = () => {
  const isEnabled = useFlag(`superads.modal.${PAYWALL_TYPE.INITIAL_AFTER_AD_ACCOUNT_SYNC}`);
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const [show, setShow] = useState<boolean | undefined>(undefined);
  const workspace = useWorkspace()[0];
  const adsAccounts = workspace?.adsAccount;
  const hasAdsAccounts =
    adsAccounts && adsAccounts?.length > 0 && adsAccounts?.every((acc) => Boolean(acc.lastSync));

  useEffect(() => {
    const eligible =
      isEnabled &&
      subscription?.status === SubscriberStatus.FREE &&
      hasAdsAccounts &&
      show === undefined;

    if (!eligible || !workspace?.id) return;

    const cookieKey = `${UPGRADE_PROMO_SHOWN_COOKIE}-${workspace.id}`;
    const hasSeen = cookie.get(cookieKey) === '1';

    if (hasSeen) {
      setShow(false);
      return;
    }

    setShow(true);
    cookie.set(cookieKey, '1', COOKIE_OPTIONS);
  }, [subscription?.status, show, hasAdsAccounts, workspace?.id, isEnabled]);

  return (
    <Modal
      size='full'
      show={show}
      onClose={() => setShow(false)}
      noPadding
      wFull
      hFull
      dialogClassName='sm:m-0 sm:max-w-full rounded-none m-0 bg-secondary-100'
    >
      <div className='w-full lg:px-[130px] flex flex-col md:flex-row rounded-sm overflow-hidden justify-center m-auto items-start md:items-center'>
        <div className='max-h-[200px] md:max-h-[600px] w-full max-w-[560px] md:p-10 p-6 aspect-[567/404]'>
          <Image
            fill
            Loader={Loader}
            className='w-full h-full [&_>img]:object-contain [&_>img]:object-left md:[&_>img]:object-center'
            src={'/initial-promo-after-ad-accounts.png'}
            alt={
              'Woman with floating UI elements showing ad campaign performance across LinkedIn, Meta, and TikTok'
            }
            unoptimized
          />
        </div>

        <div className='md:p-10 p-6 w-full max-w-[596px] [&_>div>div>span>b]:!font-medium'>
          <h1 className='text-2xl font-medium text-gray-900'>Want better results? Try Pro.</h1>
          <p className='mt-8 max-md:hidden font-medium'>
            {`Unlock all Superads features. Try it for free for ${TRIAL_DAYS} days.`}
          </p>

          <div className='flex flex-col gap-4 mt-6 mb-10'>
            <div className='flex gap-3'>
              <ReportIcon className='min-w-6 min-h-6 w-6 h-6' />
              <span>
                Create <b>unlimited reports and boards</b>
              </span>
            </div>

            <div className='flex gap-3'>
              <CubeIcon className='min-w-6 min-h-6 w-6 h-6' />
              <span>
                Get access to <b>AI Creative breakdowns</b> (like hook, creative style, emotion and
                more), <b>date comparison</b> and much more
              </span>
            </div>

            <div className='flex gap-3'>
              <CalendarIcon className='min-w-6 min-h-6 w-6 h-6' />
              <span>View data beyond 30 days and create date comparisons</span>
            </div>

            <div className='flex gap-3'>
              <SignalIcon className='min-w-6 min-h-6 w-6 h-6' />
              <span>
                Gain a complete view of your marketing performance with{' '}
                <b>multi-channel and multi-account analysis</b>, all in one place
              </span>
            </div>

            <div className='flex gap-3'>
              <ArrowUpOnSquareIcon className='min-w-6 min-h-6 w-6 h-6' />
              <span>Export results as PDF, CSV or XLS</span>
            </div>
          </div>

          <NavButton
            size={'xl'}
            color={'primary'}
            wFull
            to={`/settings/upgrade?source=${PAYWALL_TYPE.INITIAL_AFTER_AD_ACCOUNT_SYNC}`}
            className={'justify-center mb-2'}
            onClick={() => {
              setShow(false);
              analytics.track(`upgrade.paywall.${PAYWALL_TYPE.INITIAL_AFTER_AD_ACCOUNT_SYNC}`);
            }}
          >
            {`Start ${TRIAL_DAYS}-day free trial`}
          </NavButton>

          <Button
            color={'primary'}
            weight={'ghost'}
            className={'justify-center mb-2'}
            size={'lg'}
            wFull
            onClick={() => {
              analytics.track(
                `upgrade.paywall.${PAYWALL_TYPE.INITIAL_AFTER_AD_ACCOUNT_SYNC}.not-now`
              );
              setShow(false);
            }}
          >
            Not now
          </Button>
        </div>
      </div>
    </Modal>
  );
};
