import { NavButton } from '../../../../src/components/NavButton';

export const AdBlockerUnknownCreative = ({
  platform,
  permalinkUrl
}: {
  platform: string;
  permalinkUrl?: string;
}) => {
  if (!permalinkUrl) {
    return null;
  }

  return (
    <div className='flex flex-col justify-center items-center gap-y-4 w-full h-full p-4 text-center'>
      <p className='text-sm text-gray-500'>
        This content cannot be displayed.
        <br />
        Please try to disable your ad blocker and try again.
      </p>
      <NavButton size='xl' weight='solid' color='primary' href={permalinkUrl} target='_blank'>
        Open on {platform}
      </NavButton>
    </div>
  );
};
