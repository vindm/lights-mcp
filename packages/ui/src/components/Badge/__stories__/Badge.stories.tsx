import type { Meta, StoryObj } from '@storybook/react';
import { Badge, BadgeColor, BadgeSize } from '../Badge';

const meta = {
  title: 'Data Display/Badge',
  component: Badge,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    color: 'primary',
    children: 'Tag label'
  }
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllStates: Story = {
  render: () => {
    const sizes = ['base', 'sm'];
    const colors = ['info', 'constructive', 'callout', 'destructive', 'neutral', 'light', 'dark'];

    return (
      <div className='flex flex-col gap-4'>
        <div>
          <table className='table-auto'>
            <thead>
              <tr className='text-left '>
                <th></th>
                {colors.map((color) => (
                  <th key={color} className='text-sm font-normal p-4'>
                    {color}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((size) => (
                <tr>
                  <th className='p-2 text-right font-normal text-sm'>{size}</th>
                  {colors.map((color) => (
                    <td className='p-4'>
                      <Badge color={color as BadgeColor} size={size as BadgeSize}>
                        Tag label
                      </Badge>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
};
