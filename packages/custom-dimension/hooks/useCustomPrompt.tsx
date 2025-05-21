import { useFlag } from '@unleash/nextjs';
import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useNamingBreakdownQuery } from '#/packages/custom-dimension/queries/useNamingBreakdownQuery';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';

export const useCustomPrompt = (props) => {
  const { selected, adsAccounts, onSelect } = props;

  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  const [message, setMessage] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [isCustomSelected, setIsCustomSelected] = useState<boolean>(selected === 'custom');

  const q = useNamingBreakdownQuery(customPrompt, adsAccounts);

  const submitCustomPrompt = (prompt: string) => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS);
      analytics.track('upgrade.paywall', {
        currentSubscription: subscription?.type,
        paywallType: PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS,
        aiSuggestionsEvent: 'CUSTOM_PROMPT'
      });

      return;
    }

    if (prompt === customPrompt) {
      q.refetch();
    } else {
      setCustomPrompt(prompt);
    }
  };

  useEffect(() => {
    if (q.data) {
      onSelect(q.data);
    }
  }, [q.data, q.isLoading, q.isFetching]);

  const withCustom = useFlag('report.breakdown.create.aiSuggestions.custom') && false;

  const [isAnimationCompleted, setIsAnimatinCompleted] = useState(false);
  const onInputAnimationStart = () => {
    setIsAnimatinCompleted(false);
  };
  const onInputAnimationComplete = () => {
    setIsAnimatinCompleted(true);
  };

  return {
    message,
    setMessage,
    withCustom,
    isAnimationCompleted,
    isCustomSelected,
    setIsCustomSelected,
    submitCustomPrompt,
    onInputAnimationStart,
    onInputAnimationComplete
  };
};
