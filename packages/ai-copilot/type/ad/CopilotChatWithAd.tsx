import {
  BeakerIcon,
  LightBulbIcon,
  ListBulletIcon,
  PresentationChartBarIcon
} from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { ChatWithDataWidget } from '#/packages/ai-copilot/components/ChatWithData';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useAdChatMessages } from '#/packages/ai-copilot/type/ad/useAdChatMessages';
import { IChatMessage } from '#/packages/ai-copilot/types';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';

const getAdSuggestions = (): ISuggestion[] => [
  { name: 'Analyze performance of the ad', icon: LightBulbIcon },
  { name: 'Why does the ad perform well?', icon: PresentationChartBarIcon },
  { name: 'Why does the ad perform poorly?', icon: ListBulletIcon },
  { name: 'Compare with the top performers', icon: BeakerIcon }
];
export const CopilotChatWithAd = (props) => {
  const { ad, adChatState, model } = useChatWithDataContext();
  const { modelFields } = useModelFieldsByAdsAccountIds(model?.modelData?.config.adsAccountIds);

  const adId = ad?.id;

  const buildMessagePayload = useCallback(
    (payload: { chat_id: string; subscription: any; messages: IChatMessage[] }) => ({
      ...payload,
      model,
      fields: modelFields,
      ad_info: ad,
      selected_image_url:
        adChatState.adgen_urls?.length && adChatState.selected_adgen_url_index >= 0
          ? adChatState.adgen_urls[adChatState.selected_adgen_url_index]
          : undefined
    }),
    [ad, adChatState, model, modelFields]
  );

  const chatMessagesProps = useAdChatMessages({
    adId,
    isDataLoading: ad?.isLoading,
    getInitialSuggestions: getAdSuggestions,
    buildMessagePayload
  });

  return (
    <ChatWithDataWidget
      {...props}
      {...chatMessagesProps}
      getInitialSuggestions={getAdSuggestions}
    />
  );
};
