import React, { useState } from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';

export function Image(props: HTMLImageElement) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <PhotoIcon className={props.className} width={20} height={20} strokeWidth={1} />
  ) : (
    <img
      {...props}
      onError={() => {
        setFailed(true);
      }}
    />
  );
}
