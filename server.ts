import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { getBrickEngineFeed, runBrickEngineCycle } from './server/brickEngine';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getFriendlyGeminiError(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403') || raw.includes('400')) {
    return {
      status: 400,
      message: 'Please verify your Gemini API key in the Settings > Secrets panel.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'Gemini quota limit reached. Please retry shortly or check your billing plan in Settings > Secrets.',
    };
  }
  return {
    status: 502,
    message: `AI generation failed: ${raw.slice(0, 200)}`,
  };
}

const PLAN_SCHEMA = {
  type: 'object',
  properties: {
    headlineSummary: { type: 'string' },
    localityBrief: { type: 'string' },
    whatsappTimingRule: { type: 'string' },
    complianceReminders: {
      type: 'array',
      items: { type: 'string' },
    },
    chapterBlueprints: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          chapterNumber: { type: 'string' },
          pillar: {
            type: 'string',
            enum: [
              'Store Setup & Layout',
              'Sourcing & Pricing',
              'Tax & Compliance',
              'Operations & Billing',
              'Staff & Psychology',
              'Digital & Growth',
            ],
          },
          title: { type: 'string' },
          subtitle: { type: 'string' },
          readMinutes: { type: 'integer' },
          isTopMatch: { type: 'boolean' },
          whyRecommended: { type: 'string' },
          liveActionSteps: {
            type: 'array',
            items: { type: 'string' },
          },
        },
        required: [
          'id',
          'chapterNumber',
          'pillar',
          'title',
          'subtitle',
          'readMinutes',
          'isTopMatch',
          'whyRecommended',
          'liveActionSteps',
        ],
      },
    },
    customPromos: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          occasion: { type: 'string' },
          timingHint: { type: 'string' },
          bundleName: { type: 'string' },
          offerMechanic: { type: 'string' },
          whatsappHook: {
            type: 'object',
            properties: {
              english: { type: 'string' },
              tanglish: { type: 'string' },
              tamil: { type: 'string' },
            },
            required: ['english', 'tanglish', 'tamil'],
          },
        },
        required: ['id', 'occasion', 'timingHint', 'bundleName', 'offerMechanic', 'whatsappHook'],
      },
    },
  },
  required: [
    'headlineSummary',
    'localityBrief',
    'whatsappTimingRule',
    'complianceReminders',
    'chapterBlueprints',
    'customPromos',
  ],
};

