import type { Meta, StoryObj } from '@storybook/nextjs';
import { Button } from '../Button';
import { ButtonColor, ButtonWeight } from '../types';

const meta = {
  title: 'Buttons/Button',
  component: Button,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    color: 'primary',
    children: 'Button',
    weight: 'solid',
    size: 'md',
    isDisabled: false,
    isLoading: false,
    isStatic: false,
    isActive: false,
    plain: false,
    noBorder: false,
    disableExtraIconPadding: false,
    href: '',
    tip: '',
    tipProps: {},
    icon: null,
    iconProps: {},
    className: ''
  }
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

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

    const colors = [
      'default',
      'white',
      'primary',
      'secondary',
      'neutral',
      'destructive',
      'constructive'
    ];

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
                        <Button
                          {...stateProps}
                          color={color as ButtonColor}
                          weight={weight as ButtonWeight}
                        >
                          Button
                        </Button>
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
