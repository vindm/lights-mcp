import { PlusIcon } from '@heroicons/react/20/solid';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { AdBreakdownFilterForm } from '../AdBreakdownFilterForm';
import { useAdBreakdownFilters } from '../useAdBreakdownFilters';

// Mock the useAdBreakdownFilters hook
jest.mock('../useAdBreakdownFilters');
const mockUseAdBreakdownFilters = useAdBreakdownFilters as jest.Mock;

describe('AdBreakdownFilterForm', () => {
  beforeEach(() => {
    mockUseAdBreakdownFilters.mockReturnValue({
      isValid: true,
      isSubmitted: false,
      isSubmitting: false,
      watch: jest.fn().mockReturnValue([]),
      control: {},
      addCondition: jest.fn(),
      removeCondition: jest.fn(),
      cancelChanges: jest.fn(),
      applyChanges: jest.fn(),
      errors: {}
    });
  });

  it('should render the form correctly', () => {
    render(
      <AdBreakdownFilterForm
        isOpen={true}
        setIsOpen={jest.fn()}
        setIsSubOpen={jest.fn()}
        onChange={jest.fn()}
      />
    );

    expect(screen.getByText('Add condition')).toBeInTheDocument();
    expect(screen.getByText('Apply')).toBeInTheDocument();
  });

  it('should call addCondition when "Add condition" button is clicked', () => {
    const addConditionMock = jest.fn();
    mockUseAdBreakdownFilters.mockReturnValueOnce({
      ...mockUseAdBreakdownFilters(),
      addCondition: addConditionMock
    });

    render(
      <AdBreakdownFilterForm
        isOpen={true}
        setIsOpen={jest.fn()}
        setIsSubOpen={jest.fn()}
        onChange={jest.fn()}
      />
    );

    fireEvent.click(screen.getByText('Add condition'));
    expect(addConditionMock).toHaveBeenCalled();
  });

  it('should call applyChanges when form is submitted', () => {
    const applyChangesMock = jest.fn();
    mockUseAdBreakdownFilters.mockReturnValueOnce({
      ...mockUseAdBreakdownFilters(),
      applyChanges: applyChangesMock
    });

    render(
      <AdBreakdownFilterForm
        isOpen={true}
        setIsOpen={jest.fn()}
        setIsSubOpen={jest.fn()}
        onChange={jest.fn()}
      />
    );

    fireEvent.submit(screen.getByTestId('adbreakdown-filter-form'));
    expect(applyChangesMock).toHaveBeenCalled();
  });

  it('should display error messages when there are errors', () => {
    const errors = {
      conditions: [
        { value: { message: 'Error message 1' } },
        { value: { message: 'Error message 2' } }
      ]
    };
    mockUseAdBreakdownFilters.mockReturnValueOnce({
      ...mockUseAdBreakdownFilters(),
      isValid: false,
      isSubmitted: true,
      errors
    });

    render(
      <AdBreakdownFilterForm
        isOpen={true}
        setIsOpen={jest.fn()}
        setIsSubOpen={jest.fn()}
        onChange={jest.fn()}
      />
    );

    expect(screen.getByText('Condition 1: Error message 1')).toBeInTheDocument();
    expect(screen.getByText('Condition 2: Error message 2')).toBeInTheDocument();
  });
});
