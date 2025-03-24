import { useFlag } from '@unleash/nextjs';
import { AnimatePresence } from 'framer-motion';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Key, useDragAndDrop } from 'react-aria-components';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Skeleton, classNames } from '#/packages/ui';
import { useCustomBreakdownQuery } from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import { BreakdownSelect } from '#/src/components/filters/breakdown/BreakdownSelect';
import { BreakdownsListBox } from '#/src/components/filters/breakdown/BreakdownsListBox';
import { DimensionForm } from '#/src/components/filters/breakdown/DimensionForm';
import { useCustomDimensionBuilder } from '#/src/components/filters/breakdown/useCustomDimensionBuilder';
import { useChips } from '#/src/components/metrics/MetricsTags';
import styles from '#/src/components/metrics/styles.module.css';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { CustomDimension } from '#/src/types/CustomDimension';

const breakdownButtonProps = {
  'data-userflow-id': 'group-by',
  'data-testid': 'select-breakdown-dropdown'
};

const DEFAULT_EXCLUDE = ['currency'];

export const BreakdownControl: React.FC<{
  contentItemId: string;
  value?: (Breakdown | Partial<CustomDimension>)[];
  adsAccounts: AdBreakdownModel['adsAccounts'];
  adsAccountIds: AdsAccount['id'][];
  convertToCurrency?: string;
  exclude?: Breakdown[];
  withAdId?: boolean;
  loading?: boolean;
  disabled?: boolean;
  onChange: (
    breakdowns: (Breakdown | Partial<CustomDimension>)[],
    context?: {
      modelFieldsMap?: ModelFieldsMap;
    }
  ) => void;
}> = memo((props) => {
  const {
    disabled,
    loading = false,
    value: initialValue,
    onChange: initialOnChange,
    adsAccountIds,
    adsAccounts,
    withAdId,
    exclude = DEFAULT_EXCLUDE,
    convertToCurrency,
    contentItemId,
    readOnly = false,
    className
  } = props;

  const { data: customBreakdowns, isLoading: isCustomBreakdownsLoading } =
    useCustomBreakdownQuery();

  const withAISuggestions = useFlag('report.breakdown.create.aiSuggestions');

  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timeOut = setTimeout(() => setReady(true), 1000);
    return () => clearTimeout(timeOut);
  }, []);

  const dimensionsOptions = useDimensionsOptions({
    adsAccounts,
    withAdId,
    exclude
  });

  const [dimensionByKey] = useState(
    () =>
      new Map<string, Breakdown | Partial<CustomDimension> | undefined>(
        initialValue?.map((val) => [typeof val === 'string' ? val : val.propertyName, val])
      )
  );

  const {
    value: keys,
    valueAsArray,
    onChange,
    onReorder,
    onRemove
  } = useChips({
    options: dimensionsOptions,
    value: useMemo(
      () => initialValue?.map((val) => (typeof val === 'string' ? val : val.propertyName)),
      [initialValue]
    ),
    onChange: useCallback(
      (value: Set<Key>) => {
        initialOnChange(
          Array.from(value).map((key) => {
            return key as Breakdown;
          })
        );
      },
      [initialOnChange]
    )
  });

  const value = useMemo(() => {
    return (
      keys ||
      ((keys?.map((key) => dimensionByKey.get(key as string)) || []).filter(Boolean) as (
        | Breakdown
        | Partial<CustomDimension>
      )[])
    );
  }, [keys, dimensionByKey]);

  const handleDimensionUpdate = useCallback(
    (dimension: Partial<CustomDimension>) => {
      if (dimension.id) {
        const nextValue = value.map((v) =>
          (
            typeof v === 'string'
              ? v === dimension.propertyName
              : v.propertyName === dimension.propertyName
          )
            ? dimension
            : v
        );
        initialOnChange(nextValue);
      }
    },
    [initialOnChange, value]
  );

  const {
    customDimension,
    customDimensionFormShown,
    setCustomDimension,
    setCustomDimensionFormShown,
    handleAdd,
    handleCreate,
    handleUpdate
  } = useCustomDimensionBuilder({
    adsAccountIds,
    value,
    onChange: handleDimensionUpdate
  });

  const onEdit = useCallback(
    (value: Partial<CustomDimension>) => {
      const item = customBreakdowns?.find((dimension) => dimension.propertyName === value) || null;

      if (customDimension?.propertyName === value && customDimensionFormShown) {
        setCustomDimensionFormShown(false);
      } else {
        setCustomDimension(item);
        setCustomDimensionFormShown(true);
      }
    },
    [
      customBreakdowns,
      customDimension,
      customDimensionFormShown,
      setCustomDimension,
      setCustomDimensionFormShown
    ]
  );

  const secondaryBreakdowns = useMemo(
    () =>
      [
        ...(valueAsArray?.slice(1) || []),
        customDimension &&
          !customDimension.id && {
            value: customDimension.propertyName || 'custom',
            label: customDimension.name || 'Custom groups',
            canEdit: true
          }
      ]
        .filter(Boolean)
        .map((it) => ({
          ...it,
          canEdit:
            it.canEdit || customBreakdowns?.some((breakdown) => breakdown.propertyName === it.value)
        }))
        .map((it) => ({
          ...it,
          onClick: it.canEdit ? () => onEdit(it.value) : undefined
        })),
    [valueAsArray, customDimension, customBreakdowns, onEdit]
  );

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => {
        return { 'text/plain': key as string };
      }),
    onReorder(e) {
      onReorder(e.target.key, e.keys, e.target.dropPosition);
    }
  });

  return (
    <div className={'flex flex-col gap-2 w-full'}>
      <div className={classNames('flex flex-wrap gap-2', className, styles.listBox)}>
        {loading ? (
          <Skeleton active={loading} width={'162px'} size={'sm'}></Skeleton>
        ) : (
          <BreakdownSelect
            index={0}
            value={value}
            prefix={'Group by:'}
            options={dimensionsOptions}
            selectionMode={'single'}
            isStatic={Boolean(disabled)}
            adsAccounts={adsAccounts}
            onChange={onChange}
            onAddDimension={handleAdd}
            buttonProps={breakdownButtonProps}
          />
        )}

        {loading || isCustomBreakdownsLoading ? (
          <div className={'flex gap-2 flex-wrap items-center'}>
            {new Array(secondaryBreakdowns.length || 3).fill('').map((v, i) => (
              <Skeleton key={i} size={'sm'} width={'96px'} />
            ))}
          </div>
        ) : (
          <BreakdownsListBox
            aria-label='Secondary breakdowns'
            items={secondaryBreakdowns as { value: string; label: string }[]}
            dragAndDropHooks={dragAndDropHooks}
            selectedKeys={[
              customDimensionFormShown &&
                customDimension &&
                (customDimension?.propertyName || 'custom')
            ].filter(Boolean)}
            readOnly={readOnly}
            onEdit={onEdit}
            onRemove={onRemove}
            operator={<span className={'text-xs font-medium text-gray-500'}> and </span>}
          />
        )}

        {disabled || readOnly ? null : loading ? (
          <Skeleton active={loading} width={'162px'} size={'sm'}></Skeleton>
        ) : (
          <BreakdownSelect
            size={'sm'}
            color={'white'}
            weight={'ghost'}
            value={value}
            options={dimensionsOptions}
            selectionMode={'multiple'}
            isStatic={Boolean(disabled)}
            adsAccounts={adsAccounts}
            onChange={onChange}
            onAddDimension={handleAdd}
            buttonProps={breakdownButtonProps}
          />
        )}
      </div>

      <AnimatePresence>
        {customDimensionFormShown && customDimension ? (
          <DimensionForm
            key={customDimension.name}
            customDimension={customDimension}
            contentItemId={contentItemId}
            adsAccountIds={adsAccountIds}
            convertToCurrency={convertToCurrency}
            withSuggestions={ready && withAISuggestions}
            onCreateSubmit={handleCreate}
            onUpdateSubmit={handleUpdate}
            onChange={(value) => {
              setCustomDimensionFormShown(false);
              setCustomDimension(value);
            }}
            onClose={() => setCustomDimensionFormShown(false)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
});
