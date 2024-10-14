import React from 'react';
import { FormField, TextInput } from '#/packages/ui';
import { FormulaText } from '#/src/components/Formula';
import { DimensionValueContainer } from './DimensionValueContainer';
import { DimensionValueRule } from './DimensionValueRule';
import { RemoveFieldButton } from '../RemoveFieldButton';

const valueErrors = {
  required: 'Please type in an extractor expression',
  unique: 'Expression must be unique'
};

export function DimensionValueExtraction(props) {
  const {
    control,
    index,
    errors,
    invalidNames,
    referenceValue,
    register,
    watch,
    remove,
    setValue,
    resetField
  } = props;

  const watchedName = watch(`expressions.${index}.expression`);

  return (
    <DimensionValueContainer
      id={watchedName}
      referenceValue={referenceValue}
      data-testid='dimension-value-extraction'
    >
      <FormField
        id={'expressions'}
        label={'Value Extractor'}
        helpText={<ExtractionValueTip />}
        action={
          <RemoveFieldButton
            aria-label={`Remove value ${index}`}
            onClick={() => remove(index)}
            className={'sm:opacity-0 group-hover:opacity-100'}
            tip={{ content: 'Remove value', place: 'left' }}
          />
        }
        errors={[valueErrors[errors.expressions?.[index]?.expression?.type]]}
      >
        <TextInput
          size='small'
          aria-label={`expressions.${index}.expression`}
          id={`expressions.${index}.expression`}
          placeholder={`E.g. SPLIT_PART(#adName, '-', 4 )`}
          invalid={Boolean(errors.expressions?.[index]?.expression)}
          autoFocus={referenceValue && referenceValue === watchedName}
          {...register(`expressions.${index}.expression`, {
            required: true,
            validate: {
              unique: (value) => !invalidNames.includes(value?.toLowerCase().trim() || '')
            }
          })}
        />
      </FormField>

      <FormField
        label='Rule'
        id={'rule'}
        helpText={<ExtractionRuleTip />}
        errors={[errors.expressions?.[index]?.rule && 'Please choose channel and filters']}
      >
        <DimensionValueRule
          key={`expressions.${index}.rule`}
          name={`expressions.${index}.rule`}
          required={false}
          index={0}
          watch={watch}
          control={control}
          setValue={setValue}
          resetField={resetField}
        />
      </FormField>
    </DimensionValueContainer>
  );
}

const ExtractionValueTip = () => {
  return (
    <div className={'space-y-1'}>
      <span className={'font-semibold'}>Value Extractor</span>
      <p>
        Define a Snowflake SQL formula to automatically retrieve dimension values from naming
        conventions.
      </p>
      <p>
        You can utilize parameters such as <FormulaText>#adName</FormulaText>,{' '}
        <FormulaText>#adsetName</FormulaText>, <FormulaText>#campaignName</FormulaText>, and all
        custom dimensions you have defined.
      </p>
      <br />
      <p>
        Here are some useful functions:
        <ul className='list-disc list-inside'>
          <li>
            <FormulaText>SPLIT_PART(#parameter, deliminator, segmentNumber)</FormulaText> - returns
            the nth occurrence of a segment of a string divided around a specified character/string.
            n starts from 0.
          </li>
          <li>
            <FormulaText>CONCAT(string1, string2, string3)</FormulaText> - returns the concatenation
            of strings. <br />
          </li>
        </ul>
      </p>
    </div>
  );
};

const ExtractionRuleTip = () => (
  <div className={'space-y-1'}>
    <span className={'font-semibold'}>Rules</span>
    <p>
      Define grouping rules by selecting the advertisement channel and applying specific filters.
    </p>
    <p>Ads meeting these rules will be used as the basis for extracting dimension values.</p>
  </div>
);
