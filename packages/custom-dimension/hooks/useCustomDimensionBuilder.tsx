import { useQueryClient } from '@tanstack/react-query';
import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FieldValues } from 'react-hook-form';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import {
  buildCompareDimensionDescription,
  buildCompareDimensionName,
  buildCustomDimensionPropertyName
} from '#/packages/custom-dimension/components/InlineForm/utils';
import {
  useCreateCustomBreakdownMutation,
  useUpdateCustomBreakdownMutation
} from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import {
  CustomBreakdown,
  CustomDimension,
  CustomDimensionType
} from '#/packages/custom-dimension/types/CustomDimension';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { getModelFieldsQueryKey } from '#/packages/model-field/queries/useModelFieldsQuery';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import {
  addModelFieldIntoQueryCache,
  setModelFieldIntoQueryCache
} from '#/packages/model-field/utils/cache/cache';
import { useUpdateDimension } from './useUpdateDimension';

const useCustomDimensionFormSubmit = (props) => {
  const { adsAccountIds, onUpdated, onCreated } = props;

  const analytics = useAnalytics();
  const queryClient = useQueryClient();

  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();
  const createCustomBreakdown = useCreateCustomBreakdownMutation();

  const saveHandler = useCallback(
    async (form: FieldValues) => {
      let res: CustomDimension;

      if (form.id) {
        res = await updateCustomBreakdown.mutateAsync(form as CustomDimension);
        onUpdated?.(res, {
          modelFieldsMap: setModelFieldIntoQueryCache(
            queryClient,
            getModelFieldsQueryKey(adsAccountIds),
            res
          )
        });
        analytics.track('customMetric.update');
        analytics.track('report.custom-breakdown.save.submit', {
          type: 'update'
        });
      } else {
        res = await createCustomBreakdown.mutateAsync(form as CustomDimension);

        onCreated?.(res, {
          modelFieldsMap: addModelFieldIntoQueryCache(
            queryClient,
            getModelFieldsQueryKey(adsAccountIds),
            res
          )?.map
        });
        analytics.track('customMetric.create');
        analytics.track('report.custom-breakdown.save.submit', {
          type: 'create'
        });
      }

      return res;
    },
    [
      analytics,
      updateCustomBreakdown,
      createCustomBreakdown,
      onCreated,
      onUpdated,
      adsAccountIds,
      queryClient
    ]
  );

  return saveHandler;
};

