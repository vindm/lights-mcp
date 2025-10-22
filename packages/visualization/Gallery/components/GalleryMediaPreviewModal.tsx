import { FC } from 'react';
import { Modal } from '#/packages/ui';
import { useGalleryContext } from '../hooks/useGalleryContext';

export const GalleryMediaPreviewModal: FC = () => {
  const { mediaPreviewModalContent, setMediaPreviewModalContent } = useGalleryContext();

  return (
    <Modal
      show={!!mediaPreviewModalContent}
      onClose={() => setMediaPreviewModalContent(null)}
      title={mediaPreviewModalContent?.title}
      noPadding
      size={'4xl'}
    >
      <div className='flex gap-x-0 mt-6 border-t'>
        {mediaPreviewModalContent?.thumbnailUrl && (
          <div className='w-1/2 max-h-[60vh] bg-neutral-100 py-8 flex items-center justify-center'>
            <img
              src={mediaPreviewModalContent?.thumbnailUrl}
              alt='Media Preview'
              className='rounded-md h-full'
            />
          </div>
        )}

        <div className='w-1/2 px-8'>{mediaPreviewModalContent?.content}</div>
      </div>
    </Modal>
  );
};
