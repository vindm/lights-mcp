import OpenAI from 'openai';
import { config } from '#/src/config';

export const openAI = new OpenAI({
  apiKey: config.openaiApiKey
});
