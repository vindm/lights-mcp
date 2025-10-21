import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { Breakdown } from '#/packages/model-field';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { BREAKDOWN_LIMIT } from '#/packages/subscription/constants/subscription-info';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { IMenuItem, useChips, useImmediateItemState } from '#/packages/ui';
import type { BreakdownControlProps } from '#/src/components/filters/breakdown/BreakdownControl';
import {
  buildSelectedBreakdownOptionsFromIds,
  enrichSelectedBreakdownOptionsWithCustomData,
  resetCustomBreakdownFormProperties
} from './lib/useBreakdown.helper';
import {
  UseCustomBreakdownFormArgs,
  UseCustomBreakdownFormReturn,
  useCustomBreakdownForm
} from './lib/useCustomBreakdownForm';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression
} from '../../types/CustomDimension';

const OPTIONS_TO_EXCLUDE = ['currency'];

export const UNSAVED_CUSTOM_BREAKDOWN_ID = 'custom-breakdown';

export type UseBreakdownArgs = Required<Pick<BreakdownControlProps, 'adsAccounts' | 'columns'>> & {
  breakdownIds: string[];
  onBreakdownsChange: BreakdownControlProps['onChange'];
  shouldIncludeAdIdInOptions?: boolean;
};

// TODO: use a union of types (along with type gaurds where needed) to reflect the reality of the selected regular and custom breakdowns
export type SelectedBreakdown = IMenuItem<string> & {
  id: string;
  shouldShowCustomBreakdownForm?: boolean;
  shouldReplace?: boolean;
  type: 'custom' | 'regular';
  expressions?: DimensionFilterExpression[] | null;
  name?: string | null;
  customBreakdown?: DimensionFilterExpression[] | null;
  propertyName?: string;
  breakdownType?: CustomDimensionType;
  description?: string;
  tag?: string;
};

export type UseBreakdownReturn = {
  breakdowns: {
    data: {
      selected: SelectedBreakdown[];
      options: IMenuItem<string>[];
    };
    actions: {
      change: (newValue: string[]) => void;
      remove: (key: string) => void;
      reorder: (newValue: string[]) => void;
    };
  };
  customBreakdown: UseCustomBreakdownFormReturn;
};

