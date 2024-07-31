import dotenv from 'dotenv';

dotenv.config();

export const config = {
  previewURL: process.env.PREVIEW_URL
    ? process.env.PREVIEW_URL.endsWith('/') 
      ? process.env.PREVIEW_URL 
      : `${process.env.PREVIEW_URL}/`
    : 'https://app.superads.ai/',

  devEmail: 'oleksii.marianchenko+superads@devico.io',
  devFirstName: 'Oleksii',
  devLastName: 'Marianchenko',
  devPassword: 'Superads123',
  devWebsite: `Dima's Workspace`,

  mailgunAPIKey: `${process.env.MAILGUN_API_KEY}`,
  mailgunDomain: 'email.superads.ai',

  defaultActionTimeout: 20000,
  defaultNavigationTimeout: 30000,
  defaultTestTime: 360000,
  headless: true,
  parallelExecutions: 10,
  rerunTimes: 0
};