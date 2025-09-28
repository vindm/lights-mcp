import { ArrowUpOnSquareIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import {
  BOOK_A_DEMO_LOWEST_ADSPENT,
  PAYWALL_DATA,
  TRIAL_DAYS
} from '#/packages/subscription/constants/subscription-info';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE, SubscriberStatus } from '#/packages/subscription/types/Checkout';
import { Image, Modal, ModalCloseButton, useMobileDetect } from '#/packages/ui';
import { CubeIcon } from '#/packages/ui/src/icons/CubeIcon';
import { ReportIcon } from '#/packages/ui/src/icons/ReportIcon';
import { SignalIcon } from '#/packages/ui/src/icons/SignalIcon';
import waves2Svg from '#/packages/ui/src/illustrations/waves2.svg';
import { NavButton } from '#/src/components/NavButton';

const Loader = () => {
  return (
    <div className='absolute z-[9999999] w-full h-full bg-secondary-100'>
      <div
        className={`absolute inset-0 max-sm:hidden bg-secondary-300 animate-pulse`}
        style={{
          WebkitMaskImage: `url(${waves2Svg.src})`,
          maskImage: `url(${waves2Svg.src})`,
          WebkitMaskSize: 'cover',
          maskSize: 'cover',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskRepeat: 'repeat-y',
          maskRepeat: 'repeat-y'
        }}
      />
    </div>
  );
};

const FEATURES = [
  {
    icon: ReportIcon,
    text: (
      <>
        Create <b>unlimited reports and boards</b>
      </>
    )
  },
  {
    icon: CubeIcon,
    text: (
      <>
        Get access to <b>AI-analyzed dimensions</b> like value propositions, emotional triggers,
        hooks, and creative approaches
      </>
    )
  },
  {
    icon: SignalIcon,
    text: (
      <>
        Gain a complete view of your marketing performance with{' '}
        <b>multi-channel and multi-account analysis</b>, all in one place
      </>
    )
  },
  {
    icon: ArrowUpOnSquareIcon,
    text: (
      <>
        Export results as <b>PDF</b>, <b>CSV</b> or <b>XLS</b>
      </>
    )
  }
];

export const ContentItemLimitModalV2: React.FC<{
  onClose: () => void;
  paywallType?: PAYWALL_TYPE;
}> = ({ onClose, paywallType }) => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const isMobile = useMobileDetect('(max-width: 768px)');
  const [showMore, setShowMore] = useState(false);

  const visibleFeatures = isMobile && !showMore ? FEATURES.slice(0, 2) : FEATURES;

  return (
    <Modal
      size={'5xl'}
      show={true}
      onClose={onClose}
      overflowHidden={false}
      dialogClassName={'overflow-y-auto bg-secondary-100 relative'}
      noPadding
      withClose={false}
    >
      <ModalCloseButton
        onPress={onClose}
        className={
          'absolute top-6 right-6 z-10 text-neutral-10 hover:bg-white/10 bg-white/0 transition-all rounded-sm p-1'
        }
      />

      <div className='flex flex-col md:flex-row rounded-sm overflow-hidden'>
        <div className='w-full md:hidden'>
          <Image
            fill
            Loader={Loader}
            className='w-full h-full min-h-[147px] aspect-[343/148]'
            src={'/paywall-mobile.jpg'}
            alt={
              'Floating UI elements showing ad campaign performance across LinkedIn, Meta, and TikTok'
            }
            unoptimized
          />
        </div>

        <div className='md:p-10 p-6 w-full'>
          <h1 className='text-2xl font-medium text-gray-900'>Try Superads Professional for free</h1>
          <p className='mt-8 max-md:hidden'>
            {(paywallType &&
              PAYWALL_DATA(subscription?.limits?.daysInDateRange || 30)?.[paywallType]?.subtitle) ||
              `Unlock all Superads features and supercharge your creative and marketing teams${subscription?.status === SubscriberStatus.CANCELLED ? '.' : `, free for ${TRIAL_DAYS} days.`}`}
          </p>

          <div className='flex flex-col gap-4 mt-6 mb-7 md:mb-10'>
            {visibleFeatures.map((feature, index) => (
              <div key={index} className='flex gap-3'>
                <feature.icon className='min-w-6 min-h-6 w-6 h-6' />
                <span className='text-sm md:text-base'>{feature.text}</span>
              </div>
            ))}

            {isMobile && FEATURES.length > 2 && (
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
            to={`/settings/upgrade?source=${paywallType}`}
            className={'justify-center mb-2'}
            onClick={() => {
              analytics.track(
                `upgrade.paywall.${subscription?.status === SubscriberStatus.CANCELLED ? 'upgrade-now' : 'start-trial'}`
              );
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
            Loader={Loader}
            className='w-full h-full min-h-[600px]'
            src={'/paywall.jpg'}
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
