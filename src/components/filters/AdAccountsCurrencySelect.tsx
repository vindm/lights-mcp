import { Select } from '#/packages/ui';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const AdAccountsCurrencySelect: React.FC<{
  selectedAdsAccountIds?: string[];
  value?: string;
  onChange?: (value: string) => void;
}> = ({ selectedAdsAccountIds, onChange, value }) => {
  const [workspace] = useWorkspace();
  const adsAccounts = workspace?.adsAccount.filter((acc) =>
    selectedAdsAccountIds?.includes(acc.id)
  );
  const uniqueCurrencies = [...new Set(adsAccounts?.map((account) => account.currency))];
  const preselectedCurrency = uniqueCurrencies[0];
  const allCurrenciesEqual = uniqueCurrencies?.every(
    (currency) => currency === preselectedCurrency
  );

  if (!adsAccounts?.length || allCurrenciesEqual || selectedAdsAccountIds?.length === 1) {
    return null;
  }

  return (
    <Select
      size={'sm'}
      type={'menu'}
      color={'white'}
      label='Currency'
      tip={'Convert report data to single currency'}
      onChange={onChange}
      options={uniqueCurrencies.map((currency) => ({
        value: currency,
        label: currency
      }))}
      value={value}
    />
  );
};
