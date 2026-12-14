import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Dedicated v1beta Gemini TTS client initialized once at module scope.
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

type CharacterId = 'narrator' | 'farmer' | 'king' | 'son1' | 'son2' | 'son3';

interface VoiceProfile {
  voiceName: 'Kore' | 'Charon' | 'Fenrir' | 'Puck' | 'Zephyr';
  style: string;
  model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts';
}

// Locked character-to-voice registry ensuring strict vocal consistency across scenes and replays.
const CHARACTER_VOICE_PROFILES: Record<CharacterId, VoiceProfile> = {
  narrator: {
    voiceName: 'Kore',
    style:
      'Speak in clear, warm, expressive standard Telugu like a caring primary school teacher telling a classic moral folk story to children. Clear Telugu diction, gentle storytelling rhythm, natural pauses.',
    model: 'gemini-3.8-flash-tts',
  },
  farmer: {
    voiceName: 'Charon',
    style:
      'Speak in authentic, gentle, slightly weary elder fatherly Telugu. A caring rural farmer worried by drought yet hopeful for his clever sons. Warm, measured, older male cadence.',
    model: 'gemini-3.8-flash-tts',
  },
  king: {
    voiceName: 'Fenrir',
    style:
      'Speak in majestic, deep, regal Telugu like a wise and dignified king in a royal durbar court. Authoritative, resonant, composed, with warm royal appreciation when praising cleverness.',
    model: 'gemini-3.8-flash-tts',
  },
  son1: {
    voiceName: 'Puck',
    style:
      'Speak in crisp, bright, eager youthful Telugu like an alert, observant eldest teenage son answering a king respectfully and promptly. Clear, confident, energetic young male voice.',
    model: 'gemini-3.8-flash-tts',
  },
  son2: {
    voiceName: 'Zephyr',
    style:
      'Speak in calm, thoughtful, attentive young Telugu like a sharp-eared middle brother carefully explaining a subtle clue he heard. Soft-spoken, clear, analytical young voice.',
    model: 'gemini-3.8-flash-tts',
  },
  son3: {
    voiceName: 'Puck',
    style:
      'Speak in warm, smiling, clever, self-assured Telugu like the youngest brother connecting all clues together with a joyful aha-moment. Slightly slower, articulate, triumphant and respectful.',
    model: 'gemini-3.8-flash-tts',
  },
};

const VOCAB_VOICE_PROFILE: VoiceProfile = {
  voiceName: 'Kore',
  style:
    'Pronounce the Telugu word and meaning slowly, crisply, and clearly for primary government school students learning Telugu vocabulary.',
  model: 'gemini-3.8-flash-lite-tts',
};

// Bounded in-memory LRU cache so repeated classroom playback is instant and 100% consistent.
const MAX_CACHE_ENTRIES = 120;
const audioCache = new Map<string, string>();

function setCachedAudio(key: string, base64Wav: string) {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  }
  audioCache.set(key, base64Wav);
  if (audioCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) {
      audioCache.delete(oldestKey);
    }
  }
}

async function generateSpeechWithRetry(
  text: string,
  profile: VoiceProfile,
  maxAttempts = 3
): Promise<string> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ttsAi.models.generateContent({
        model: profile.model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style: profile.style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: profile.voiceName,
              },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        throw new Error('No audio data returned from Gemini TTS.');
      }

      return base64Audio;
    } catch (err: unknown) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      const isRetryable =
        status === 429 || (typeof status === 'number' && status >= 500);
      if (!isRetryable || attempt === maxAttempts) {
        break;
      }
      const delayMs = 450 * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/tts/speak', async (req, res) => {
    try {
      const { text, characterId, mode } = req.body as {
        text?: string;
        characterId?: CharacterId;
        mode?: 'story' | 'vocab';
      };

      if (!text || typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Text is required for Telugu speech synthesis.' });
        return;
      }

      const trimmedText = text.trim().slice(0, 600);
      const isVocab = mode === 'vocab';
      const resolvedCharId: CharacterId =
        characterId && characterId in CHARACTER_VOICE_PROFILES
          ? characterId
          : 'narrator';
      const profile = isVocab
        ? VOCAB_VOICE_PROFILE
        : CHARACTER_VOICE_PROFILES[resolvedCharId];

      const cacheKey = `${isVocab ? 'vocab' : resolvedCharId}::${profile.model}::${profile.voiceName}::${trimmedText}`;
      const cached = audioCache.get(cacheKey);
      if (cached) {
        res.json({
          audioBase64: cached,
          mimeType: 'audio/wav',
          voiceName: profile.voiceName,
          characterId: resolvedCharId,
          cached: true,
        });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured. Please check the Settings > Secrets panel.',
        });
        return;
      }

      const audioBase64 = await generateSpeechWithRetry(trimmedText, profile);
      setCachedAudio(cacheKey, audioBase64);

      res.json({
        audioBase64,
        mimeType: 'audio/wav',
        voiceName: profile.voiceName,
        characterId: resolvedCharId,
        cached: false,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate Telugu speech audio.';
      const status = (err as { status?: number })?.status;
      console.error('TTS generation error:', err);
      res.status(status && status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
