import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { InitModelContext } from '#/packages/model/hooks/AdBreakdownModel/initModelSpecs';
import { useModelDataWithAdsAccount } from '#/packages/model/hooks/AdBreakdownModel/useModelDataWithAdsAccount';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { useDefineCategorizationReportRules } from './useDefineCategorizationReportRules';

export const useModelValue = (props: {
  allAdsAccounts: AdsAccount[] | undefined;
  modelData: Partial<AdBreakdownSpecs> | undefined | null;
  initSpecs: (
    specs: Partial<AdBreakdownSpecs> | undefined,
    context: InitModelContext
  ) => AdBreakdownSpecs;
  latestSelectedAdsAccountId?: string;
  reportType?: ContentItemType;
}): [
  AdBreakdownSpecs,
  Dispatch<SetStateAction<AdBreakdownSpecs>>,
  (initialModelData: Partial<AdBreakdownSpecs> | undefined | null) => void
] => {
  const {
    modelData: initialModelData,
    initSpecs,
    allAdsAccounts,
    latestSelectedAdsAccountId,
    reportType
  } = props;

  const modelData = useModelDataWithAdsAccount({
    modelData: initialModelData,
    allAdsAccounts,
    latestSelectedAdsAccountId
  });

  const workspace = useWorkspace()[0] as Workspace;
  const modelDataRef = useRef(modelData);
  const workspaceRef = useRef(workspace);

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(modelData?.config?.adsAccountIds);
  const modelFieldsMapRef = useRef(modelFieldsMap);

  const categorizationReportRules = useDefineCategorizationReportRules({
    adsAccountIds: modelData.config.adsAccountIds || []
  });

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(() =>
    initSpecs(modelData, {
      adsAccounts: allAdsAccounts,
      workspace,
      modelFieldsMap,
      withCompare: true,
      reportType,
      categorizationReportRules
    })
  );

  useEffect(() => {
    if (workspaceRef.current !== workspace || modelFieldsMapRef.current !== modelFieldsMap) {
      workspaceRef.current = workspace;
      modelFieldsMapRef.current = modelFieldsMap;
      setModelValue((prev) =>
        initSpecs(prev, {
          adsAccounts: allAdsAccounts,
          workspace,
          modelFieldsMap,
          withCompare: true
        })
      );
    }
  }, [workspace, allAdsAccounts, modelFieldsMap]);

  // call once if initial modelData is null
  useEffect(() => {
    if (!modelDataRef.current && modelData && modelFieldsMap) {
      modelDataRef.current = modelData;
      setModelValue(
        initSpecs(modelData, {
          adsAccounts: allAdsAccounts,
          workspace,
          modelFieldsMap,
          withCompare: true
        })
      );
    }
  }, [modelData, workspace, allAdsAccounts, modelFieldsMap]);

  const resetModelValue = useCallback(
    (initialModelData: Partial<AdBreakdownSpecs> | undefined | null) => {
      if (initialModelData)
        setModelValue(
          initSpecs(initialModelData, {
            adsAccounts: allAdsAccounts,
            workspace,
            modelFieldsMap,
            withCompare: true
          }) as AdBreakdownSpecs
        );
    },
    [allAdsAccounts, initSpecs, modelFieldsMap, workspace]
  );

  return [modelValue, setModelValue, resetModelValue];
};
