import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const config = {
  prodUrl: `https://app.superads.ai/`,
  testUrl: `https://testing.superads.ai/`,
  previewURL: process.env.PREVIEW_URL
    ? process.env.PREVIEW_URL.endsWith('/')
      ? process.env.PREVIEW_URL
      : `${process.env.PREVIEW_URL}/`
    : `https://app.superads.ai/`,

  boardEmail: 'oleksii.marianchenko+boards@devico.io',
  boardPassword: 'Superads123',
  boardWebsite: `Boards`,
  devEmail: 'oleksii.marianchenko+superads@devico.io',
  devFirstName: 'Oleksii',
  devLastName: 'Marianchenko',
  devPassword: 'Superads123',
  devWebsite: `test invite`,
  facebookTestAccEmail: `test_zspkczi_customer@tfbnw.net`,
  facebookTestAccPass: `Superads123`,
  nextUserId: `${process.env.NEXTUSERID}`,
  reportEmail: 'oleksii.marianchenko+reports@devico.io',
  reportPassword: 'Superads123',
  reportWebsite: `Reports`,
  subEmail: 'oleksii.marianchenko+sub001@devico.io',
  subPassword: 'Great123',
  subPaidWebsite: `Paid Workspace`,
  subUnpaidWebsite: `Unpaid Workspace`,

  mailgunAPIKey: `${process.env.MAILGUN_API_KEY}`,
  mailgunDomain: 'email.superads.ai',

  defaultActionTimeout: 20000,
  defaultNavigationTimeout: 25000,
  defaultExpectTime: 360000,
  defaultTestTime: 360000,
  headless: true,
  cleanUpAllReports: false,
  parallelExecutions: 10,
  rerunTimes: 0
};
