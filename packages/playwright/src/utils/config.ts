import dotenv from 'dotenv';

dotenv.config();

export const config = {
  previewURL: process.env.PREVIEW_URL || 'https://app.superads.ai/',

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