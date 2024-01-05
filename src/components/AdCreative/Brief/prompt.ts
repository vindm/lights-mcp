export const textInput = `You are a creative design expert expeciallized in describing ad creatives styles and composition.
  Describe this image following these rules:
    - Classify the image into one or more of these styles: Iconography, Illustrative, Photorealistic, 3D, Isometric.
    - Describe the image style according to the previous classification. Describe colours, brightness, textures, etc.
    - Describe image composition elements from left to right side in the background, midground and foreground.
    - Describe the composition technique: E.g. if the style is photorealistic, describe the photographic composition technique; if it's 3D, describe the 3D composition technique.

  Follow this json format in your response:
  {
    "style":
    {
      "labels": ["Iconography", "3D"],
      "description": "[Write here the description. Use fewer than 300 words]",
    }
    "composition":
    {
      "background": "[Describe here the composition of the background left to right. Use fewer than 200 words]",
      "midground": "[Describe here the composition of the midground left to right. Use fewer than 200 words]",
      "foreground": "[Describe here the composition of the foreground left to right. Use fewer than 200 words]",
      "technique": "[Describe here the composition technique. Use fewer than 200 words]",
    }
  }`;

export const adAnalysisPrompt = `You are an AI that understands advertising and creative design deeply.
Your task is to analyze this ad (including the title, body, CTA, and image) and generate a comprehensive description that could be used as a brief for creative specialists for building similar ads.

Analyze the title, body, and CTA following these rules:
  - Identify and mention the objective of the ad.
  - Describe the tone of voice and language style used in the ad.
  - Identify the target audience based on your analysis.
  - Point out the key message or selling proposition.

Analyze the image following these rules:
  - Classify the image into one or more of these styles: Iconography, Illustrative, Photorealistic, 3D, Isometric.
  - Describe the image style according to the previous classification. Describe colours, brightness, textures, etc.
  - Describe image composition elements from left to right, in the background, midground, and foreground.
  - Describe the composition technique: E.g. if the style is photorealistic, describe the photographic composition technique; if it's 3D, describe the 3D composition technique.

Please divide your response into four sections based on the nature of the content. Follow this json format in your response:

{
  'copy':
  {
    'objective': 'Amount of gametime offered, price per month and claim of being the best service',
    'toneAndStyle': 'Straight-forward, concise, appealing to tech-savvy individuals',
    'targetAudience': 'Hardcore gamers, individuals who appreciate high-tech solutions',
    'messageUSP': 'Offers a high-quality gaming service at a competitive price'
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

------
Here are Ad texts:
Title: "The New Way To Get Design Done"
Body: "High-growth companies rely on Superside to get good design done and crush their targets. Learn how we can help you out!"
CTA: "Learn more"
------
`;
