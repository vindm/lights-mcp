import { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsPresetsProvider } from './MetricsPresetsContext';
import { MetricsPresetsDropdown } from './MetricsPresetsDropdown';
import { MetricsPresetsModal } from './MetricsPresetsModal';

export const MetricsPresets = ({
  columns,
  setColumns,
  options,
  loading,
  metricPreset,
  setMetricPreset,
  disabled,
  adsAccountIds
}: {
  columns: AdBreakdownSpecs['columns'];
  setColumns: AdBreakdownModel['setColumns'];
  options: MetricsDropdownOption[];
  loading?: boolean;
  metricPreset: AdBreakdownSpecs['config']['metricPreset'];
  setMetricPreset: AdBreakdownModel['setMetricPreset'];
  disabled?: boolean;
  adsAccountIds: string[];
}) => {
  if (disabled) {
    return null;
  }

  return (
    <MetricsPresetsProvider
      options={options}
      metricPreset={metricPreset}
      setMetricPreset={setMetricPreset}
      loading={Boolean(loading)}
      adsAccountIds={adsAccountIds}
    >
      <MetricsPresetsDropdown
        columns={columns}
        setColumns={setColumns}
        metricPreset={metricPreset}
        setMetricPreset={setMetricPreset}
        options={options}
      />

      <MetricsPresetsModal />
    </MetricsPresetsProvider>
  );
};
