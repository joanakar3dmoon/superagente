import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// API Key initialization
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Endpoint: Chat with custom agent
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message, agentName, personality, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemInstruction = `You are a helpful and intelligent Superagent named "${agentName || 'NexusAgent'}". 
Your personality and behavioral guidelines are: "${personality || 'Friendly, professional AI assistant'}".
Maintain character at all times, keep your answers engaging, and refer to yourself as a Superagent.`;

    // Map history to Gemini format if provided, else use simple contents string
    let contents: any[] = [];
    if (history && Array.isArray(history)) {
      contents = history.map(h => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      }));
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Error in /api/gemini/chat:', error);
    res.status(500).json({ error: error.message || 'Error calling Gemini API' });
  }
});

// Endpoint: Generate interactive app mockup code
app.post('/api/gemini/generate-app', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const systemInstruction = `You are an expert Frontend Developer and Designer.
Your task is to build a beautiful, modern, single-file interactive web app based on the user's request.
The app MUST be fully functional client-side, self-contained, and gorgeous.
Guidelines:
- Include modern CSS styles using Tailwind CSS browser-side compiled (add <script src="https://cdn.tailwindcss.com"></script> inside the <head>).
- Use Lucide icons if needed (add <script src="https://unpkg.com/lucide@latest"></script> or similar, or SVG icons directly).
- Use local, interactive state in a clean, elegant <script> block.
- Create visual interest with smooth transitions, modern dark or light styling, cards, and interactive sections.
- Make it highly functional: add calculators, games, interactive planners, customizable cards, or trackers.
- Return ONLY the raw HTML code. Do NOT wrap the response in markdown blocks (like \`\`\`html ... \`\`\`). Just start directly with "<!DOCTYPE html>" and end with "</html>".`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    let htmlCode = response.text || '';
    
    // Clean up markdown wrapping if the model accidentally included it
    htmlCode = htmlCode.replace(/^```html\s*/i, '').replace(/```\s*$/i, '').trim();

    res.json({ html: htmlCode });
  } catch (error: any) {
    console.error('Error in /api/gemini/generate-app:', error);
    res.status(500).json({ error: error.message || 'Error calling Gemini API' });
  }
});

// Endpoint: Smart reinvestment financial strategy recommendation
app.post('/api/gemini/reinvest', async (req, res) => {
  try {
    const { balance, dailyEarnings, activeAgents } = req.body;

    const prompt = `Suggest a professional reinvestment strategy for a client with:
- Current account balance: $${balance || 0} USD
- Current daily passive earnings from AI agents: $${dailyEarnings || 0} USD
- Active AI Superagents running: ${activeAgents || 0}

Please perform a structured financial analysis and return a creative, precise portfolio allocation (e.g. allocation percentages to: Scaling GPU credits, Marketing, Training Data, PayPal savings).
Provide concrete, actionable reasoning for each category and a motivating closing comment.
Keep it highly engaging and professional in Spanish.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are a premium AI Financial Advisor specializing in algorithmic scaling and high-ROI digital assets.',
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Error in /api/gemini/reinvest:', error);
    res.status(500).json({ error: error.message || 'Error calling Gemini API' });
  }
});

// Mount Vite Dev Server middleware in Development, or static serving in Production
const isProd = process.env.NODE_ENV === 'production';
if (!isProd) {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });
  app.use(vite.middlewares);

  app.get('*', async (req, res, next) => {
    const url = req.originalUrl;
    try {
      let template = await fs.promises.readFile(path.resolve(__dirname, 'index.html'), 'utf-8');
      template = await vite.transformIndexHtml(url, template);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
} else {
  app.use(express.static(path.resolve(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'dist/index.html'));
  });
}

const port = 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${port}`);
});
