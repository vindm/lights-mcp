import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import { expect, screen, userEvent, within } from '@storybook/test';
import React, { useState } from 'react';
import { ButtonColor, ButtonWeight } from '../../Button/types';
import { Dropdown } from '../Dropdown';
import { DropdownMenu, DropdownMenuProps } from '../DropdownMenu';
import { DropdownMenuSearchField } from '../DropdownMenuSearchField';
import { useDropdownMenu } from '../useDropdownMenu';

const meta = {
  title: 'Navigation/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    children: 'Dropdown',
    label: 'Click me'
  }
} satisfies Meta<typeof Dropdown>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template: StoryFn<typeof Dropdown> = (props) => {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  const fieldOptions = [
    { id: '1', label: 'Option 1' },
    { id: '2', label: 'Option 2' },
    { id: '3', label: 'Option 3' },
    { id: '4', label: 'Option 4' },
    { id: '5', label: 'Option 5' },
    { id: '6', label: 'Option 6' },
    { id: '7', label: 'Option 7' },
    { id: '8', label: 'Option 8' },
    { id: '9', label: 'Option 9' },
    { id: '10', label: 'Option 10' }
  ];

  const handleChange: DropdownMenuProps['onAction'] = (item) => {
    setSelectedKeys(item as string[]);
  };

  const { open, hiddenKeys, filter, onOpenChange, onFilterChange } = useDropdownMenu({
    options: fieldOptions,
    value: []
  });

  return (
    <Dropdown open={open} controlled onOpenChange={onOpenChange} {...props}>
      <DropdownMenuSearchField value={filter} onChange={onFilterChange} autoFocus />
      <DropdownMenu
        collapseMode={'single'}
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        hiddenKeys={hiddenKeys}
        items={fieldOptions}
        withCheckMark={false}
        onAction={handleChange}
        emptyList={'No matched items'}
      />
    </Dropdown>
  );
};

export const Default: Story = {
  render: Template,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const dropdownButton = canvas.getByText('Click me');
    await userEvent.click(dropdownButton);

    const searchInput = await screen.findByPlaceholderText('Search...');
    expect(searchInput).toBeInTheDocument();

    await userEvent.type(searchInput, '1');

    expect(searchInput).toHaveValue('1');

    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(screen.getByText('Option 1')).toBeVisible();
    expect(screen.queryByText('Option 2')).not.toBeVisible();
  }
};

export const AllStates: Story = {
  parameters: {
    pseudo: {
      hover: '[data-state="hovered"] button' // This will apply hover to buttons where the parent has data-state="hovered"
    }
  },
  render: () => {
    const states = {
      default: {},
      hover: { 'data-state': 'hovered' },
      active: { isActive: true },
      disabled: { isDisabled: true }
    };

    const weights = ['solid', 'outline', 'ghost', 'inline'];

    const colors = ['primary', 'secondary', 'neutral', 'destructive', 'constructive'];

    return (
      <div className='flex flex-col gap-4'>
        {colors.map((color) => (
          <div>
            <h3 className='text-lg font-semibold mb-2'>{color}</h3>
            <table className='table-auto'>
              <thead>
                <tr className='text-left '>
                  <th></th>
                  <th className='text-sm font-normal'>Solid</th>
                  <th className='text-sm font-normal'>Outlined</th>
                  <th className='text-sm font-normal'>Ghost</th>
                  <th className='text-sm font-normal'>Inline</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(states).map(([stateName, stateProps]) => (
                  <tr>
                    <th className='p-2 text-right font-normal text-sm'>{stateName}</th>
                    {weights.map((weight) => (
                      <td className='p-2'>
                        <Template
                          color={color as ButtonColor}
                          weight={weight as ButtonWeight}
                          label={`Dropdown`}
                          buttonProps={{
                            ...stateProps
                          }}
                          withChevron
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    );
  }
};
