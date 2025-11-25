import React, { ChangeEvent } from 'react';

interface LogoUploadFieldProps {
  logoPreview?: string | null;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  altText?: string;
  disabled?: boolean;
}

export const LogoUploadField = ({
  logoPreview,
  onChange,
  altText = 'Logo preview',
  disabled = false
}: LogoUploadFieldProps) => {
  return (
    <div>
      <label className='block text-sm font-medium leading-6 text-gray-900 mb-1'>Logo</label>
      <div className='flex items-center gap-4'>
        <div className='w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden'>
          {logoPreview ? (
            <img src={logoPreview} alt={altText} className='w-full h-full object-contain' />
          ) : (
            <span className='text-gray-400 text-sm text-center px-2'>Upload image</span>
          )}
        </div>
        <div className='flex-1 flex flex-col gap-3 justify-center'>
          <input
            type='file'
            accept='image/png,image/jpeg,image/jpg,image/gif,image/svg+xml'
            onChange={onChange}
            disabled={disabled}
            className='block w-full text-sm text-gray-500
                  file:mr-4 file:py-1.5 file:px-3
                  file:rounded-md file:border-0
                  file:text-sm file:font-medium
                  file:bg-gray-100 file:text-gray-700
                  hover:file:bg-gray-200
                  file:cursor-pointer
                  disabled:opacity-50 disabled:cursor-not-allowed'
          />
          <p className='text-xs text-gray-500'>Recommended: 256×256px image (PNG, JPG, GIF, SVG)</p>
        </div>
      </div>
    </div>
  );
};
