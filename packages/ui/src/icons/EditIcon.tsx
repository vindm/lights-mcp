import * as React from 'react';

const EditIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='currentColor' viewBox='0 0 32 32' {...props}>
    <path
      fillRule='evenodd'
      d='M28.6 9.85c.075.125.15.25.2.35q.031.093.062.177c.075.21.138.386.138.623 0 .3-.1.6-.2.8s-.2.4-.4.6L13.1 27.7c-.2.2-.4.3-.7.3h-6c-.5 0-1-.2-1.3-.6-.4-.4-.6-.9-.6-1.4v-5.6c0-.3 0-.6.1-.8s.2-.4.4-.6L20 4c.2-.2.4-.3.6-.4.4-.2 1-.2 1.5 0 .3.1.5.2.7.4l5.6 5.5c.05.1.125.225.2.35M6.4 26H12l11-11-5.6-5.6-11 11zM18.8 8l5.6 5.6L27 11l-5.6-5.6z'
      clipRule='evenodd'
    ></path>
    <path d='M18 26c-.6 0-1 .4-1 1s.4 1 1 1h10c.6 0 1-.4 1-1s-.4-1-1-1z'></path>
  </svg>
);

export default EditIcon;
