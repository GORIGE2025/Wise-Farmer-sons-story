import React, { useState } from 'react';
import { Volume2, Loader2, ShieldCheck } from 'lucide-react';
import {
  CHARACTER_ORDER,
  CHARACTERS,
  CharacterId,
} from '../data/storyData';
import { CharacterAvatar } from './CharacterAvatar';

interface VoiceCastPanelProps {
  showEnglish: boolean;
  onSpeakSample: (
    text: string,
    characterId: CharacterId,
    onAmplitude?: (level: number) => void
  ) => Promise<void>;
}

export const VoiceCastPanel: React.FC<VoiceCastPanelProps> = ({
  showEnglish,
  onSpeakSample,
}) => {
  const [activeCharId, setActiveCharId] = useState<CharacterId | null>(null);
  const [liveLevel, setLiveLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleTestVoice = async (charId: CharacterId) => {
    const profile = CHARACTERS[charId];
    setError(null);
    setActiveCharId(charId);
    setLiveLevel(0);
    try {
      await onSpeakSample(profile.sampleLineTelugu, charId, (level) => {
        setLiveLevel(level);
      });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to synthesize sample Telugu voice.'
      );
    } finally {
      setActiveCharId((prev) => (prev === charId ? null : prev));
      setLiveLevel(0);
    }
  };

  return (
    <section className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900 font-telugu">
              పాత్రల తెలుగు స్వర స్థిరత్వం (Character Voice Consistency)
            </h2>
            <p className="text-sm text-slate-600 mt-1 font-telugu">
              ప్రతి పాత్రకు ప్రత్యేకమైన Gemini తెలుగు స్వరం మరియు భావ ప్రకటన శైలిని స్థిరంగా కేటాయించాము.
              కథ మొత్తం, పునశ్చరణ మరియు పాత్రాభినయంలో ప్రతి పాత్ర ఒకే గుర్తుపట్టదగిన స్వరంతో మాట్లాడుతుంది.
            </p>
            {showEnglish && (
              <p className="text-xs text-slate-500 mt-1.5">
                Every character is locked to a consistent Gemini TTS voice profile and Telugu persona direction across all 11 story beats, replays, and classroom drills.
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
            <span>6 పాత్రలు · స్థిరమైన స్వర నమోదు</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CHARACTER_ORDER.map((charId) => {
          const char = CHARACTERS[charId];
          const isSpeaking = activeCharId === charId;
          return (
            <article
              key={charId}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <CharacterAvatar
                    characterId={charId}
                    speaking={isSpeaking}
                    audioLevel={isSpeaking ? liveLevel : 0}
                    size={60}
                    className="shrink-0"
                  />
                  <div className="min-w-0">
                    <h3
                      className="font-telugu text-lg font-bold truncate"
                      style={{ color: char.accentColor }}
                    >
                      {char.teluguName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {char.roleTelugu}
                      {showEnglish ? ` · ${char.englishName}` : ''}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Locked Voice: <strong className="text-slate-800">{char.voiceName}</strong>
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-xs text-slate-600 font-telugu">
                  {char.voiceTraitTelugu}
                  {showEnglish && (
                    <span className="block text-slate-500 font-sans mt-0.5">
                      {char.voiceTraitEnglish}
                    </span>
                  )}
                </p>

                <div className="mt-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="font-telugu text-sm text-slate-900 leading-relaxed">
                    “{char.sampleLineTelugu}”
                  </p>
                  {showEnglish && (
                    <p className="text-xs text-slate-500 mt-1">
                      “{char.sampleLineEnglish}”
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleTestVoice(charId)}
                disabled={activeCharId !== null && !isSpeaking}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-200 text-slate-900 text-sm font-medium transition-colors disabled:opacity-45 cursor-pointer"
              >
                {isSpeaking ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-blue-700" />
                    <span>తెలుగు స్వరం వినిపిస్తోంది...</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-blue-700" />
                    <span>స్వరం వినండి</span>
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
