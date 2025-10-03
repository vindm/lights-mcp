import { useCallback, useMemo, useState } from 'react';
import { FieldValues } from 'react-hook-form';
import { useAnalytics } from '#/packages/analytics';
import {
  buildCompareDimensionDescription,
  buildCompareDimensionName,
  buildCustomDimensionPropertyName
} from '#/packages/custom-dimension/components/InlineForm/utils';
import { useCustomBreakdownQuery } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import {
  CustomDimension,
  CustomDimensionType
} from '#/packages/custom-dimension/types/CustomDimension';
import { invariant } from '#/src/utils/invariant';
import { useCustomDimensionFormSubmit } from '../../useCustomDimensionFormSubmit';
import type { UseBreakdownArgs, UseBreakdownReturn } from '../useBreakdowns';

export type UseCustomBreakdownFormArgs = {
  adsAccounts: UseBreakdownArgs['adsAccounts'];
  breakdowns: UseBreakdownReturn['breakdowns']['data']['selected'];
  onCustomBreakdownFormShow: (breakdownId?: string, options?: { shouldReplace?: boolean }) => void;
  onCustomBreakdownFormHide: () => void;
  onCustomBreakdownApply: (values: Partial<CustomDimension>) => void;
  onCustomBreakdownSaveAndApply: (breakdownIdToApply: {
    group: string;
    id: string;
    label: string;
    value: string;
    type: 'regular';
  }) => void;
};

export type UseCustomBreakdownFormReturn = {
  data: {
    isLoading: boolean;
    isOpen: boolean;
    defaultValues: Partial<CustomDimension> | null;
  };
  actions: {
    replace: (breakdownId: string) => void;
    open: (breakdownId: string) => void;
    close: () => void;
    add: () => void;
    edit: (breakdownId: string) => void;
    apply: (values: Partial<CustomDimension>) => void;
    saveAsGlobal: (form: FieldValues) => Promise<CustomDimension>;
  };
};

export const useCustomBreakdownForm = ({
  breakdowns,
  adsAccounts,
  onCustomBreakdownFormShow,
  onCustomBreakdownFormHide,
  onCustomBreakdownApply,
  onCustomBreakdownSaveAndApply
}: UseCustomBreakdownFormArgs): UseCustomBreakdownFormReturn => {
  const [defaultValues, setDefaultValues] = useState<Partial<CustomDimension> | null>(null);

  const analytics = useAnalytics();

  const { data: customDimensions, isLoading: isCustomDimensionsLoading } =
    useCustomBreakdownQuery();

  const isOpen = useMemo(() => {
    return breakdowns.some(({ shouldShowCustomBreakdownForm }) => shouldShowCustomBreakdownForm);
  }, [breakdowns]);

  const handleReplace = useCallback(
    (breakdownId: string) => {
      onCustomBreakdownFormShow(breakdownId, { shouldReplace: true });
      setDefaultValues({
        name: '',
        propertyName: '',
        description: '',
        expressions: []
      });
    },
    [onCustomBreakdownFormShow]
  );

  const handleOpen = useCallback(
    (breakdownId: string) => {
      onCustomBreakdownFormShow(breakdownId);
      setDefaultValues({
        name: '',
        propertyName: '',
        description: '',
        expressions: []
      });
    },
    [onCustomBreakdownFormShow]
  );

  const handleAdd = useCallback(() => {
    analytics.track('report.custom-breakdowns.add');
    setDefaultValues(null);
    onCustomBreakdownFormShow();
  }, [onCustomBreakdownFormShow, analytics]);

  const handleEdit = useCallback(
    (breakdownId: string) => {
      analytics.track('report.custom-breakdowns.edit');

      setDefaultValues(null);
      onCustomBreakdownFormShow(breakdownId);

      const customBreakdownToEdit =
        customDimensions?.find(({ propertyName }) => propertyName === breakdownId) ||
        breakdowns.find(({ id }) => id === breakdownId);

      invariant(customBreakdownToEdit, 'Custom breakdown to edit not found');

      setDefaultValues({
        name: customBreakdownToEdit.name || '',
        propertyName: customBreakdownToEdit.propertyName,
        expressions: customBreakdownToEdit.expressions || []
      });
    },
    [analytics, onCustomBreakdownFormShow, customDimensions, breakdowns]
  );

  const handleApply = useCallback(
    (values: Partial<CustomDimension>) => {
      const name = buildCompareDimensionName(values);
      const propertyName = values.propertyName || buildCustomDimensionPropertyName(values.name);
      const expressions =
        values.expressions?.map((exp) => ({
          ...exp,
          type: CustomDimensionType.GROUP_EXPRESSION
        })) || [];

      const payload = {
        ...values,
        propertyName,
        id: propertyName,
        name: !values.name || values.name?.includes(' vs. ') ? name : values.name,
        description: buildCompareDimensionDescription(values),
        breakdownType: CustomDimensionType.SIMPLIFIED_EXPRESSION,
        expressions,
        customBreakdown: expressions
      };

      analytics.track('report.custom-breakdowns.submit', {
        aiGenerated: payload.propertyName.startsWith('customAi'),
        propertyName: payload.propertyName,
        name: payload.propertyName
      });

      onCustomBreakdownApply(payload);
      setDefaultValues(null);
    },
    [onCustomBreakdownApply, analytics]
  );

  const handleSaveAsGlobal = useCustomDimensionFormSubmit({
    adsAccountIds: adsAccounts?.map(({ id }) => id) || [],
    onCreated: useCallback(
      (res: CustomDimension) => {
        onCustomBreakdownSaveAndApply({
          type: 'regular',
          group: 'Custom',
          id: res.propertyName,
          label: res.name,
          value: res.propertyName
        });
        setDefaultValues(null);
      },
      [onCustomBreakdownSaveAndApply]
    ),
    onUpdated: useCallback((_res: CustomDimension) => {
      // FIXME: useCustomDimensionFormSubmit currently requires the onUpdated callback to be defined
      // but we don't need it for this use case since a global custom breakdown cannot be updated via the inline form
    }, [])
  });

  return {
    data: {
      isLoading: isCustomDimensionsLoading,
      isOpen,
      defaultValues
    },
    actions: {
      replace: handleReplace,
      open: handleOpen,
      close: onCustomBreakdownFormHide,
      add: handleAdd,
      edit: handleEdit,
      apply: handleApply,
      saveAsGlobal: handleSaveAsGlobal
    }
  };
};
