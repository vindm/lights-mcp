import React from 'react';
import { useFieldArray } from 'react-hook-form';
import { FormField, TextInput } from '#/packages/ui';
import { RemoveFieldButton } from '../RemoveFieldButton';
import { AddRuleButton, DimensionValueRule } from './DimensionValueRule';
import { DimensionValueContainer } from './DimensionValueContainer';

const valueErrors = {
  required: 'Please type in a value',
  unique: 'Value must be unique'
};

export function DimensionValueDefinition(props) {
  const { control, index, errors, invalidNames, referenceValue, register, watch, remove } = props;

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
        helpText={<DefinitionValueTip />}
        action={
          <RemoveFieldButton
            onClick={() => remove()}
            className={'sm:opacity-0 group-hover:opacity-100'}
            tip={{ content: 'Remove value', place: 'left' }}
          />
        }
        errors={[valueErrors[errors.expressions?.[index]?.groupName?.type]]}
      >
        <TextInput
          size='small'
          id='name'
          placeholder='E.g. Iteration 1'
          invalid={Boolean(errors.expressions?.[index]?.groupName)}
          autoFocus={referenceValue && referenceValue === watchedName}
          {...register(`expressions.${index}.groupName`, {
            required: true,
            validate: {
              unique: (value) => !invalidNames.includes(value?.toLowerCase().trim() || '')
            }
          })}
        />
      </FormField>

      <FormField
        label='Rules'
        id={'rules'}
        helpText={<DefinitionRulesTip />}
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

const DefinitionValueTip = () => (
  <div className={'space-y-1'}>
    <span className={'font-semibold'}>Dimension Value</span>
    <p>Enter a unique value for this dimension.</p>
    <p>All ads matching any of the defined rules will be grouped under this value.</p>
  </div>
);

const DefinitionRulesTip = () => (
  <div className={'space-y-1'}>
    <span className={'font-semibold'}>Rules</span>
    <p>
      Define grouping rules by selecting the advertisement channel and applying specific filters.
    </p>
    <p>
      Ads that match any of these rules will be grouped together under the specified dimension
      value.
    </p>
  </div>
);
