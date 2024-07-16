import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import React from 'react';
import { TextInput } from '../../TextInput';
import { FormField } from '../FormField';

const meta = {
  title: 'Components/FormField',
  component: FormField,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    id: 'Form Field',
    children: null,
    errors: []
  }
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template: StoryFn<typeof FormField> = (props) => {
  return (
    <FormField id={'email'} {...props}>
      <TextInput />
    </FormField>
  );
};

export const Default: Story = {
  render: Template
};
