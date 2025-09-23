import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';

import { CategorizationReportFilters } from './CategorizationReportFilters';
import { CategorizationReportTable } from './CategorizationReportTable';
import { CategorizationReportTabs } from './CategorizationReportTabs';

interface CategorizationReportProps {
  model: AdBreakdownModel;
  loading: boolean;
}

export const CategorizationReport: React.FC<CategorizationReportProps> = ({ model, loading }) => {
  return (
    <>
      <CategorizationReportFilters model={model} loading={loading} />
      <CategorizationReportTabs model={model} />

      <CategorizationReportTable model={model} />
    </>
  );
};
