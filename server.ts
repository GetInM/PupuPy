import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { analyzeReceiptLocally } from './src/services/receipt/aiReceiptFilter';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

// Initialize GoogleGenAI client with standard aistudio-build telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

async function startServer() {
  const app = express();

  // Allow larger payload for base64 receipt images
  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  // --------------------------------------------------------------------------
  // AI Fake Receipt Filter API
  // --------------------------------------------------------------------------
  app.post('/api/receipts/verify', async (req, res) => {
    try {
      const {
        userId,
        payerName,
        payerPhone,
        payerEmail,
        provider,
        plan,
        amountETB,
        imageBase64,
        fileName,
        mimeType = 'image/jpeg',
      } = req.body;

      if (!imageBase64 || !provider || !amountETB) {
        return res.status(400).json({
          error: 'Missing required receipt verification parameters',
        });
      }

      // If GEMINI_API_KEY is configured, run Gemini 4 Hydrogen multimodal audit
      if (process.env.GEMINI_API_KEY) {
        try {
          // Clean base64 string
          const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '');
          const cleanMime = mimeType.replace(/^data:/, '').split(';')[0] || 'image/jpeg';

          const prompt = `Inspect this payment receipt image for authenticity.
Context:
- Claimed Provider: ${provider} (Commercial Bank of Ethiopia or Telebirr)
- Claimed Payer Full Name: "${payerName}"
- Claimed Phone Number: "${payerPhone}"
- Claimed Amount in ETB: ${amountETB} ETB
- Claimed Plan: ${plan}
- Uploaded File Name: "${fileName || 'receipt.jpg'}"

Perform thorough forensic check:
1. Provider Verification: Is this a genuine Commercial Bank of Ethiopia (CBE) transfer slip (Mobile Banking, Internet Banking, or CBE Birr) or a genuine Telebirr (Ethio telecom) payment receipt?
2. Fraud & Tampering: Check for altered typography, mismatched fonts in the amount or transaction ID, cloned background patches, digital erase marks, or fake web receipt templates.
3. OCR Extraction: Extract the Transaction ID / Reference (FT number for CBE or Telebirr transaction ID), Payer Name, Phone Number, Amount in ETB, and Transaction Date.
4. Cross-Verification: Compare extracted details against the claimed details.

Respond ONLY with valid JSON with this exact structure:
{
  "isAuthentic": boolean,
  "confidenceScore": number (0 to 100),
  "riskLevel": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
  "detectedProvider": "CBE" | "TELEBIRR" | "UNKNOWN",
  "extractedTxId": string,
  "extractedPayerName": string,
  "extractedPhone": string,
  "extractedAmountETB": number,
  "extractedDate": string,
  "validationChecks": {
    "isProviderValid": boolean,
    "isAmountMatching": boolean,
    "isPayerMatching": boolean,
    "isTransactionIdValid": boolean,
    "isTamperDetected": boolean
  },
  "fraudFlags": string[],
  "summaryReason": string
}`;

          const interaction = await ai.interactions.create({
            model: 'gemini-4-hydrogen',
            input: [
              {
                type: 'image',
                mime_type: cleanMime,
                data: cleanBase64,
              },
              {
                type: 'text',
                text: prompt,
              },
            ],
            system_instruction:
              'You are a senior Ethiopian forensic financial auditor and fake receipt detection system specializing in Commercial Bank of Ethiopia (CBE) and Telebirr (Ethio telecom) transfer receipts. Return only valid structured JSON.',
            store: false,
            response_format: {
              type: 'text',
              mime_type: 'application/json',
            },
          });

          const rawText = interaction.output_text?.trim() || '';
          if (rawText) {
            const parsed = JSON.parse(rawText);
            return res.json({
              success: true,
              aiAnalysis: {
                ...parsed,
                analyzedAt: new Date().toISOString(),
              },
            });
          }
        } catch (geminiError: any) {
          console.warn('Gemini API call failed, falling back to local forensic analyzer:', geminiError?.message || geminiError);
        }
      }

      // Local forensic fallback analyzer
      const localAnalysis = analyzeReceiptLocally({
        userId: userId || 'anonymous',
        payerName: payerName || 'Payer',
        payerPhone: payerPhone || '',
        payerEmail: payerEmail || '',
        provider,
        plan,
        amountETB: Number(amountETB),
        imageBase64,
        fileName: fileName || 'receipt.jpg',
      });

      return res.json({
        success: true,
        aiAnalysis: localAnalysis,
      });
    } catch (err: any) {
      console.error('Receipt verification endpoint error:', err);
      return res.status(500).json({
        error: 'Failed to verify receipt',
        details: err?.message,
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      providerSupport: ['CBE', 'TELEBIRR'],
      aiFilterEnabled: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  // --------------------------------------------------------------------------
  // Vite Integration (Dev) or Static Serving (Prod)
  // --------------------------------------------------------------------------
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PupuPy Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
