// Menu.test.tsx
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Menu } from '../Menu';

describe('Menu Component', () => {
  it('renders without crashing', () => {
    render(<Menu />);
  });

  it('displays emptyList when there are no items', () => {
    const { getByText } = render(<Menu emptyList='No items available' />);
    expect(getByText('No items available')).toBeInTheDocument();
  });

  it('displays provided menu items', () => {
    const items = [
      { id: 'item1', label: 'Item 1' },
      { id: 'item2', label: 'Item 2' }
    ];
    const { getByText } = render(<Menu items={items} />);
    expect(getByText('Item 1')).toBeInTheDocument();
    expect(getByText('Item 2')).toBeInTheDocument();
  });

  it('does not display items that are in hiddenKeys', () => {
    const items = [
      { id: 'item1', label: 'Item 1' },
      { id: 'item2', label: 'Item 2' },
      { id: 'item3', label: 'Item 3' }
    ];
    const hiddenKeys = ['item2'];
    render(<Menu items={items} hiddenKeys={hiddenKeys} />);

    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Item 2' })).toHaveClass('hidden');
    expect(screen.getByRole('menuitem', { name: 'Item 3' })).toBeInTheDocument();
  });

  it('calls onAction when an item is clicked', async () => {
    const items = [
      { id: 'item1', label: 'Item 1' },
      { id: 'item2', label: 'Item 2' }
    ];
    const onAction = jest.fn();
    const { getByText } = render(<Menu items={items} onAction={onAction} />);
    await act(async () => {
      await userEvent.click(getByText('Item 1'));
    });
    expect(onAction).toHaveBeenCalledWith('item1');
  });

  it('expands and collapses sections when clicked', async () => {
    const items = [
      { id: 'item1', label: 'Item 1' },
      { id: 'item2', label: 'Item 2' }
    ];
    const groups = [
      {
        header: 'Group 1',
        items: items,
        collapsible: true,
        expanded: true
      }
    ];
    render(<Menu groups={groups} collapseMode={'single'} />);
    // Initially, items should be visible
    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Item 2' })).toBeInTheDocument();

    // Simulate clicking on the group header to collapse
    await act(async () => {
      await userEvent.click(screen.getByText('Group 1'));
    });

    // Now, items should not be visible
    await waitFor(() => {
      expect(screen.queryByRole('menuitem', { name: 'Item 1' })).not.toBeInTheDocument();
      expect(screen.queryByRole('menuitem', { name: 'Item 2' })).not.toBeInTheDocument();
    });

    // Click again to expand
    await act(async () => {
      await userEvent.click(screen.getByText('Group 1'));
    });

    // Items should be visible again
    await waitFor(() => {
      expect(screen.getByRole('menuitem', { name: 'Item 1' })).toBeInTheDocument();
      expect(screen.getByRole('menuitem', { name: 'Item 2' })).toBeInTheDocument();
    });
  });

  it('only allows one section expanded at a time when collapseMode is single', async () => {
    const groups = [
      {
        header: 'Group 1',
        items: [{ id: 'item1', label: 'Item 1' }],
        collapsible: true,
        expanded: true
      },
      {
        header: 'Group 2',
        items: [{ id: 'item2', label: 'Item 2' }],
        collapsible: true
      }
    ];
    render(<Menu groups={groups} collapseMode='single' />);
    await waitFor(() => {
      expect(screen.getByRole('menuitem', { name: 'Item 1' })).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.queryByRole('menuitem', { name: 'Item 2' })).not.toBeInTheDocument();
    });

    // Expand Group 2
    await act(async () => {
      await userEvent.click(screen.getByText('Group 2'));
    });
    await waitFor(() => {
      expect(screen.getByRole('menuitem', { name: 'Item 2' })).toBeInTheDocument();
    });

    // Group 1 should now be collapsed
    expect(screen.queryByRole('menuitem', { name: 'Item 1' })).not.toBeInTheDocument();
  });

  it('allows multiple sections expanded when collapseMode is multiple', async () => {
    const groups = [
      {
        header: 'Group 1',
        items: [{ id: 'item1', label: 'Item 1' }],
        collapsible: true
      },
      {
        header: 'Group 2',
        items: [{ id: 'item2', label: 'Item 2' }],
        collapsible: true
      }
    ];
    const { getByText } = render(<Menu groups={groups} collapseMode='multiple' />);
    // Expand Group 1
    await act(async () => {
      await userEvent.click(getByText('Group 1'));
    });
    await waitFor(() => {
      expect(getByText('Item 1')).toBeInTheDocument();
    });

    // Expand Group 2
    await act(async () => {
      await userEvent.click(getByText('Group 2'));
    });
    await waitFor(() => {
      expect(getByText('Item 2')).toBeInTheDocument();
    });

    // Both items should be visible
    expect(getByText('Item 1')).toBeInTheDocument();
    expect(getByText('Item 2')).toBeInTheDocument();
  });
});
