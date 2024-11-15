// import { useQuery } from '@tanstack/react-query';
// import backendHttpClient from '#/src/api/backendHttpClient';
// import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
//
// export const useChatSuggestionsQuery = (props: { chatId: string }) => {
//   const { chatId } = props;
//
//   const { visualizationData, tableData, model, modelFields, allAdsAccounts } =
//     useChatWithDataContext();
//
//   // Fetch first message suggestions
//   return useQuery({
//     queryKey: ['chat-with-data-hints', chatId],
//     queryFn: () => {
//       return backendHttpClient.post('/adgen/chat-with-data/hints', {
//         chat_id: chatId,
//         vis_data: visualizationData,
//         table_data: tableData?.result,
//         ads_accounts: allAdsAccounts
//           ?.filter((acc) => !acc.deletedAt)
//           .map((acc) => ({
//             id: acc.id,
//             name: acc.adsAccountName,
//             type: acc.type,
//             currency: acc.currency
//           })),
//         model,
//         fields: modelFields
//       });
//     },
//     enabled: true
//   });
// };
