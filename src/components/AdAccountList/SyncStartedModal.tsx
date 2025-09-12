/* eslint-disable no-irregular-whitespace */
import { useAnalytics } from '#/packages/analytics';
import { Button, Image, Loader, Modal } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';

const FURTHER_STEPS = [
  `The latest 2 weeks of your data will be available in about 1 hour`,
  `Data will then be available for AI insights`,
  `Keep track of the syncing progress in your homepage`,
  `We'll send you an email as each stage is completed`
];

export const SyncStartedModal: React.FC<{
  onClose: () => void;
  show: boolean;
}> = ({ onClose, show }) => {
  const analytics = useAnalytics();

  return (
    <Modal
      size={'5xl'}
      show={show}
      onClose={onClose}
      overflowHidden={false}
      dialogClassName={'overflow-y-auto bg-secondary-100 relative'}
      noPadding
      withClose={false}
    >
      <div className='flex flex-col md:flex-row rounded-sm overflow-hidden'>
        <div className='md:min-w-[300px] lg:min-w-[500px] hidden md:block'>
          <Image
            fill
            Loader={Loader}
            className='w-full h-full min-h-[570px]'
            src={'/started-sync.jpg'}
            alt={'UI elements showing ad campaign performance'}
            unoptimized
          />
        </div>

        <div className='md:p-10 p-6 w-full flex flex-col'>
          <h1 className='text-2xl font-medium text-gray-900'>
            Sync in progress! Reports will load in seconds once it’s done.
          </h1>

          <div className='mt-8 mb-8'>
            <div className='relative'>
              <div className='absolute left-[4.5px] top-2 bottom-2 w-px bg-secondary-400'></div>

              <ul className='space-y-4 list-none pl-0'>
                {FURTHER_STEPS.map((step, index) => (
                  <li
                    key={index}
                    className='relative leading-relaxed pl-6 before:content-[""] before:absolute before:-left-px before:top-2 before:w-[11px] before:h-[11px] before:bg-secondary-600 before:rounded-full'
                  >
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className='flex flex-col gap-y-2 mt-auto mb-0'>
            <NavButton
              size={'xl'}
              color={'primary'}
              wFull
              to={`/`}
              className={'justify-center'}
              onClick={() => {
                analytics.track('adAccount-modal.start-exploring-superads');
                onClose();
              }}
            >
              Start exploring Superads
            </NavButton>

            <Button
              target={'_blank'}
              color={'primary'}
              weight={'outline'}
              className={'justify-center'}
              size={'xl'}
              wFull
              onClick={() => {
                analytics.track('adAccount-modal.connect-more-accounts');
                onClose();
              }}
            >
              Connect more accounts
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
