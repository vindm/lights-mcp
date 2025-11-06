import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import cookie from 'js-cookie';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import {
  BOOK_A_DEMO_LOWEST_ADSPENT,
  PRO_PLAN_FEATURES_FOR_MODAL,
  TRIAL_DAYS
} from '#/packages/subscription/constants/subscription-info';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { SubscriberStatus } from '#/packages/subscription/types/Checkout';
import { Image, Modal, ModalCloseButton, useMobileDetect } from '#/packages/ui';
import { ImageLoaderPlaceholder } from '#/packages/ui/src/components/Loader/ImageLoaderPlaceholder';
import { NavButton } from '#/src/components/NavButton';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { useContentItems } from '../hooks/useContentItems';

const COOKIE_NAME = 'free_limit_modal_seen';

export const UpcomingLimitUpdateModal: React.FC = () => {
  const showModalFlag = useFlag('superads.modal.upcoming-limit-update');
  const analytics = useAnalytics();
  const pathname = usePathname();
  const [workspace] = useWorkspace();
  const { subscription } = useSubscription();
  const { sidebarContentItems } = useContentItems();
  const isMobile = useMobileDetect('(max-width: 768px)');
  const [showMore, setShowMore] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const cookieKey = `${COOKIE_NAME}-${workspace?.id}`;

  useEffect(() => {
    if (
      pathname !== '/' ||
      subscription?.paid !== false ||
      sidebarContentItems.length === 0 ||
      !showModalFlag
    ) {
      return;
    }

    const hasSeenModal = cookie.get(cookieKey);
    if (!hasSeenModal) {
      analytics.track('upgrade.upcoming-limit-update.modal.shown');
      setShowModal(true);
    }
  }, [
    analytics,
    pathname,
    subscription?.paid,
    cookieKey,
    showModalFlag,
    sidebarContentItems.length
  ]);

  const handleClose = () => {
    cookie.set(cookieKey, 'true', { expires: 365 });
    setShowModal(false);
  };

  const visibleFeatures =
    isMobile && !showMore ? PRO_PLAN_FEATURES_FOR_MODAL.slice(0, 2) : PRO_PLAN_FEATURES_FOR_MODAL;

  return (
    <Modal
      size={'5xl'}
      show={showModal}
      overflowHidden={false}
      dialogClassName={'overflow-y-auto bg-secondary-100 relative'}
      noPadding
      withClose={false}
    >
      <ModalCloseButton
        onPress={handleClose}
        className={
          'absolute top-6 right-6 z-10 text-neutral-10 hover:bg-white/10 bg-white/0 transition-all rounded-sm p-1'
        }
      />

      <div className='flex flex-col md:flex-row rounded-sm overflow-hidden'>
        <div className='w-full md:hidden'>
          <Image
            fill
            Loader={ImageLoaderPlaceholder}
            className='w-full h-full min-h-[147px] aspect-[343/148]'
            src={'/upcoming-limit-mobile.jpg'}
            alt={
              'Floating UI elements showing ad campaign performance across LinkedIn, Meta, and TikTok'
            }
            unoptimized
          />
        </div>

        <div className='md:p-10 p-6 w-full'>
          <h1 className='text-2xl font-medium text-gray-900'>
            Free plan includes <b>one</b> report
          </h1>

          <div className='mt-4 md:mt-8 text-sm md:text-base'>
            <p>Use one report on the free plan. Upgrade to Pro for unlimited reports and boards.</p>
          </div>

          <div className='flex flex-col gap-4 mt-6 mb-7 md:mb-10'>
            {visibleFeatures.map((feature, index) => (
              <div key={index} className='flex gap-3'>
                <feature.icon className='min-w-6 min-h-6 w-6 h-6' />
                <span className='text-sm md:text-base'>{feature.text}</span>
              </div>
            ))}

            {isMobile && PRO_PLAN_FEATURES_FOR_MODAL.length > 2 && (
              <button
                onClick={() => setShowMore(!showMore)}
                className='flex items-center gap-2 text-primary-800 hover:text-primary-900 font-semibold transition-colors self-start mt-0 ml-9'
              >
                <span className='text-sm'>{showMore ? 'See less' : 'See more'}</span>
                {showMore ? (
                  <ChevronUpIcon className='w-4 h-4' />
                ) : (
                  <ChevronDownIcon className='w-4 h-4' />
                )}
              </button>
            )}
          </div>

          <NavButton
            size={'xl'}
            color={'primary'}
            wFull
            to={`/settings/upgrade?source=upcoming-limit-update`}
            className={'justify-center mb-2'}
            onClick={() => {
              analytics.track(
                `upgrade.paywall.${subscription?.status === SubscriberStatus.CANCELLED ? 'upgrade-now' : 'start-trial'}`
              );

              handleClose();
            }}
          >
            {subscription?.status === SubscriberStatus.CANCELLED
              ? 'Upgrade now'
              : `Start ${TRIAL_DAYS}-day free trial`}
          </NavButton>

          {subscription?.currentAdsSpent &&
          subscription?.currentAdsSpent > BOOK_A_DEMO_LOWEST_ADSPENT ? (
            <NavButton
              href={'https://calendly.com/superads-team/new-meeting'}
              target={'_blank'}
              color={'primary'}
              weight={'outline'}
              className={'justify-center mb-2'}
              size={'xl'}
              wFull
              onClick={() => {
                analytics.track('upgrade.paywall.book-a-demo');
              }}
            >
              Book a call
            </NavButton>
          ) : null}
        </div>

        <div className='md:min-w-[300px] lg:min-w-[500px] hidden md:block'>
          <Image
            fill
            Loader={ImageLoaderPlaceholder}
            className='w-full h-full min-h-[600px]'
            src={'/upcoming-limit.jpg'}
            alt={
              'Woman with floating UI elements showing ad campaign performance across LinkedIn, Meta, and TikTok'
            }
            unoptimized
          />
        </div>
      </div>
    </Modal>
  );
};
