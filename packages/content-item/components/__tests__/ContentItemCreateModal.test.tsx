import { screen } from '@testing-library/react';
import React from 'react';
import { render } from '#/src/utils/test-utils/render';
import { ContentItemCreateModal } from '../ContentItemCreateModal';

const windowOpenMock = jest.fn();

jest.mock('../../../subscription/hooks/useSubscription', () => ({
  useSubscription: () => ({ subscription: { paid: true } })
}));

describe('ContentItemCreateModal', () => {
  beforeEach(() => {
    windowOpenMock.mockReset();
    window.open = windowOpenMock;
  });

  it('renders standard options when uplift flag is disabled', () => {
    const onClose = jest.fn();
    render(<ContentItemCreateModal onClose={onClose} />);

    expect(screen.getByRole('button', { name: /Discover top performers/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Compare custom groups/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Creative categorization/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Uplift report/i })).not.toBeInTheDocument();
  });

  it('renders uplift option when flag is enabled', () => {
    const onClose = jest.fn();
    render(<ContentItemCreateModal onClose={onClose} />, {
      flags: { 'superads.content-item.uplift-report': true }
    });

    expect(screen.getByRole('button', { name: /Uplift report/i })).toBeInTheDocument();
  });

  it('navigates and closes on Discover top performers click', async () => {
    const onClose = jest.fn();
    const { user } = render(<ContentItemCreateModal onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: /Discover top performers/i }));

    expect(windowOpenMock).toHaveBeenCalledTimes(1);
    expect(windowOpenMock.mock.calls[0][0]).toContain('/report/draft?parentId=');
    expect(windowOpenMock.mock.calls[0][1]).toBe('_self');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('navigates with builder param for Compare custom groups and closes', async () => {
    const onClose = jest.fn();
    const { user } = render(<ContentItemCreateModal onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: /Compare custom groups/i }));

    expect(windowOpenMock).toHaveBeenCalledTimes(1);
    const url = windowOpenMock.mock.calls[0][0] as string;
    expect(url).toContain('/report/draft?parentId=');
    expect(url).toContain('builder=1');
    expect(windowOpenMock.mock.calls[0][1]).toBe('_self');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('navigates with type=categorization for Creative categorization and closes', async () => {
    const onClose = jest.fn();
    const { user } = render(<ContentItemCreateModal onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: /Creative categorization/i }));

    expect(windowOpenMock).toHaveBeenCalledTimes(1);
    const url = windowOpenMock.mock.calls[0][0] as string;
    expect(url).toContain('/report/draft?parentId=');
    expect(url).toContain('type=categorization');
    expect(windowOpenMock.mock.calls[0][1]).toBe('_self');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('navigates with type=uplift for Uplift report and closes when flag is enabled', async () => {
    const onClose = jest.fn();
    const { user } = render(<ContentItemCreateModal onClose={onClose} />, {
      flags: { 'superads.content-item.uplift-report': true }
    });

    await user.click(screen.getByRole('button', { name: /Uplift report/i }));

    expect(windowOpenMock).toHaveBeenCalledTimes(1);
    const url = windowOpenMock.mock.calls[0][0] as string;
    expect(url).toContain('/report/draft?parentId=');
    expect(url).toContain('type=uplift');
    expect(windowOpenMock.mock.calls[0][1]).toBe('_self');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
