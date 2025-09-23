import { screen } from '@testing-library/react';
import React from 'react';
import { render } from '#/src/utils/test-utils/render';
import { ContentItemCreateModal } from '../ContentItemCreateModal';

const pushMock = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      prefetch: () => null,
      push: pushMock
    };
  },
  usePathname: () => '/',
  useSearchParams: () => ({
    get: () => null
  })
}));

jest.mock('../../../subscription/hooks/useSubscription', () => ({
  useSubscription: () => ({ subscription: { paid: true } })
}));

describe('ContentItemCreateModal', () => {
  beforeEach(() => {
    pushMock.mockReset();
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

    expect(pushMock).toHaveBeenCalledTimes(1);
    expect(pushMock.mock.calls[0][0]).toContain('/report/draft?parentId=');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('navigates with builder param for Compare custom groups and closes', async () => {
    const onClose = jest.fn();
    const { user } = render(<ContentItemCreateModal onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: /Compare custom groups/i }));

    expect(pushMock).toHaveBeenCalledTimes(1);
    const url = pushMock.mock.calls[0][0] as string;
    expect(url).toContain('/report/draft?parentId=');
    expect(url).toContain('builder=1');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('navigates with type=categorization for Creative categorization and closes', async () => {
    const onClose = jest.fn();
    const { user } = render(<ContentItemCreateModal onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: /Creative categorization/i }));

    expect(pushMock).toHaveBeenCalledTimes(1);
    const url = pushMock.mock.calls[0][0] as string;
    expect(url).toContain('/report/draft?parentId=');
    expect(url).toContain('type=categorization');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('navigates with type=uplift for Uplift report and closes when flag is enabled', async () => {
    const onClose = jest.fn();
    const { user } = render(<ContentItemCreateModal onClose={onClose} />, {
      flags: { 'superads.content-item.uplift-report': true }
    });

    await user.click(screen.getByRole('button', { name: /Uplift report/i }));

    expect(pushMock).toHaveBeenCalledTimes(1);
    const url = pushMock.mock.calls[0][0] as string;
    expect(url).toContain('/report/draft?parentId=');
    expect(url).toContain('type=uplift');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
