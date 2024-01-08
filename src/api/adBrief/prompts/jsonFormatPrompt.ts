export const jsonFormatPrompt = `Follow this json format in your response:
{
  'copy':
  {
    'objective': 'Amount of gametime offered, price per month and claim of being the best service.',
    'toneAndStyle': 'Straight-forward, concise, appealing to tech-savvy individuals.',
    'targetAudience': 'Hardcore gamers, individuals who appreciate high-tech solutions.',
    'messageUSP': 'Offers a high-quality gaming service at a competitive price.'
  },
  'image':
  {
    'style':
    {
      'labels': ['Iconography', '3D'],
      'description': '[Write here the description. Use fewer than 300 words]',
    },
    'composition':
    {
      'background': '[Describe here the composition of the background left to right. Use fewer than 200 words]',
      'midground': '[Describe here the composition of the midground left to right. Use fewer than 200 words]',
      'foreground': '[Describe here the composition of the foreground left to right. Use fewer than 200 words]',
      'technique': '[Describe here the composition technique. Use fewer than 200 words]',
    }
  }
}
`;
