import type { Meta, StoryFn, StoryObj } from '@storybook/nextjs';
import React from 'react';
import { ButtonColor, ButtonWeight } from '../../Button/types';
import { Dropdown } from '../Dropdown';
import { DropdownMenu } from '../DropdownMenu';
import { DropdownMenuSearchField } from '../DropdownMenuSearchField';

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
  const [filter, setFilter] = React.useState<string | undefined>(undefined);
  const [selectedKeys, setSelectedKeys] = React.useState<string[]>([]);
  const hiddenFieldKeys = React.useMemo(() => {
    return [];
  }, []);

  const handleFilterChange = React.useCallback((e) => {
    setFilter(e.target.value);
  }, []);

  const handleChange = React.useCallback((item) => {
    setSelectedKeys([item.id]);
  }, []);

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

  return (
    <Dropdown {...props}>
      <DropdownMenuSearchField value={filter} onChange={handleFilterChange} autoFocus />
      <DropdownMenu
        collapseMode={'single'}
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        hiddenKeys={hiddenFieldKeys}
        items={fieldOptions}
        withCheckMark={false}
        onAction={handleChange}
        emptyList={'No matched items'}
      />
    </Dropdown>
  );
};

export const Default: Story = {
  render: Template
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
                          // @ts-expect-error  JSX element type 'Button' does not have any construct or call signatures.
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
