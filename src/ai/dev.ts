import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-previous-conversation.ts';
import '@/ai/flows/detect-crisis-keywords.ts';
import '@/ai/flows/generate-chat-response.ts';
