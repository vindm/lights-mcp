import * as React from 'react';

const PdfExtensionIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 32 32' {...props}>
    <path
      fill='currentColor'
      fillOpacity='0.98'
      fillRule='evenodd'
      d='M5.586 3.586A2 2 0 0 1 7 3h12a1 1 0 0 1 .707.293l7 7A1 1 0 0 1 27 11v5a1 1 0 1 1-2 0v-4h-6a1 1 0 0 1-1-1V5H7v11a1 1 0 1 1-2 0V5a2 2 0 0 1 .586-1.414M20 6.414 23.586 10H20zM5 21a1 1 0 0 1 1-1h2a3 3 0 0 1 0 6H7v1a1 1 0 1 1-2 0zm2 3h1a1 1 0 0 0 0-2H7zm6.25-3a1 1 0 0 1 1-1H16a4 4 0 1 1 0 8h-1.75a1 1 0 0 1-1-1zm2 1v4H16a2 2 0 0 0 0-4zm7.25-1a1 1 0 0 1 1-1H27a1 1 0 1 1 0 2h-2.5v1.5h2a1 1 0 1 1 0 2h-2V27a1 1 0 1 1-2 0z'
      clipRule='evenodd'
    />
  </svg>
);

export default PdfExtensionIcon;
