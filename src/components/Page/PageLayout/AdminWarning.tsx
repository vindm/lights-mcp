import { useFlag } from '@unleash/nextjs';

export const AdminWarning = (): JSX.Element | null => {
  const isAdmin = useFlag('superads.is-admin');

  if (!isAdmin) {
    return null;
  }

  return (
    <div
      role='alert'
      className='h-6 w-full bg-accent-3 text-xs relative z-30 flex text-center items-center justify-center'
    >
      You're acting as an admin in the customer workspace. Be mindful of your actions.
    </div>
  );
};