export const useCustomDimensionBuilder = (props: {
  value: CustomBreakdown[];
  adsAccountIds: AdsAccount['id'][];
  customBreakdowns?: AdBreakdownSpecsColumn[];
  customDimensions?: CustomDimension[];
  onRemove: (value: Breakdown) => void;
  onChange: (
    value: Partial<CustomDimension>,
    opts?: { prev?: CustomDimension['propertyName']; modelFieldsMap?: ModelFieldsMap }
  ) => void;
}) => {
  const { value, adsAccountIds, customBreakdowns, customDimensions, onChange, onRemove } = props;
  const analytics = useAnalytics();

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isComparativeReport = searchParams.get('builder') === '1' && pathname.includes('draft');

  const [primaryEditingBreakdown, setPrimaryEditingBreakdown] =
    useState<Partial<CustomDimension> | null>(null);

  const [secondaryEditingBreakdown, setSecondaryEditingBreakdown] =
    useState<Partial<CustomDimension> | null>(null);

  const [editingDimensionIdx, _setEditingDimensionIdx] = useState<number>(-1);

  const setEditingDimensionIdx = useCallback(
    (idx: number) => {
      if (idx === -1) {
        setPrimaryEditingBreakdown(null);
        setSecondaryEditingBreakdown(null);
      } else if (idx === 0) {
        setSecondaryEditingBreakdown(null);
      } else {
        setPrimaryEditingBreakdown(null);
      }
      _setEditingDimensionIdx(idx);
    },
    [_setEditingDimensionIdx, setSecondaryEditingBreakdown, setPrimaryEditingBreakdown]
  );

  const handleClose = useCallback(() => {
    setEditingDimensionIdx(-1);
  }, [setEditingDimensionIdx]);

  const handleAdd = useCallback(
    (idx: number, value?: Partial<CustomDimension>) => {
      const breakdown = idx === 0 ? primaryEditingBreakdown : secondaryEditingBreakdown;
      const setBreakdown = idx === 0 ? setPrimaryEditingBreakdown : setSecondaryEditingBreakdown;

      analytics.track('report.custom-breakdown.add', {
        primary: idx === 0
      });

      if (!breakdown || value?.propertyName !== breakdown.propertyName) {
        setBreakdown((prev) => {
          return (
            value ||
            prev || {
              name: '',
              propertyName: '',
              description: '',
              expressions: []
            }
          );
        });
      }
      if (editingDimensionIdx !== idx) {
        setEditingDimensionIdx(idx);
      }
    },
    [
      editingDimensionIdx,
      primaryEditingBreakdown,
      secondaryEditingBreakdown,
      setEditingDimensionIdx,
      setPrimaryEditingBreakdown,
      setSecondaryEditingBreakdown
    ]
  );

  const handleUpdate = useCallback(
    (
      dimension: Partial<CustomDimension>,
      opts: {
        prev?: CustomDimension['propertyName'];
        modelFieldsMap?: ModelFieldsMap;
        index?: number;
      }
    ) => {
      onChange(dimension, opts);
      handleClose();
    },
    [onChange, handleClose]
  );

  const handleRemove = useCallback(
    (value: Breakdown | 'custom') => {
      analytics.track('report.custom-breakdown.remove', {
        propertyName: value
      });

      if (
        value === 'custom' ||
        primaryEditingBreakdown?.propertyName === value ||
        secondaryEditingBreakdown?.propertyName === value
      ) {
        handleClose();
      } else {
        onRemove(value);
      }
    },
    [onRemove, handleClose, primaryEditingBreakdown, secondaryEditingBreakdown]
  );

  const handleEdit = useCallback(
    (idx: number) => {
      analytics.track('report.custom-breakdown.edit', {
        primary: idx === 0
      });

      if (editingDimensionIdx === idx) {
        handleClose();
      } else {
        setEditingDimensionIdx(idx);
      }
    },
    [editingDimensionIdx, handleClose, setEditingDimensionIdx]
  );

  const handleSaveCustomDimension = useUpdateDimension({
    onSuccess: handleUpdate
  });

  const handleFullFormSubmit = useCustomDimensionFormSubmit({
    adsAccountIds,
    onCreated: useCallback(
      (res: CustomDimension, ctx?: { modelFieldsMap: ModelFieldsMap }) => {
        const prev =
          (editingDimensionIdx === 0 && primaryEditingBreakdown?.propertyName) ||
          value[editingDimensionIdx]?.id ||
          value[editingDimensionIdx]?.propertyName;

        onChange(res, {
          prev,
          ...(ctx || {})
        });
        handleClose();
      },
      [value, editingDimensionIdx, primaryEditingBreakdown, onChange, handleClose]
    ),
    onUpdated: useCallback(
      (res: CustomDimension, ctx?: { modelFieldsMap: ModelFieldsMap }) => {
        const prev =
          (editingDimensionIdx === 0 && primaryEditingBreakdown?.propertyName) ||
          value[editingDimensionIdx]?.id ||
          value[editingDimensionIdx]?.propertyName;

        onChange(res, {
          prev,
          ...(ctx || {})
        });
      },
      [value, editingDimensionIdx, primaryEditingBreakdown, onChange]
    )
  });

  const handleApplyCustomBreakdown = useCallback(
    (form: Partial<CustomDimension>) => {
      const name = buildCompareDimensionName(form);
      const finalForm = {
        ...form,
        propertyName: (form.propertyName as Breakdown) || buildCustomDimensionPropertyName(name),
        name: !form.name || form.name?.includes(' vs. ') ? name : form.name,
        description: buildCompareDimensionDescription(form),
        breakdownType: CustomDimensionType.SIMPLIFIED_EXPRESSION,
        expressions:
          form.expressions?.map((exp) => ({
            ...exp,
            type: CustomDimensionType.SIMPLIFIED_EXPRESSION
          })) || []
      };

      analytics.track('report.custom-breakdown.submit', {
        aiGenerated: finalForm.propertyName.startsWith('customAi'),
        propertyName: finalForm.propertyName,
        name: finalForm.propertyName,
        index: editingDimensionIdx,
        primary: editingDimensionIdx === 0
      });

      handleUpdate(finalForm, { index: editingDimensionIdx });
    },
    [handleUpdate, editingDimensionIdx]
  );

  const editingCustomDimension = customDimensions?.find(
    (b) => b.propertyName === value?.[editingDimensionIdx]?.id
  );
  const editingCustomBreakdown = useMemo(() => {
    const d = customBreakdowns?.find((b) => b.propertyName === value?.[editingDimensionIdx]?.id);

    return breakdownToDimension(d);
  }, [customBreakdowns, value, editingDimensionIdx]);

  const editing =
    editingDimensionIdx > -1
      ? (editingDimensionIdx === 0 ? primaryEditingBreakdown : secondaryEditingBreakdown) ||
        editingCustomBreakdown ||
        editingCustomDimension
      : null;

  const primaryCustomBreakdown =
    primaryEditingBreakdown ||
    breakdownToDimension(customBreakdowns?.find((br) => br.propertyName === value?.[0]?.id));

  const handleEditPrimaryBreakdown = useCallback(() => handleEdit(0), [handleEdit]);
  const handleEditSecondaryBreakdown = useCallback((idx: number) => handleEdit(idx), [handleEdit]);

  const handleCreatePrimaryCustomBreakdown = useCallback(
    (dimension?: Partial<CustomDimension>) => handleAdd(0, dimension),
    [handleAdd]
  );
  const handleCreateSecondaryCustomBreakdown = useCallback(
    (dimension?: Partial<CustomDimension>) => handleAdd(value.length, dimension),
    [handleAdd, value.length]
  );

  useEffect(() => {
    if (isComparativeReport) {
      handleCreatePrimaryCustomBreakdown();
    }
  }, [isComparativeReport]);

  return {
    editing,
    primaryCustomBreakdown,
    primaryEditingBreakdown,
    secondaryEditingBreakdown,
    editingDimensionIdx,
    handleEdit,
    handleRemove,
    handleClose,
    handleEditPrimaryBreakdown,
    handleEditSecondaryBreakdown,
    handleCreatePrimaryCustomBreakdown,
    handleCreateSecondaryCustomBreakdown,
    handleSaveCustomDimension,
    handleApplyCustomBreakdown,
    handleFullFormSubmit
  };
};

const breakdownToDimension = (d) => {
  return d
    ? {
        name: d.name,
        propertyName: d.propertyName,
        expressions: d.customBreakdown || []
      }
    : null;
};
