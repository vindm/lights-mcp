import { ActiveSubscriptionSnippet } from './ActiveSubscriptionSnippet';
import { Upgrade } from './Upgrade';

export const ActiveSubscription = () => {
  return (
    <div className='max-w-6xl'>
      <ActiveSubscriptionSnippet />

      <h2 className='font-medium text-xl mt-10 mb-8'>All plans</h2>
      <Upgrade />
    </div>
  );
};