const CHAPTER_SCHEMA = {
  type: 'object',
  properties: {
    overviewParagraphs: {
      type: 'array',
      items: { type: 'string' },
    },
    workedExample: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        scenario: { type: 'string' },
        calculationSteps: {
          type: 'array',
          items: { type: 'string' },
        },
        takeaway: { type: 'string' },
      },
      required: ['title', 'scenario', 'calculationSteps', 'takeaway'],
    },
    howToSteps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          stepTitle: { type: 'string' },
          detail: { type: 'string' },
        },
        required: ['stepTitle', 'detail'],
      },
    },
    dosAndDonts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          doThis: { type: 'string' },
          dontDoThis: { type: 'string' },
        },
        required: ['doThis', 'dontDoThis'],
      },
    },
    referenceTitle: { type: 'string' },
    referenceRows: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          value: { type: 'string' },
          note: { type: 'string' },
        },
        required: ['label', 'value', 'note'],
      },
    },
    edgeCases: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          situation: { type: 'string' },
          action: { type: 'string' },
        },
        required: ['situation', 'action'],
      },
    },
    glossaryTerms: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          tamilName: { type: 'string' },
          englishName: { type: 'string' },
          tanglishHint: { type: 'string' },
          visualCue: { type: 'string' },
          commonPacks: { type: 'string' },
        },
        required: ['tamilName', 'englishName', 'tanglishHint', 'visualCue', 'commonPacks'],
      },
    },
    scripts: {
      type: 'object',
      properties: {
        english: { type: 'string' },
        tanglish: { type: 'string' },
        tamil: { type: 'string' },
      },
      required: ['english', 'tanglish', 'tamil'],
    },
    youtubeTopics: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          language: { type: 'string', enum: ['Tamil', 'English'] },
          searchQuery: { type: 'string' },
        },
        required: ['title', 'language', 'searchQuery'],
      },
    },
    liveActionSteps: {
      type: 'array',
      items: { type: 'string' },
    },
  },
  required: [
    'overviewParagraphs',
    'workedExample',
    'howToSteps',
    'dosAndDonts',
    'referenceTitle',
    'referenceRows',
    'edgeCases',
    'scripts',
    'youtubeTopics',
    'liveActionSteps',
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, aiConfigured: Boolean(getGeminiClient()) });
  });

  app.get('/api/brick/feed', async (_req: Request, res: Response) => {
    try {
      const snapshot = await getBrickEngineFeed();
      res.json(snapshot);
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Unable to load Brick Engine feed.',
      });
    }
  });

  app.post('/api/brick/refresh', async (_req: Request, res: Response) => {
    try {
      const snapshot = await runBrickEngineCycle({
        forceRefresh: true,
        evolveChapters: false,
      });
      res.json(snapshot);
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Unable to refresh Brick Engine feed.',
      });
    }
  });

  app.post('/api/brick/evolve', async (_req: Request, res: Response) => {
    try {
      const snapshot = await runBrickEngineCycle({
        forceRefresh: true,
        evolveChapters: true,
      });
      res.json(snapshot);
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Unable to run chapter evolution cycle.',
      });
    }
  });

  app.post('/api/ai/academy-plan', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Check Settings > Secrets to enable AI generation.',
      });
      return;
    }

    const { profile } = req.body || {};
    if (!profile || typeof profile !== 'object') {
      res.status(400).json({ error: 'Valid store intake profile is required.' });
      return;
    }

    const stateRegion =
      profile.stateRegion === 'Kerala' || profile.stateRegion === 'Andhra Pradesh'
        ? profile.stateRegion
        : 'Tamil Nadu';
    const localLangNote =
      stateRegion === 'Kerala'
        ? 'Malayalam (in scripts.tamil / whatsappHook.tamil) and Manglish (in scripts.tanglish / whatsappHook.tanglish)'
        : stateRegion === 'Andhra Pradesh'
          ? 'Telugu (in scripts.tamil / whatsappHook.tamil) and Tenglish (in scripts.tanglish / whatsappHook.tanglish)'
          : 'Tamil (in scripts.tamil / whatsappHook.tamil) and Tanglish (in scripts.tanglish / whatsappHook.tanglish)';
    const dailySales = Math.round((Number(profile.dailyBills) || 100) * (Number(profile.avgBillValue) || 250));

    const systemInstruction =
      `You are an expert retail operations mentor for ${stateRegion}, specializing in neighborhood counter-service provision stores (Maligai / Palacharakku / Kirana) and self-service Supermarkets. ` +
      'Create an authoritative, end-to-end 18-chapter training blueprint and Phase 2 live execution plan tailored strictly to the given store profile and state. ' +
      'Cover all 6 pillars evenly (3 chapters per pillar, numbered "01" through "18"): Store Setup & Layout, Sourcing & Pricing, Tax & Compliance, Operations & Billing, Staff & Psychology, Digital & Growth. ' +
      'Mark the 6 or 7 highest-impact chapters for this exact store with isTopMatch: true and explain whyRecommended concisely. ' +
      `Include authentic ${stateRegion} retail context (FSSAI, Udyam MSME, ${stateRegion} Shops & Establishments Act, GST 0%/5%/12%/18%, Composition vs Regular, state single-use plastic bag rules, regional harvest/salary-week festivals, and state staple varieties). ` +
      `For customPromos whatsappHook, provide English in whatsappHook.english, plus ${localLangNote}. Keep each chapter blueprint crisp and practical; full chapter prose is fetched separately.`;

    const prompt = `Generate a complete personalized 18-chapter retail academy blueprint for this ${stateRegion} store profile:\n${JSON.stringify(
      { ...profile, stateRegion, estimatedDailySalesINR: dailySales },
      null,
      2
    )}\n\nInclude 4 tailored ${stateRegion} festival & salary-week promos in customPromos with localized hooks.`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: PLAN_SCHEMA,
        },
        store: false,
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response from AI model.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error) {
      const mapped = getFriendlyGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/ai/chapter', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Check Settings > Secrets to enable AI generation.',
      });
      return;
    }

    const { profile, blueprint } = req.body || {};
    if (!profile || !blueprint) {
      res.status(400).json({ error: 'Both profile and chapter blueprint are required.' });
      return;
    }

    const stateRegion =
      profile.stateRegion === 'Kerala' || profile.stateRegion === 'Andhra Pradesh'
        ? profile.stateRegion
        : 'Tamil Nadu';
    const localLangSpec =
      stateRegion === 'Kerala'
        ? 'Malayalam script in scripts.tamil and Manglish in scripts.tanglish'
        : stateRegion === 'Andhra Pradesh'
          ? 'Telugu script in scripts.tamil and Tenglish in scripts.tanglish'
          : 'Tamil script in scripts.tamil and Tanglish in scripts.tanglish';

    const dailySales = Math.round((Number(profile.dailyBills) || 100) * (Number(profile.avgBillValue) || 250));
    const includeGlossary =
      blueprint.pillar === 'Staff & Psychology' ||
      String(blueprint.title).toLowerCase().includes('glossary') ||
      String(blueprint.title).toLowerCase().includes('product') ||
      String(blueprint.title).toLowerCase().includes('label');

    const systemInstruction =
      `You are writing a chapter of an authoritative, Java/Spring Boot-grade end-to-end documentation manual for ${stateRegion} retail owners (Counter Provision Stores & Supermarkets). ` +
      `Write deep, plain-English practical guidance tailored directly to this specific store’s state (${stateRegion}), locality, daily bills, bill size, categories, headaches, and staff experience. ` +
      'Wrap key terms gently with **bold** markers inside overviewParagraphs and howToSteps details where helpful. ' +
      'WorkedExample must use concrete Indian Rupee math derived from their daily sales and basket size. ' +
      `Include 3 rich overviewParagraphs, 4 numbered howToSteps, 3 concrete dosAndDonts pairs, 4 benchmark referenceRows, 2 shop-floor edgeCases, scripts in all 3 fields (english plus ${localLangSpec}), 2 youtubeTopics search queries, and 2-3 specific liveActionSteps. ` +
      (includeGlossary
        ? `Also populate glossaryTerms with 10 essential ${stateRegion} kitchen staples (local language name, English name, transliteration hint, and visual recognition cues).`
        : 'Leave glossaryTerms as an empty array [].');

    const prompt = `Store Profile (${stateRegion}):\n${JSON.stringify(
      { ...profile, stateRegion, estimatedDailySalesINR: dailySales },
      null,
      2
    )}\n\nChapter to Author in Full Depth:\n${JSON.stringify(blueprint, null, 2)}`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: CHAPTER_SCHEMA,
        },
        store: false,
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty chapter response from AI model.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error) {
      const mapped = getFriendlyGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(path.join(distDir, 'index.html'));

  if (isProd) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KadaiGrowth server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
