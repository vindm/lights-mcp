import React from 'react';
import { classNames } from '../../utils/classNames';
import { Button, ButtonProps } from '../Button';

export interface ButtonGroupProps {
  size?: ButtonProps['size'];
  color?: ButtonProps['color'];
  options: {
    id: string;
    Icon?: ButtonProps['icon'];
    title?: ButtonProps['tip'];
    label?: React.ReactNode;
    testId?: string;
  }[];
  value: string;
  onChange: (value: string) => void;
  weight?: ButtonProps['weight'];
}

export const ButtonGroup: React.FC<ButtonGroupProps> = (props) => {
  const { options, value, size = 'sm', onChange, color, weight } = props;

  return (
    <div className='isolate inline-flex rounded-md'>
      {options.map((option, i) => {
        const { id, Icon, title, label, testId } = option;
        const isActive = id === value;
        return (
          <Button
            key={id}
            tip={title}
            size={size}
            color={color || 'white'}
            weight={weight || 'outline'}
            isActive={isActive}
            data-testid={testId}
            className={classNames(
              'relative -ml-px inline-flex rounded-none focus-visible:ring-offset-0',
              i === 0 ? 'rounded-l border-r-0' : '',
              i === options.length - 1 ? 'rounded-r border-l-0' : '',
              !isActive && color === 'primary'
                ? 'bg-neutral-200 hover:bg-neutral-300 hover:border-transparent border-transparent'
                : ''
            )}
            onClick={() => onChange(id)}
            icon={Icon}
          >
            {label}
          </Button>
        );
      })}
    </div>
  );
};
