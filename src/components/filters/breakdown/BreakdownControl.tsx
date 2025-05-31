import { useFlag } from '@unleash/nextjs';
import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useDragAndDrop } from 'react-aria-components';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { PREDEFINED_BREAKDOWN_SUGGESTIONS } from '#/packages/custom-dimension/components/InlineForm/constants';
import { useCustomDimensionBuilder } from '#/packages/custom-dimension/hooks/useCustomDimensionBuilder';
import { useCustomBreakdownQuery } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { useNamingBreakdownQueries } from '#/packages/custom-dimension/queries/useNamingBreakdownQueries';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { IMenuItem, Skeleton, classNames, useChips, useImmediateItemState } from '#/packages/ui';
import { NAMING_CONVENTION_TAG_LABELS } from '#/src/app/(dashboard)/adgen/adNamingTags/enums';
import { BreakdownSelect } from '#/src/components/filters/breakdown/BreakdownSelect';
import { BreakdownsListBox } from '#/src/components/filters/breakdown/BreakdownsListBox';
import { DimensionForm } from '#/src/components/filters/breakdown/DimensionForm';
import styles from '#/src/components/metrics/styles.module.css';

const breakdownButtonProps = {
  'data-userflow-id': 'group-by'
};

const DEFAULT_EXCLUDE = ['currency'];

type BreakdownMenuItem = IMenuItem<Breakdown> & { canEdit?: boolean };

