import axios from 'axios';
import { config } from './config';
import { Logger } from '../utils/logger';

export class EmailHelper {
  private processedEmails: Set<string>;

  constructor() {
    this.processedEmails = new Set();
  }

  async fetchEmail(email: string) {
    Logger.log('Receive email from Mailgun');
    const apiKey = config.mailgunAPIKey;
    const domain = config.mailgunDomain;
    const maxRetries = 15;
    const initialDelay = 10000; // Initial 10 seconds delay to wait for the email to arrive
    const delay = 5000; // 5 seconds between retries

    const eventTypes = [
      'stored',
      'delivered',
      'accepted',
      'failed',
      'opened',
      'clicked',
      'unsubscribed',
      'complained'
    ];

    // Initial delay to ensure email reaches Mailgun
    Logger.log('Waiting for emails to arrive...');
    await new Promise((resolve) => setTimeout(resolve, initialDelay));

    const now = new Date();
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      Logger.log('Attempt to fetch email: ' + attempt);
      for (const event of eventTypes) {
        const response = await axios.get(`https://api.mailgun.net/v3/${domain}/events`, {
          auth: {
            username: 'api',
            password: apiKey
          },
          params: {
            event,
            recipient: email,
            limit: 10,
            begin: now.toUTCString() // Fetch emails only from this point in time
          }
        });

        if (response.data.items && response.data.items.length > 0) {
          for (const item of response.data.items) {
            const emailDataUrl = item['storage']['url'];
            const emailId = item['id'];

            if (!this.processedEmails.has(emailId)) {
              const emailContent = await axios.get(emailDataUrl, {
                auth: {
                  username: 'api',
                  password: apiKey
                }
              });

              let bodyPlain = emailContent.data['body-plain'];

              if (bodyPlain === 'superads-team-invite-2') {
                bodyPlain = JSON.parse(emailContent.data['X-Mailgun-Template-Variables'])?.link;
              }

              Logger.log('Email has an event type: ' + event);

              // Mark email as processed
              this.processedEmails.add(emailId);

              // Delete the email after reading it
              await this.deleteEmail(emailDataUrl, apiKey);

              return bodyPlain;
            }
          }
        }
      }
      // Wait before retrying
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    throw new Error('No stored emails found after multiple attempts.');
  }

  extractVerificationCode(bodyPlain: string): string | null {
    const codeRegex = /\b\d{6}\b/;
    const codeMatch = bodyPlain.match(codeRegex);
    return codeMatch ? codeMatch[0] : null;
  }

  extractAcceptInviteButton(bodyPlain: string): string | null {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = bodyPlain.match(urlRegex);
    const result = urls ? urls[0] : null;
    return result ? result.replace(config.prodUrl, config.previewURL) : null;
  }

  async deleteEmail(emailDataUrl: string, apiKey: string): Promise<void> {
    try {
      await axios.delete(emailDataUrl, {
        auth: {
          username: 'api',
          password: apiKey
        }
      });
      Logger.log('Email deleted successfully.');
    } catch (error) {
      Logger.log('Failed to delete email:' + error);
      console.error('Failed to delete email:', error);
    }
  }
}
