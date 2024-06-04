import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import React from 'react';
import { Dropdown } from '../Dropdown';
import { DropdownMenu } from '../DropdownMenu';
import { DropdownMenuSearchField } from '../DropdownMenuSearchField';

const meta = {
  title: 'Components/Dropdown',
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
