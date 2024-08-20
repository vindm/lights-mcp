export interface Message {
  id: string;
  content: string | null;
  timestamp: string | null;
  suggestions: string[] | null;
  role: 'user' | 'assistant';
  image: string | null;
  ads: Ad[];
}

export interface Ad {
  id: string;
  image: string | null;
  image_s3_key: string | null;
  status: 'pending' | 'succeeded' | 'failed' | null;
  inputs: Record<string, any> | null;
  outputs: Record<string, any> | null;
  txt2img_prompt: string | null;
}

export interface Chat {
  id: string;
  created_at: string;
  title: string;
  messages: Message[];
  details: Record<string, any> | null;
  brand_id: string | null;
}
