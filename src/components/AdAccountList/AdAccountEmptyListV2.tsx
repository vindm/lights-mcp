import { AdAccountsEmptyListIllustration } from '#/packages/ui/src/illustrations/AdAccountsEmptyListIllustration';
import { NavButton } from '../NavButton';

export const AdAccountEmptyListV2 = () => {
  return (
    <div className='flex flex-col items-center justify-center w-full h-full gap-y-4'>
      <div className='max-w-[468px] w-full bg-secondary-100 rounded flex flex-col items-center justify-center pb-10'>
        <AdAccountsEmptyListIllustration className='w-full h-full' />

        <div className='sm:px-8 px-4 pt-10 pb-6 text-center flex flex-col gap-y-4 items-center justify-center'>
          <h2 className='text-2xl'>Let's get started!</h2>
          <p className='text-sm'>
            Connect your first ad account to unlock insights into your ads data. Time to supercharge
            your ad game!
          </p>
        </div>

        <NavButton color={'primary'} size={'xl'} to={'/settings/datasources'} prefetch>
          Connect ad account
        </NavButton>
      </div>

      <NavButton
        size={'lg'}
        color={'primary'}
        weight={'ghost'}
        to={'/settings/workspace-members'}
        prefetch
      >
        Or invite a team member to help
      </NavButton>
    </div>
  );
};