export const useBreakdowns = ({
  breakdownIds,
  columns,
  adsAccounts,
  shouldIncludeAdIdInOptions,
  onBreakdownsChange
}: UseBreakdownArgs) => {
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const analytics = useAnalytics();

  const [selectedBreakdowns, setSelectedBreakdowns] = useState<SelectedBreakdown[]>([]);

  const customBreakdowns = useMemo(
    () => columns.filter((column) => Boolean(column.customBreakdown)),
    [columns]
  );

  const breakdownOptions = useDimensionsOptions({
    adsAccounts,
    withAdId: shouldIncludeAdIdInOptions,
    exclude: OPTIONS_TO_EXCLUDE
  });

  const [chipsValue, handleChipsChange] = useImmediateItemState<string[]>(
    breakdownIds as string[],
    onBreakdownsChange as (values: string[]) => void
  );

  const {
    value: selectedBreakdownsIds,
    onChange: handleChange,
    onRemove: handleChipRemove
  } = useChips({
    options: breakdownOptions,
    value: chipsValue || [],
    onChange: handleChipsChange
  });

  const discardUnsavedCustomBreakdown = useCallback(
    (breakdownIdsToClear: string[]) => {
      const newBreakdownIdsWithoutCustomBreakdown = breakdownIdsToClear.filter(
        (id) => id !== UNSAVED_CUSTOM_BREAKDOWN_ID
      );
      handleChange(newBreakdownIdsWithoutCustomBreakdown);
    },
    [handleChange]
  );

  const handleCustomBreakdownFormShow: UseCustomBreakdownFormArgs['onCustomBreakdownFormShow'] =
    useCallback(
      (breakdownId, options = {}) => {
        const { shouldReplace = false } = options;

        setSelectedBreakdowns((previousBreakdowns) => {
          const resetBreakdowns = previousBreakdowns
            .map((breakdown) => ({
              ...breakdown,
              ...resetCustomBreakdownFormProperties
            }))
            // removes unsaved custom breakdown when another saved custom breakdown is selected
            .filter((breakdown) => breakdown.id !== UNSAVED_CUSTOM_BREAKDOWN_ID);

          const existingBreakdownIndex = resetBreakdowns.findIndex(
            (breakdown) => breakdown.id === breakdownId
          );

          if (existingBreakdownIndex !== -1) {
            resetBreakdowns[existingBreakdownIndex] = {
              ...resetBreakdowns[existingBreakdownIndex],
              shouldReplace,
              shouldShowCustomBreakdownForm: true
            };
            return resetBreakdowns;
          }

          return [
            ...resetBreakdowns,
            {
              // temporary id to faciliate list rendering (used as key)
              id: UNSAVED_CUSTOM_BREAKDOWN_ID,
              type: 'custom',
              shouldShowCustomBreakdownForm: true
            }
          ];
        });
      },
      [setSelectedBreakdowns]
    );

  const handleCustombreakdownFormHide: UseCustomBreakdownFormArgs['onCustomBreakdownFormHide'] =
    useCallback(() => {
      setSelectedBreakdowns((prev) => {
        return prev.map((breakdown) => ({ ...breakdown, ...resetCustomBreakdownFormProperties }));
      });
      discardUnsavedCustomBreakdown(selectedBreakdownsIds);
    }, [discardUnsavedCustomBreakdown, selectedBreakdownsIds]);

  const handleCustomBreakdownApply: UseCustomBreakdownFormArgs['onCustomBreakdownApply'] =
    useCallback(
      (newValues) => {
        const existingDuplicatedBreakdown = selectedBreakdowns.find(
          (breakdown) =>
            breakdown.propertyName === newValues.propertyName &&
            !breakdown.shouldShowCustomBreakdownForm
        );

        if (existingDuplicatedBreakdown) {
          handleCustombreakdownFormHide();
          return;
        }

        const updatedBreakdowns = selectedBreakdowns.map((breakdown) =>
          breakdown.shouldShowCustomBreakdownForm ? { ...breakdown, ...newValues } : breakdown
        );

        setSelectedBreakdowns(updatedBreakdowns);

        const updatedBreakdownsToChange = updatedBreakdowns.map((breakdown) => {
          if (breakdown.shouldShowCustomBreakdownForm) {
            const { breakdownType, expressions, description, name, propertyName, tag } = breakdown;

            return {
              breakdownType,
              expressions,
              description,
              name,
              propertyName,
              tag
            };
          }
          return breakdown.id;
        });

        // we must update the type of the breakdown was just turned from a regular breakdown to a custom breakdown
        setSelectedBreakdowns((prev) =>
          prev.map((selectedBreakdown) =>
            selectedBreakdown.id === newValues.id
              ? { ...selectedBreakdown, type: 'custom' }
              : selectedBreakdown
          )
        );

        // not using the debounced handleChange here because otherwise the newly created custom breakdown will show up after a delay
        onBreakdownsChange(updatedBreakdownsToChange as (Breakdown | Partial<CustomDimension>)[]);
      },
      [handleCustombreakdownFormHide, selectedBreakdowns, onBreakdownsChange]
    );

  const handleCustomBreakdownSaveAndApply: UseCustomBreakdownFormArgs['onCustomBreakdownSaveAndApply'] =
    useCallback(
      (breakdownToApply) => {
        const updatedBreakdowns = selectedBreakdowns.map((breakdown) =>
          breakdown.shouldShowCustomBreakdownForm ? breakdownToApply : breakdown
        );
        setSelectedBreakdowns(updatedBreakdowns);
        // not using the debounced handleChange here because otherwise the newly created custom breakdown will show up after a delay
        onBreakdownsChange(updatedBreakdowns.map((breakdown) => breakdown.id) as Breakdown[]);
      },
      [onBreakdownsChange, selectedBreakdowns]
    );

  const customBreakdown = useCustomBreakdownForm({
    adsAccounts,
    breakdowns: selectedBreakdowns,
    onCustomBreakdownFormShow: handleCustomBreakdownFormShow,
    onCustomBreakdownFormHide: handleCustombreakdownFormHide,
    onCustomBreakdownApply: handleCustomBreakdownApply,
    onCustomBreakdownSaveAndApply: handleCustomBreakdownSaveAndApply
  });

  const handleChangeSafe = useCallback(
    (newBreakdownIds: string[]) => {
      const hasAiDimensionAccess = subscription?.flags?.aiDimension;
      const exceedsFreePlanLimit = !subscription?.paid && newBreakdownIds.length > BREAKDOWN_LIMIT;
      const includesAiDimension = newBreakdownIds.some((breakdownId) =>
        breakdownId.toString().startsWith('ai')
      );

      const triggerPaywallWithTracking = (paywallType: PAYWALL_TYPE) => {
        paywallTrigger(paywallType);
        analytics.track('upgrade.paywall', {
          currentSubscription: subscription?.type,
          paywallType
        });
      };

      if (exceedsFreePlanLimit) {
        triggerPaywallWithTracking(PAYWALL_TYPE.MULTIPLE_DIMENSIONS);
        return;
      }

      if (!hasAiDimensionAccess && includesAiDimension) {
        triggerPaywallWithTracking(PAYWALL_TYPE.AI_DIMENSION);
        return;
      }

      discardUnsavedCustomBreakdown(newBreakdownIds);
    },
    [analytics, discardUnsavedCustomBreakdown, paywallTrigger, subscription]
  );

  const handleChangeOne = useCallback(
    (newBreakdownId: string | null, index: number) => {
      if (newBreakdownId) {
        const currentValues = [...selectedBreakdownsIds];
        currentValues[index] = newBreakdownId;
        handleChangeSafe(currentValues);
      }
    },
    [handleChangeSafe, selectedBreakdownsIds]
  );

  const handleRemove = useCallback(
    (breakdownId: string) => {
      analytics.track('report.custom-breakdowns.remove', {
        propertyName: breakdownId
      });
      handleChipRemove(breakdownId);
    },
    [analytics, handleChipRemove]
  );

  useEffect(() => {
    if (selectedBreakdownsIds.length === 0 || breakdownOptions.length === 0) {
      // skip the effect until selectedBreakdownsIds and breakdownOptions are populated (they are never expected to remain empty)
      return;
    }

    setSelectedBreakdowns((currentSelectedBreakdowns) => {
      const builtBreakdowns = buildSelectedBreakdownOptionsFromIds(
        selectedBreakdownsIds,
        currentSelectedBreakdowns,
        customBreakdowns,
        breakdownOptions
      );

      const newSelectedBreakdowns = enrichSelectedBreakdownOptionsWithCustomData(
        builtBreakdowns,
        customBreakdowns
      );

      return newSelectedBreakdowns;
    });
  }, [selectedBreakdownsIds, breakdownOptions, customBreakdowns]);

  const data = useMemo(() => {
    return {
      selected: selectedBreakdowns,
      options: breakdownOptions
    };
  }, [selectedBreakdowns, breakdownOptions]);

  const actions = useMemo(() => {
    return {
      change: handleChangeSafe,
      remove: handleRemove,
      reorder: handleChange,
      changeOne: handleChangeOne
    };
  }, [handleChangeSafe, handleRemove, handleChange, handleChangeOne]);

  return {
    breakdowns: {
      data,
      actions
    },
    customBreakdown
  };
};
