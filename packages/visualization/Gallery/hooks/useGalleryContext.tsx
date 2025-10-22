import { useContext } from 'react';
import { GalleryContext } from '../components/GalleryContextProvider';

export const useGalleryContext = () => {
  const context = useContext(GalleryContext);

  if (!context) {
    throw new Error('useGalleryContext must be used within a GalleryContextProvider');
  }

  return context;
};
