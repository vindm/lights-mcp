import type { Meta, StoryObj } from '@storybook/nextjs';
import { data } from './data';
import { ChartSize } from '../../common/types';
import { Gallery } from '../components/Gallery';
import { GalleryOpts } from '../types';

const meta = {
  title: 'Visualization/Gallery',
  component: Gallery,

  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: data
} satisfies Meta<typeof Gallery>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    layout: 'padded'
  },
  render: (args) => (
    <div style={{ width: '840px', margin: '0 auto' }}>
      <Gallery {...args} />
    </div>
  )
};

const Container = ({
  variations,
  maxWidth
}: {
  variations: (GalleryOpts & { slice?: number })[];
  maxWidth?: string;
}) => (
  <div
    style={{
      width: '100%',
      margin: '0 auto',
      display: 'flex',
      gap: '40px',
      flexDirection: 'column',
      maxWidth: maxWidth || '960px'
    }}
  >
    {variations.map((variation) => (
      <div key={variation.size}>
        <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '600' }}>
          {variation.size} size
        </h3>
        <Gallery
          {...data}
          data={variation.slice ? data.data.slice(0, variation.slice) : data.data}
          opts={{
            ...data.opts,
            ...variation
          }}
        />
      </div>
    ))}
  </div>
);

export const XSGallery: Story = {
  parameters: {
    layout: 'padded'
  },
  render: () => (
    <Container
      maxWidth='200px'
      variations={[
        {
          size: ChartSize.XS,
          itemsPerRow: 10,
          includeThumbnail: false,
          slice: 6
        },
        {
          size: ChartSize.XS,
          itemsPerRow: 10,
          includeThumbnail: true,
          slice: 12
        }
      ]}
    />
  )
};

export const SMGallery: Story = {
  parameters: {
    layout: 'padded'
  },
  render: () => (
    <Container
      maxWidth='450px'
      variations={[
        {
          size: ChartSize.SM,
          itemsPerRow: 10,
          includeThumbnail: false
        },
        {
          size: ChartSize.SM,
          itemsPerRow: 10,
          includeThumbnail: true
        }
      ]}
    />
  )
};

export const BaseGallery: Story = {
  parameters: {
    layout: 'padded'
  },
  render: () => (
    <Container
      maxWidth='1150px'
      variations={[
        {
          size: ChartSize.BASE,
          itemsPerRow: undefined,
          includeThumbnail: false,
          slice: 3,
          onItemClick: (item) => {
            alert(JSON.stringify(item));
          }
        },
        {
          size: ChartSize.BASE,
          itemsPerRow: 5,
          includeThumbnail: true
        }
      ]}
    />
  )
};
