// import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
// import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
//
// export const useAdAccountState = (props: { adsAccountId?: string }) => {
//   const { adsAccountId } = props;
//
//   const { data: accounts, isLoading: isAccountsLoading } = useAdAccountsQuery();
//   const adAccount = accounts?.find((acc) => acc.id === adsAccountId);
//
//   const { data: adAccountImport, isLoading: isAdAccountImportLoading } =
//     useGetAdAccountsImportStatus();
//   const importResult = adAccountImport?.find((acc) => adsAccountId === acc.id)?.importResult;
//
//   return {
//     isImporting: !importResult?.completed && !adAccount?.lastSync && !adAccount?.expiredSession,
//     isLoading: isAccountsLoading || isAdAccountImportLoading,
//     adAccount,
//     importResult
//   };
// };
