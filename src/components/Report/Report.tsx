'use client';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useIsSSR } from 'react-aria';
import { AdCreativesModal } from '#/packages/ad-creative/components/AdCreativesModal';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import type {
  ContentItem,
  ContentItemPublicKey,
  ContentItemType
} from '#/packages/content-item/types/ContentItem';
import { useAdBreakdownModel } from '#/packages/model/hooks/AdBreakdownModel/useAdBreakdownModel';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { usePageMainSize } from '#/src/components/Page/PageLayout/usePageMainSize';
import { ReportAccountInfo } from '#/src/components/Report/ReportAccountInfo';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';
import { ReportFilters } from './ReportFilters';
import { ReportVisualizations, ReportVisualizationsProps } from './ReportVisualizations';
import AdBreakdownReportSidebar from '../AdBreakdown/AdBreakdownReportSidebar';

export interface ReportProps {
  id: ContentItem['id'] | ContentItemPublicKey;
  model: AdBreakdownModel;
  updateFunction?: (data: any) => void;
  adAccounts?: AdsAccount[];
  disabled?: boolean;
  loading?: boolean;
  disableUI?: boolean;
  blocked?: boolean;
  isExport?: boolean;
  reportType?: ContentItemType;
}

const chartLayoutStyle = { width: '100%' };

export const normalizeReportSpecs = (specs?: AdBreakdownSpecs) => {
  return (
    specs && {
      ...specs,
      visualizations: undefined,
      visualization: specs?.visualizations?.common || specs?.visualization
    }
  );
};

export const useReportModel = (props) => {
  const {
    id,
    report,
    block = report?.specs,
    updateFunction,
    latestSelectedAdsAccountId,
    reportType,
    isDraft
  } = props;
  const finalBlock = useMemo(() => normalizeReportSpecs(block), [block]);

  return useAdBreakdownModel(
    id,
    finalBlock,
    updateFunction,
    undefined,
    latestSelectedAdsAccountId,
    reportType,
    isDraft
  );
};

export const Report: React.FC<ReportProps> = React.memo((props) => {
  const { id, model, loading, disabled, disableUI, blocked, isExport, reportType } = props;

  const isSSR = useIsSSR();
  const { width } = usePageMainSize();

  const { modelFields } = useModelFieldsByAdsAccounts(model.adsAccounts);
  const { setModel } = useContext(ChatWithDataContext) || {};

  useEffect(() => {
    if (modelFields) {
      setModel?.(model);
    }
  }, [model, modelFields, setModel]);

  const { modelData } = model;
  const { breakdowns, adsAccountIds } = modelData.config || {};

  const [breakdownModalData, setBreakdownModalData] = useState<any | null>(null);

  const [isMediaModalShown, setIsMediaModalShown] = useState(false);
  const [mediaModalData, setMediaModalData] = useState<any>(null);
  const openMediaModal = useCallback((data: any) => {
    setMediaModalData(data);
    setIsMediaModalShown(true);
  }, []);

  const hideCreativeModal = useCallback(() => setIsMediaModalShown(false), []);
  const hideBreakdownModal = useCallback(() => setBreakdownModalData(null), []);

  const reportVisualizationsComponent = (props?: Partial<ReportVisualizationsProps>) => (
    <ReportVisualizations
      id={model.id}
      key={model.id}
      model={model}
      loading={loading}
      disabled={disabled || isExport}
      width={width}
      height={props?.disableUI ? 530 : undefined}
      openData={setBreakdownModalData}
      openMedia={openMediaModal}
      isStatic={blocked}
      reportType={reportType}
      {...props}
    />
  );

  if (disableUI) {
    return <div>{width ? reportVisualizationsComponent({ disableUI: true }) : null}</div>;
  }

  return (
    <div className={'flex flex-1 flex-col w-full h-full'}>
      <ReportAccountInfo adsAccountIds={adsAccountIds} />
      <div className='flex items-start'>
        <ReportFilters model={model} loading={loading} disabled={disabled || blocked} />
      </div>

      {!width || loading ? (
        <ChartLayout
          isLoading={true}
          isInitialLoading={isSSR}
          width={width}
          height={450}
          style={chartLayoutStyle}
          adsAccountIds={adsAccountIds}
          model={model}
        />
      ) : null}

      {width && !blocked ? (
        <AdBreakdownReportSidebar
          id={id}
          model={model}
          disabled={disabled || blocked}
          data={breakdownModalData}
          maxWidth={width + 80}
          closeModal={hideBreakdownModal}
        />
      ) : null}
      {width && !blocked ? (
        <AdCreativesModal
          key={buildDataAxisKey(mediaModalData, breakdowns)}
          model={model}
          show={Boolean(isMediaModalShown && adsAccountIds?.length)}
          disabled={disabled || blocked}
          adBreakdownData={mediaModalData}
          onClose={hideCreativeModal}
        />
      ) : null}
      {width ? reportVisualizationsComponent({ disableUI: blocked, isExport }) : null}
    </div>
  );
});
