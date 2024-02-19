import React from 'react';
import { FormField, TextInput } from '#/packages/ui';
import { RemoveFieldButton } from '../RemoveFieldButton';
import { DimensionValueContainer } from './DimensionValueContainer';
import { DimensionValueRule } from './DimensionValueRule';

function ExpressionTooltip() {
  return (
    <p className={'leading-5'}>
      Define in SQL what you want to extract. (We are using Snowflake SQL syntax)
      <br />
      <br />
      Parameters you can use are: <b>#adName</b>, <b>#adsetName</b> and <b>#campaignName</b> and{' '}
      <b>all custom dimensions</b> you have defined.
      <br />
      <br />
      Here are some useful functions:
      <ul className='list-disc list-inside'>
        <li>
          <b>SPLIT_PART(#parameter, deliminator, segmentNumber):</b> Returns the nth occurrence of a
          segment of a string divided around a specified character/string. n starts from 0. E.g.
          SPLIT_PART(#adName, '_', 3){' '}
        </li>
        <li>
          <b>CONCAT(string1, string2, string3):</b> Returns the concatenation of strings. E.g.
          CONCAT(#dimension1, #dimension2). stringN)
        </li>
      </ul>
    </p>
  );
}

export function DimensionValueExtraction(props) {
  const { control, index, errors, referenceValue, register, watch, remove } = props;

  const watchedName = watch(`expressions.${index}.expression`);

  return (
    <DimensionValueContainer id={watchedName} referenceValue={referenceValue}>
      <FormField
        id={'expressions'}
        label={'Value Extractor'}
        helpText={<ExpressionTooltip />}
        action={
          <RemoveFieldButton
            onClick={() => remove(index)}
            className={'sm:opacity-0 group-hover:opacity-100'}
            tip={{ content: 'Remove value', place: 'left' }}
          />
        }
        errors={[
          errors.expressions?.[index]?.expression && 'Please type in a value extractor expression'
        ]}
      >
        <TextInput
          size='small'
          id='name'
          placeholder={`E.g. SPLIT_PART(#adName, '-', 4 )`}
          //invalid={Boolean(errors.groupName)}
          aria-invalid='true'
          aria-describedby='email-error'
          autoFocus={referenceValue && referenceValue === watchedName}
          {...register(`expressions.${index}.expression`, { required: true })}
        />
      </FormField>

      <FormField label='Rule' id={'rule'}>
        <DimensionValueRule
          key={`expressions.${index}.rule`}
          name={`expressions.${index}.rule`}
          index={0}
          watch={watch}
          control={control}
        />
      </FormField>
    </DimensionValueContainer>
  );
}
