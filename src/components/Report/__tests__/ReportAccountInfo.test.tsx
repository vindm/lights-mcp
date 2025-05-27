import { render, screen } from '@testing-library/react';
import React from 'react';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { mockAdAccountsData } from '#/src/utils/test-utils/mocks/mockAdAccountsData';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';
import { ReportAccountInfo as ActualReportAccountInfo } from '../ReportAccountInfo';

// Mock the ReauthenticateButton component
jest.mock('../../DataSources/DataSourceExpired', () => ({
  ReauthenticateButton: jest.fn(() => <button>Reauthenticate</button>)
}));

jest.mock('../../../libs/session/workspace/useWorkspace');

const mockUseWorkspace = useWorkspace as jest.Mock;

describe('ReportAccountInfo', () => {
  const ReportAccountInfo = (props: any) =>
    withMockedProviders(<ActualReportAccountInfo {...props} />);

  beforeEach(() => {
    mockUseWorkspace.mockReturnValue([mockWorkspaceData, jest.fn(), false]);
  });

  it('should not render when account session is active', () => {
    render(<ReportAccountInfo adsAccountIds={[mockAdAccountsData[0].id]} />);
    expect(screen.queryByTestId('session-expired-alert')).not.toBeInTheDocument();
  });

  it('should render when account session is expired', () => {
    mockUseWorkspace.mockReturnValue([
      {
        ...mockWorkspaceData,
        adsAccount: [{ ...mockWorkspaceData.adsAccount[0], expiredSession: true }]
      }
    ]);

    render(<ReportAccountInfo adsAccountIds={[mockAdAccountsData[0].id]} />);
    expect(screen.getByTestId('session-expired-alert')).toBeInTheDocument();
  });
});
