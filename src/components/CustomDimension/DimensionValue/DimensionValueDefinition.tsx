import React, { useEffect, useRef } from 'react';
import { useFieldArray } from 'react-hook-form';
import { FormField, TextInput } from '#/packages/ui';
import { RemoveFieldButton } from '../RemoveFieldButton';
import { AddRuleButton, DimensionValueRule } from './DimensionValueRule';
import { DimensionValueContainer } from './DimensionValueContainer';

export function DimensionValueDefinition(props) {
  const { control, index, errors, referenceValue, register, watch, remove } = props;

  const {
    fields,
    append,
    remove: removeRule
  } = useFieldArray({
    control,
    name: `expressions.${index}.rules`
  });

  const watchedName = watch(`expressions.${index}.groupName`);

  const defaultRule = {
    // adAccountId: workspace?.adsAccount?.[0]?.id
  };

  return (
    <DimensionValueContainer id={watchedName} referenceValue={referenceValue}>
      <FormField
        id={'groupName'}
        label={'Value'}
        helpText={
          'The name of the group. All ads that matches any of the rules you define will be in this group.'
        }
        action={
          <RemoveFieldButton
            onClick={() => remove()}
            className={'sm:opacity-0 group-hover:opacity-100'}
            tip={{ content: 'Remove value', place: 'left' }}
          />
        }
        errors={[errors.expressions?.[index]?.groupName && 'Please type in a value']}
      >
        <TextInput
          size='small'
          id='name'
          placeholder='E.g. Iteration 1'
          //invalid={Boolean(errors.groupName)}
          aria-invalid='true'
          aria-describedby='email-error'
          autoFocus={referenceValue && referenceValue === watchedName}
          {...register(`expressions.${index}.groupName`, { required: true })}
        />
      </FormField>

      <FormField
        label='Rules'
        id={'rules'}
        action={<AddRuleButton onClick={() => append(defaultRule)} />}
      >
        <div>
          {fields.map((it, ruleIndex) => {
            return (
              <FormField
                key={`expressions.${index}.rules.${ruleIndex}`}
                errors={[
                  errors.expressions?.[index]?.rules?.[ruleIndex] &&
                    'Please choose channel and filters'
                ]}
              >
                <DimensionValueRule
                  name={`expressions.${index}.rules.${ruleIndex}`}
                  index={ruleIndex}
                  watch={watch}
                  control={control}
                  remove={removeRule}
                />
              </FormField>
            );
          })}
        </div>
      </FormField>
    </DimensionValueContainer>
  );
}
