export const config = {
  baseURL: 'https://app.superads.ai/',
  previewURL: `${process.env.PREVIEW_URL}`,

  devURL: 'https://superads-vsual.superside.dev/',
  devUsername: 'oleksii.marianchenko+superads@devico.io',
  devPassword: 'Superads123',

  mailgunAPIKey: `${process.env.MAILGUN_API_KEY}`,
  mailgunDomain: 'email.superads.ai',

  defaultTimeout: 60000,
  headless: true,
  rerunTimes: 0
};
