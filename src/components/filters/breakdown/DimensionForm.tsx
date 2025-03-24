import { ArrowsPointingInIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { FieldValues } from 'react-hook-form';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { Button, Modal } from '#/packages/ui';
import { DimensionForm as FullDimensionForm } from '#/src/components/CustomDimension/DimensionForm';
import { InlineDimensionForm } from '#/src/components/CustomDimension/InlineForm/InlineDimensionForm';
import {
  useCustomBreakdownQuery,
  useUpdateCustomBreakdownMutation
} from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import { CustomDimension } from '#/src/types/CustomDimension';

type DimensionFormProps = {
  contentItemId: string;
  withSuggestions?: boolean;
  adsAccountIds: AdsAccount['id'][];
  convertToCurrency?: string;
  suggestedDimensions?: Partial<CustomDimension>[];
  customDimension?: Partial<CustomDimension>;
  onClose: () => void;
  onChange: (value: Partial<CustomDimension>) => void;
  onCreateSubmit: (value: Partial<CustomDimension>) => void | Promise<void>;
  onUpdateSubmit: (value: Partial<CustomDimension>) => void | Promise<void>;

  // onSubmit: (form: Partial<CustomDimension>) => Promise<CustomDimension | undefined>
};

export const DimensionForm = memo<DimensionFormProps>((props) => {
  const {
    withSuggestions,
    customDimension,
    adsAccountIds,
    convertToCurrency,
    contentItemId,
    onClose,
    onChange,
    onCreateSubmit,
    onUpdateSubmit
  } = props;

  const analytics = useAnalytics();

  const [addModal, setAddModal] = useState(false);
  const { data: customBreakdowns } = useCustomBreakdownQuery();
  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();

  const invalidNames = useMemo(
    () => customBreakdowns?.map((dimension) => dimension.name.toLowerCase().trim()),
    [customBreakdowns]
  );

  const saveHandler = useCallback(
    async (form: FieldValues) => {
      const res = await updateCustomBreakdown.mutateAsync(form as CustomDimension);
      analytics.track('customMetric.update');

      return res;
    },
    [updateCustomBreakdown, analytics]
  );

  return (
    <motion.div
      className={'overflow-hidden'}
      initial={{ height: 0, opacity: 0 }}
      exit={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
    >
      <div className={'p-2 bg-neutral-50 border border-neutral-50 rounded overflow-hidden'}>
        <div className={'px-2 flex gap-2 justify-between items-center'}>
          <h3 className={'text-sm my-3'}>Compare custom groups</h3>
          <div className={'flex gap-2 items-center'}>
            <DialogTrigger onOpenChange={setAddModal} isOpen={addModal}>
              <Button weight={'solid'} color={'neutral'} className={'bg-black/5'}>
                Save custom groups
              </Button>
              <Modal size={'4xl'} title={'Create custom dimension'}>
                <FullDimensionForm value={customDimension} onSubmit={saveHandler} mode={'create'} />
              </Modal>
            </DialogTrigger>
            <Button
              className={'bg-black/5'}
              color={'neutral'}
              weight={'solid'}
              icon={ArrowsPointingInIcon}
              tip={{ content: 'Minimize' }}
              onClick={onClose}
            />
          </div>
        </div>

        {customDimension?.id ? (
          <InlineDimensionForm
            value={customDimension}
            adAccountIds={adsAccountIds}
            convertToCurrency={convertToCurrency}
            contentItemId={contentItemId}
            invalidNames={invalidNames}
            onSubmit={onUpdateSubmit}
          />
        ) : (
          <InlineDimensionForm
            value={customDimension}
            adAccountIds={adsAccountIds}
            convertToCurrency={convertToCurrency}
            contentItemId={contentItemId}
            invalidNames={invalidNames}
            onSubmit={onCreateSubmit}
          />
        )}
      </div>
    </motion.div>
  );
});
