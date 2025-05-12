import { screen } from '@testing-library/react';
import React, { act } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { mockUseModelFieldsReturnValue } from '#/src/utils/test-utils/mocks/mockUseModelFieldsReturnValue';
import { render } from '#/src/utils/test-utils/render';
import { ComparisonOperatorControl } from '../ComparisonOperatorControl';

// Mock the useModelFieldsByAdsAccountIds hook
jest.mock('../../../../../../packages/model-field/hooks/useModelFieldsByAdsAccountIds');

const mockUseModelFieldsByAdsAccountIds = useModelFieldsByAdsAccountIds as jest.MockedFunction<
  typeof useModelFieldsByAdsAccountIds
>;

const renderFormatMatchers = {
  string: ['is', 'is not', 'contains', 'not contains'],
  metric: ['=', '>', '>=', '<', '<='],
  base_string: ['is', 'is not']
};

describe('ComparisonOperatorControl', () => {
  const renderComponent = async (propertyName: string) => {
    const { user } = render(<ComparisonOperatorControl propertyName={propertyName} />);

    await act(async () => await user.click(screen.getByRole('button')));
  };

  const assertOptions = (expectedOptions: string[]) => {
    const options = screen.getAllByRole('menuitemradio');
    expect(options).toHaveLength(expectedOptions.length);
    options.forEach((option, index) => {
      expect(option).toHaveTextContent(expectedOptions[index]);
    });
  };

  beforeEach(() => {
    mockUseModelFieldsByAdsAccountIds.mockReturnValue(mockUseModelFieldsReturnValue);
  });

  Object.values(Breakdown)
    .filter(
      (b) =>
        ![Breakdown.NONE, Breakdown.AD_ID, Breakdown.AD_ACCOUNT_ID, Breakdown.CREATIVE].includes(b)
    )
    .forEach((breakdownType) => {
      it(`renders correct options for ${breakdownType}`, async () => {
        await renderComponent(breakdownType);

        switch (breakdownType) {
          case Breakdown.FACEBOOK_PAGE_ID:
            assertOptions(renderFormatMatchers.base_string);
            break;
          case Breakdown.PLATFORM:
          case Breakdown.THUMBNAIL_URL:
          case Breakdown.CREATIVE_ID:
          case Breakdown.AD_ACCOUNT_NAME:
          case Breakdown.CREATIVE_NAME:
          case Breakdown.LIKES:
          case Breakdown.SHARES:
          case Breakdown.COMMENTS:
            assertOptions(renderFormatMatchers.metric);
            break;
          case Breakdown.AD_ACCOUNT_ID:
          case Breakdown.AD_ID:
          case Breakdown.CREATIVE:
          case Breakdown.ADSET_ID:
          case Breakdown.CAMPAIGN_ID:
          case Breakdown.AD_STATUS:
          case Breakdown.ASSET_TYPE:
          case Breakdown.AD_NAME:
          case Breakdown.ADSET_NAME:
          case Breakdown.CAMPAIGN_NAME:
          default:
            assertOptions(renderFormatMatchers.string);
        }
      });
    });
});
