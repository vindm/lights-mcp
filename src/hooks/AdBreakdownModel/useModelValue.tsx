import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useFlagWithAnalytics } from '#/packages/analytics';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { useModelDataWithAdsAccount } from '#/src/hooks/AdBreakdownModel/useModelDataWithAdsAccount';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useModelValue = (props: {
  allAdsAccounts: AdsAccount[] | undefined;
  modelData: Partial<AdBreakdownSpecs> | undefined | null;
  initSpecs: (
    specs: Partial<AdBreakdownSpecs> | undefined,
    context: InitModelContext
  ) => AdBreakdownSpecs;
}): [AdBreakdownSpecs, Dispatch<SetStateAction<AdBreakdownSpecs>>] => {
  const { modelData: initialModelData, initSpecs, allAdsAccounts } = props;

  const withCompare = useFlagWithAnalytics('superads.report.compare.dates');
  const withMultipleBreakdowns = useFlagWithAnalytics('superads.report.breakdown.multiple');
  const modelData = useModelDataWithAdsAccount({ modelData: initialModelData, allAdsAccounts });

  const workspace = useWorkspace()[0] as Workspace;
  const modelDataRef = useRef(modelData);
  const workspaceRef = useRef(workspace);

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(modelData?.config?.adsAccountIds);
  const modelFieldsMapRef = useRef(modelFieldsMap);

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(() =>
    initSpecs(modelData, {
      adsAccounts: allAdsAccounts,
      workspace,
      modelFieldsMap,
      withCompare,
      withMultipleBreakdowns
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
          withCompare,
          withMultipleBreakdowns
        })
      );
    }
  }, [workspace, allAdsAccounts, modelFieldsMap, withCompare, withMultipleBreakdowns]);

  // call once if initial modelData is null
  useEffect(() => {
    if (!modelDataRef.current && modelData && modelFieldsMap) {
      modelDataRef.current = modelData;
      setModelValue(
        initSpecs(modelData, {
          adsAccounts: allAdsAccounts,
          workspace,
          modelFieldsMap,
          withCompare,
          withMultipleBreakdowns
        })
      );
    }
  }, [modelData, workspace, allAdsAccounts, modelFieldsMap, withCompare, withMultipleBreakdowns]);

  return [modelValue, setModelValue];
};
