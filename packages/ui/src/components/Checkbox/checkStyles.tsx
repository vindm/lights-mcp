import { tv } from 'tailwind-variants';

export const checkStyles = tv({
  base: 'border rounded flex justify-center items-center text-white transition-all bg-white/50',
  variants: {
    size: {
      sm: 'w-4 h-4',
      md: 'w-5 h-5'
    },
    color: {
      primary: '',
      secondary: '',
      tertiary: '',
      neutral: ''
    },
    isSelected: {
      true: '',
      false: ''
    },
    isGroupHover: {
      true: '',
      false: ''
    },
    isDisabled: {
      true: 'pointer-events-none',
      false: 'cursor-pointer'
    }
  },
  compoundVariants: [
    {
      color: 'primary',
      isSelected: true,
      className: 'bg-primary-900 border-primary-900'
    },
    {
      color: 'primary',
      isSelected: false,
      className: 'bg-white hover:border-primary-800 group-hover/checkbox:border-primary-800'
    },
    {
      color: 'secondary',
      isSelected: true,
      className: 'bg-black border-black'
    },
    {
      color: 'secondary',
      isSelected: false,
      className: 'bg-white hover:border-black group-hover/checkbox:border-black'
    },
    {
      color: 'tertiary',
      isSelected: true,
      className: 'bg-black border-black'
    },
    {
      color: 'tertiary',
      isSelected: false,
      className:
        'bg-neutral-100 border-black/10 hover:bg-neutral-200 group-hover/checkbox:bg-neutral-200'
    }
  ]
});