export const BreakdownControl: React.FC<{
  contentItemId: string;
  value?: (Breakdown | Partial<CustomDimension>)[];
  adsAccounts: AdBreakdownModel['adsAccounts'];
  adsAccountIds: AdsAccount['id'][];
  columns: AdBreakdownSpecsColumn[];
  convertToCurrency?: string;
  exclude?: Breakdown[];
  withAdId?: boolean;
  loading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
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
    columns,
    className
  } = props;

  const { data: customDimensions, isLoading: isCustomDimensionsLoading } =
    useCustomBreakdownQuery();

  const customBreakdowns = useMemo(
    () => columns.filter((column) => Boolean(column.customBreakdown)),
    [columns]
  );

  const dimensionsOptions = useDimensionsOptions({
    adsAccounts,
    withAdId,
    exclude
  });

  const [_chipsValue, _onChangeChips] = useImmediateItemState<Breakdown[]>(
    initialValue as Breakdown[],
    initialOnChange
  );

  const {
    value,
    onChange: onChangeChips,
    onReorder,
    onRemove
  } = useChips<Breakdown>({
    options: dimensionsOptions,
    value: _chipsValue as Breakdown[],
    onChange: _onChangeChips
  });

  const valueAsArray = useMemo<IMenuItem<Breakdown>[]>(
    () =>
      ((value && Array.from(value)) || [])
        .map((v) => {
          const option = dimensionsOptions.find((it) => it.id === v);
          const customBreakdownColumn = customBreakdowns?.find((c) => c.propertyName === v);

          return customBreakdownColumn
            ? { id: v, value: v, label: customBreakdownColumn.name, canEdit: true }
            : option
              ? { ...option, id: v }
              : null;
        })
        .filter(Boolean) as IMenuItem<Breakdown>[],
    [value, customBreakdowns, dimensionsOptions]
  );

  const handleFormSubmit = useCallback(
    (
      dimension: Partial<CustomDimension>,
      opts?: { index?: number; prev?: Breakdown; modelFieldsMap?: ModelFieldsMap }
    ) => {
      let nextValue;
      const prev = (opts?.prev || dimension?.propertyName) as Breakdown;

      if (prev && value?.includes(prev)) {
        nextValue = value.map((v) => (v === prev ? dimension : (v as Breakdown)));
      } else {
        nextValue =
          opts?.index === 0
            ? [dimension, ...((value || []).slice(1) as Breakdown[])]
            : [...((value || []) as Breakdown[]), dimension];
      }

      initialOnChange(nextValue, {
        modelFieldsMap: opts?.modelFieldsMap
      });
    },
    [initialOnChange, value]
  );

  const {
    editing,
    primaryCustomBreakdown,
    secondaryEditingBreakdown,
    editingDimensionIdx,
    handleClose,
    handleRemove,
    handleEditPrimaryBreakdown,
    handleEditSecondaryBreakdown,
    handleCreatePrimaryCustomBreakdown,
    handleCreateSecondaryCustomBreakdown,
    handleSaveCustomDimension,
    handleApplyCustomBreakdown,
    handleFullFormSubmit
  } = useCustomDimensionBuilder({
    value: valueAsArray,
    customBreakdowns,
    customDimensions,
    adsAccountIds,
    onRemove,
    onChange: handleFormSubmit
  });

  const onChange = useCallback(
    (props) => {
      onChangeChips(props);
      handleClose();
    },
    [handleClose, onChangeChips]
  );

  const breakdownListBoxItems = useMemo<BreakdownMenuItem[]>(
    () =>
      [
        ...(valueAsArray?.slice(1) || []),
        secondaryEditingBreakdown &&
          !secondaryEditingBreakdown.id &&
          !value?.includes(secondaryEditingBreakdown.propertyName as Breakdown) &&
          ({
            id: secondaryEditingBreakdown.propertyName || 'custom',
            label: secondaryEditingBreakdown.name || 'Custom breakdown',
            canEdit: true
          } as IMenuItem<Breakdown>)
      ].filter(Boolean) as BreakdownMenuItem[],
    [value, valueAsArray, secondaryEditingBreakdown]
  );

  const selectedKeys = useMemo<Breakdown[]>(
    () =>
      [breakdownListBoxItems?.[editingDimensionIdx - 1]]
        .filter(Boolean)
        .map((v) => v.id) as Breakdown[],
    [breakdownListBoxItems, editingDimensionIdx]
  );

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => {
        return { 'text/plain': key as string };
      }),
    onReorder(e) {
      onReorder(e.target.key as Breakdown, e.keys as Set<Breakdown>, e.target.dropPosition);
    }
  });

  const withAISuggestions =
    useFlag('report.breakdown.create.aiSuggestions') &&
    adsAccounts?.every((acc) => Boolean(acc.lastSync));

  const { subscription } = useSubscription();

  const [ready, setReady] = useState(false);
  const [preload, setPreload] = useState(false);
  useEffect(() => {
    const timeOut = setTimeout(() => setReady(!loading), 1000);
    return () => clearTimeout(timeOut);
  }, [loading]);

  const [suggestionsWasShown, setSuggestionsWasShown] = useState(false);

  const finalWithSuggestions = ready && withAISuggestions;

  useNamingBreakdownQueries({
    adsAccounts,
    tags: useMemo(
      () =>
        PREDEFINED_BREAKDOWN_SUGGESTIONS.filter(
          (tag) =>
            !columns.some(
              (col) => col.propertyName === tag || col.name === NAMING_CONVENTION_TAG_LABELS[tag]
            )
        ),
      [columns]
    ),
    enabled: !disabled && ready && withAISuggestions && (subscription?.paid || Boolean(editing)),
    chunkSize: 1,
    count: preload ? 4 : 1,
    preloadCount: 0,
    dependencies: [editing]
  });

  const handleSelectOpen = useCallback(() => {
    preload || setPreload(true);
  }, []);

  useEffect(() => {
    setSuggestionsWasShown(false);
  }, [adsAccountIds]);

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
            customBreakdown={primaryCustomBreakdown}
            selectionMode={'single'}
            isEdit={editingDimensionIdx === 0}
            isStatic={Boolean(disabled)}
            onOpenChange={handleSelectOpen}
            adsAccounts={adsAccounts}
            buttonProps={breakdownButtonProps}
            onChange={onChange}
            onEdit={primaryCustomBreakdown ? handleEditPrimaryBreakdown : undefined}
            onCreateBreakdown={handleCreatePrimaryCustomBreakdown}
          />
        )}

        {loading || (breakdownListBoxItems.length && isCustomDimensionsLoading) ? (
          breakdownListBoxItems?.length ? (
            <div className={'flex gap-2 flex-wrap items-center'}>
              {new Array(breakdownListBoxItems.length || 0).fill('').map((v, i) => (
                <Skeleton key={i} size={'sm'} width={'96px'} />
              ))}
            </div>
          ) : null
        ) : (
          <BreakdownsListBox
            aria-label='Secondary breakdowns'
            items={breakdownListBoxItems}
            dragAndDropHooks={dragAndDropHooks}
            selectedKeys={selectedKeys}
            readOnly={readOnly}
            onEdit={handleEditSecondaryBreakdown}
            onRemove={handleRemove}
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
            customBreakdown={secondaryEditingBreakdown}
            adsAccounts={adsAccounts}
            selectionMode={'multiple'}
            buttonProps={breakdownButtonProps}
            isStatic={Boolean(disabled)}
            onChange={onChange}
            onOpenChange={handleSelectOpen}
            onCreateBreakdown={handleCreateSecondaryCustomBreakdown}
          />
        )}
      </div>

      <div>
        <AnimatePresence>
          {editing ? (
            <motion.div
              key={editing.propertyName || 'custom'}
              className={'overflow-hidden'}
              initial={{ height: 0, opacity: 0 }}
              exit={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
            >
              <DimensionForm
                columns={columns}
                customDimension={editing}
                contentItemId={contentItemId}
                adsAccounts={adsAccounts}
                convertToCurrency={convertToCurrency}
                withSuggestions={finalWithSuggestions}
                onClose={handleClose}
                onCustomBreakdownSubmit={handleApplyCustomBreakdown}
                onCustomDimensionSubmit={handleSaveCustomDimension}
                onDimensionSubmit={handleFullFormSubmit}
                suggestionsWasShown={suggestionsWasShown}
                setSuggestionsWasShown={setSuggestionsWasShown}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
});
