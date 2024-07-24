import axios from 'axios';
import { config } from './config';

export class EmailHelper {
  constructor() {
    console.log('Receive email from mailgun');
  }

  async fetchEmail(email: string) {
    const apiKey = config.mailgunAPIKey;
    const domain = config.mailgunDomain;
    const maxRetries = 5;
    const delay = 5000; // 5 seconds
    // here stored all possible event types just for future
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
  
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      console.log('Attempt to fetch email: ' + attempt);
      for (const event of eventTypes) {
        const response = await axios.get(`https://api.mailgun.net/v3/${domain}/events`, {
          auth: {
            username: 'api',
            password: apiKey
          },
          params: {
            event,
            recipient: email,
            limit: 10 // Limit the number of results to inspect
          }
        });
  
        if (response.data.items && response.data.items.length > 0) {
          const emailData = response.data.items[0]['storage']['url'];
          const emailContent = await axios.get(emailData, {
            auth: {
              username: 'api',
              password: apiKey
            }
          });
  
          const bodyPlain = emailContent.data['body-plain'];
          const verificationCode = this.extractVerificationCode(bodyPlain);
          console.log("Email has an event type: " + event);
          return bodyPlain;
        }
      }
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay));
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
    return urls ? urls[0] : null;
  }
}
