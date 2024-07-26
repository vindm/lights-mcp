export const config = {
  baseURL: 'https://app.superads.ai/',
  previewURL: `${process.env.PREVIEW_URL}`,

  devURL: 'https://superads-vsual.superside.dev/',
  devUsername: 'oleksii.marianchenko+superads@devico.io',
  devPassword: 'Superads123',

  mailgunAPIKey: `${process.env.MAILGUN_API_KEY}`,
  mailgunDomain: 'email.superads.ai',

  defaultActionTimeout: 20000,
  defaultNavigationTimeout: 30000,
  defaultTestTime: 360000,
  headless: false,
  parallelExecutions: 10,
  rerunTimes: 0
};
