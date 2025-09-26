import React, { useCallback, useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { DimensionForm as FullDimensionForm } from '#/packages/custom-dimension/components/DimensionForm';
import {
  buildCompareDimensionName,
  buildCustomDimensionPropertyName
} from '#/packages/custom-dimension/components/InlineForm/utils';
import {
  CustomDimension,
  CustomDimensionType
} from '#/packages/custom-dimension/types/CustomDimension';
import { ButtonProps, Modal } from '#/packages/ui';

export const SaveDimensionButton: React.FC<
  Omit<ButtonProps, 'value'> & {
    value?: Partial<CustomDimension> | undefined;
    adAccountIds: AdsAccount['id'][];
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (dimension: CustomDimension) => void;
  }
> = (props) => {
  const { value, adAccountIds, onSubmit, isOpen, onClose } = props;

  const fullDimension = useMemo(() => {
    if (!value) {
      return value;
    }

    const name = buildCompareDimensionName(value);

    return {
      ...value,
      name: value.name || name,
      propertyName: value.propertyName || buildCustomDimensionPropertyName(name),
      expressions: (value.expressions || []).map((exp) => ({
        ...exp,
        rules: exp.rules?.map((rule) => ({
          ...rule,
          adAccountIds
        }))
      })),
      breakdownType: CustomDimensionType.GROUP_EXPRESSION
    };
  }, [value, adAccountIds]);

  const handleSubmit = useCallback(
    async (...args) => {
      await onSubmit(...args);
      onClose();
    },
    [onSubmit, onClose]
  );

  return (
    <Modal size={'3xl'} title={'Create custom breakdown'} show={isOpen} onClose={onClose}>
      <FullDimensionForm
        key={fullDimension?.propertyName}
        value={fullDimension}
        onSubmit={handleSubmit}
        mode={value?.propertyName ? 'edit' : 'create'}
      />
    </Modal>
  );
};
