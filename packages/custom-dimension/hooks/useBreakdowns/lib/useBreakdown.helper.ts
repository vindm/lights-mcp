import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { IMenuItem } from '#/packages/ui';
import type { SelectedBreakdown } from '../useBreakdowns';

export const resetCustomBreakdownFormProperties = {
  shouldShowCustomBreakdownForm: false,
  shouldReplace: false
};

export const enrichSelectedBreakdownOptionsWithCustomData = (
  selectedBreakdowns: SelectedBreakdown[],
  customBreakdowns: AdBreakdownSpecsColumn[]
): SelectedBreakdown[] => {
  return selectedBreakdowns.map((selectedBreakdown) => {
    if (selectedBreakdown?.expressions) {
      // the selectedBreakdown already has gone through the effect below
      return selectedBreakdown;
    }

    const preSavedCustomBreakdown = customBreakdowns.find(
      (c) => c.propertyName === selectedBreakdown.id
    );

    // if the report contains a custom breakdown (that was added to the report as part of a previous version)
    //  we add its custom-specific properties to the selected breakdown.
    // this makes future checks and extractions of custom-specific properties easier
    if (preSavedCustomBreakdown) {
      const { name, propertyName, customBreakdown: expressions } = preSavedCustomBreakdown;
      const { id, name: selectedBreakdownName, label, type } = selectedBreakdown;
      return {
        id,
        type,
        value: id,
        label: selectedBreakdownName || label,
        name,
        propertyName,
        expressions,
        customBreakdown: expressions,
        ...resetCustomBreakdownFormProperties
      };
    }
    return selectedBreakdown;
  });
};

export const buildSelectedBreakdownOptionsFromIds = (
  selectedBreakdownsIds: string[],
  currentSelectedBreakdowns: SelectedBreakdown[],
  customBreakdowns: AdBreakdownSpecsColumn[],
  breakdownOptions: IMenuItem<string>[]
): SelectedBreakdown[] => {
  return selectedBreakdownsIds
    .map((breakdownId) => {
      const preProcessedBreakdownOption = currentSelectedBreakdowns.find(
        ({ id }) => id === breakdownId
      );

      if (preProcessedBreakdownOption) {
        return {
          ...preProcessedBreakdownOption,
          label: preProcessedBreakdownOption.name || preProcessedBreakdownOption.label,
          ...resetCustomBreakdownFormProperties
        };
      }

      const breakdownCustom = customBreakdowns.find(
        ({ propertyName }) => propertyName === breakdownId
      );

      if (breakdownCustom) {
        return { id: breakdownId, value: breakdownId, label: breakdownCustom.name, type: 'custom' };
      }

      const breakdownRegular = breakdownOptions.find((o) => o.id === breakdownId);

      if (breakdownRegular) {
        return { ...breakdownRegular, id: breakdownId, type: 'regular' };
      }

      return null;
    })
    .filter(Boolean) as SelectedBreakdown[];
};
