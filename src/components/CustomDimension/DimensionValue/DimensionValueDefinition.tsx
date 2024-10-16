import React from 'react';
import { useFieldArray } from 'react-hook-form';
import { FormField, TextInput } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { DimensionValueContainer } from './DimensionValueContainer';
import { AddRuleButton, DimensionValueRule } from './DimensionValueRule';
import { RemoveFieldButton } from '../RemoveFieldButton';

const valueErrors = {
  required: 'Please type in a value',
  unique: 'Value must be unique'
};

export function DimensionValueDefinition(props) {
  const {
    control,
    index,
    errors,
    invalidNames,
    referenceValue,
    setValue,
    resetField,
    register,
    watch,
    remove
  } = props;

  const [workspace] = useWorkspace();

  const {
    fields,
    append,
    remove: removeRule
  } = useFieldArray({
    control,
    name: `expressions.${index}.rules`
  });

  const watchedName = watch(`expressions.${index}.groupName`);
  const rules = watch(`expressions.${index}.rules`);

  return (
    <DimensionValueContainer
      id={watchedName}
      referenceValue={referenceValue}
      data-testid='dimension-value-definition'
    >
      <FormField
        id={'groupName'}
        label={'Value'}
        helpText={<DefinitionValueTip />}
        action={
          <RemoveFieldButton
            aria-label={`Remove value ${index}`}
            onClick={() => remove()}
            className={'sm:opacity-0 group-hover:opacity-100'}
            tip={{ content: 'Remove value', place: 'left' }}
          />
        }
        errors={[valueErrors[errors.expressions?.[index]?.groupName?.type]]}
      >
        <TextInput
          size='small'
          id={`expressions.${index}.groupName`}
          placeholder='E.g. Iteration 1'
          aria-label={`expressions.${index}.groupName`}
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
        action={
          <AddRuleButton
            onClick={() => {
              append({
                adsAccountIds: rules[rules.length - 1]?.adsAccountIds || [
                  workspace?.adsAccount?.[0]?.id
                ]
              });
            }}
          />
        }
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
                  required={true}
                  index={ruleIndex}
                  watch={watch}
                  control={control}
                  remove={removeRule}
                  setValue={setValue}
                  resetField={resetField}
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
