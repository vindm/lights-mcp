import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { ResearchEffort } from '#/packages/ai-copilot/types';
import { IMenuItem, Select, SelectProps, firstLetterUp } from '#/packages/ui';

const effortOptions: IMenuItem[] = [
  ResearchEffort.HIGH,
  ResearchEffort.MEDIUM,
  ResearchEffort.LOW,
  ResearchEffort.MINIMAL
].map((key) => ({
  id: key,
  label: firstLetterUp(key),
  selectedLabel: `${firstLetterUp(key)} effort`
}));

export const EffortSelector = (props: Partial<SelectProps>) => {
  return (
    <Select
      options={effortOptions}
      useButtonWidth
      label={'Effort:'}
      icon={MagnifyingGlassIcon}
      // label={`${firstLetterUp(props.value)} effort`}
      {...props}
    />
  );
};
