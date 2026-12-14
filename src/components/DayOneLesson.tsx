import React, { useState } from 'react';
import {
  Volume2,
  Loader2,
  CheckCircle2,
  RotateCcw,
  FileText,
  ArrowUp,
  ArrowDown,
  Play,
} from 'lucide-react';
import {
  CharacterId,
  DAY_ONE_TIMELINE,
  SEQUENCE_EVENTS,
  TEXTBOOK_META,
  VOCABULARY_LIST,
} from '../data/storyData';

interface DayOneLessonProps {
  showEnglish: boolean;
  onSpeakText: (
    text: string,
    characterId: CharacterId,
    mode?: 'story' | 'vocab'
  ) => Promise<void>;
  onJumpToTheatre: () => void;
}

const INITIAL_SCRAMBLED_IDS = ['seq-3', 'seq-1', 'seq-4', 'seq-2'];

export const DayOneLesson: React.FC<DayOneLessonProps> = ({
  showEnglish,
  onSpeakText,
  onJumpToTheatre,
}) => {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [showPdf, setShowPdf] = useState(false);

  const [orderedIds, setOrderedIds] = useState<string[]>(INITIAL_SCRAMBLED_IDS);
  const [sequenceChecked, setSequenceChecked] = useState(false);

  const handleSpeak = async (
    id: string,
    text: string,
    mode: 'story' | 'vocab' = 'vocab'
  ) => {
    setAudioError(null);
    setSpeakingId(id);
    try {
      await onSpeakText(text, 'narrator', mode);
    } catch (err: unknown) {
      setAudioError(
        err instanceof Error ? err.message : 'Unable to play Telugu pronunciation.'
      );
    } finally {
      setSpeakingId((prev) => (prev === id ? null : prev));
    }
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= orderedIds.length) return;
    const next = [...orderedIds];
    [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
    setOrderedIds(next);
    setSequenceChecked(false);
  };

  const orderedEvents = orderedIds.map(
    (id) => SEQUENCE_EVENTS.find((e) => e.id === id)!
  );
  const isSequenceCorrect = orderedEvents.every(
    (item, idx) => item.correctOrder === idx + 1
  );

  return (
    <div className="space-y-8">
      {/* Day 1 Header & 45-Minute Government School Period Breakdown */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 mb-1">
              రేపు — మొదటి రోజు పాఠ్య ప్రణాళిక · 45 నిమిషాల పీరియడ్
            </p>
            <h2 className="text-2xl font-bold text-slate-900 font-telugu">
              రోజు 1: కథా పరిచయం, శ్రవణం, పఠనం & పదజాలం
            </h2>
            {showEnglish && (
              <p className="text-sm text-slate-500 mt-1">
                Day 1 (Tomorrow): Story Introduction, Synchronized Listening, Textbook Reading & Key Vocabulary
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onJumpToTheatre}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>కథా రంగస్థలం తెరువు</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {DAY_ONE_TIMELINE.map((slot) => (
            <div
              key={slot.step}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums mb-2">
                  <span className="font-semibold text-slate-700">{slot.step}.</span>
                  <span>{slot.durationMinutes} నిమిషాలు</span>
                </div>
                <h3 className="font-semibold text-slate-900 text-sm font-telugu">
                  {slot.titleTelugu}
                </h3>
                {showEnglish && (
                  <p className="text-xs text-slate-500 mt-0.5">{slot.titleEnglish}</p>
                )}
                <p className="text-xs text-slate-600 mt-2 font-telugu leading-relaxed">
                  {slot.activityTelugu}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {audioError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {audioError}
        </div>
      )}

      {/* Verbatim Government Textbook Reading + Original Scanned Textbook Reference */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-telugu">
              పాఠ్యపుస్తక మూల పాఠం — ఆదర్శ పఠనం
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              రచయిత్రి: {TEXTBOOK_META.authorTelugu} · చిత్రకారుడు: {TEXTBOOK_META.illustratorTelugu}
              {showEnglish ? ' · Click Listen to model clear Telugu reading' : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPdf((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>{showPdf ? 'మూల పుస్తక పేజీ మూసివేయి' : 'మూల పుస్తక పేజీ చూడు (PDF)'}</span>
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {TEXTBOOK_META.paragraphsVerbatim.map((para, idx) => {
            const paraKey = `para-${idx}`;
            const isSpeaking = speakingId === paraKey;
            return (
              <div
                key={paraKey}
                className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/80"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    పేరా {idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(paraKey, para, 'story')}
                    disabled={speakingId !== null && !isSpeaking}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-200 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSpeaking ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-700" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-blue-700" />
                    )}
                    <span>{isSpeaking ? 'వినిపిస్తోంది...' : 'పేరా వినండి'}</span>
                  </button>
                </div>
                <p className="font-telugu text-base sm:text-lg text-slate-900 leading-loose">
                  {para}
                </p>
              </div>
            );
          })}
        </div>

        {showPdf && (
          <div className="mt-5 pt-5 border-t border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-slate-600">
                అసలు పాఠ్యపుస్తక పుట (Page 4 · Writer: Dr. A. Vijayalaxmi)
              </p>
              <a
                href={TEXTBOOK_META.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-blue-700 hover:underline"
              >
                కొత్త ట్యాబ్‌లో తెరువు
              </a>
            </div>
            <div className="w-full h-[540px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                src={TEXTBOOK_META.pdfPath}
                title="తెలివితేటలు అసలు పాఠ్యపుస్తక పుట"
                className="w-full h-full"
              />
            </div>
          </div>
        )}
      </section>

      {/* Interactive Vocabulary Pronunciation Board */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="pb-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 font-telugu">
            కఠిన పదాలు — అర్థాలు & ఉచ్చారణ సాధన
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {showEnglish
              ? 'Tap any vocabulary card to hear clear Telugu pronunciation and meaning'
              : 'ఏ పదాన్నైనా తాకి దాని స్పష్టమైన తెలుగు ఉచ్చారణ మరియు అర్థం వినండి'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {VOCABULARY_LIST.map((item) => {
            const isSpeaking = speakingId === item.id;
            return (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-telugu text-lg font-bold text-slate-900">
                        {item.word}
                      </h4>
                      <p className="text-xs text-slate-500 font-telugu">
                        {item.syllables}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          item.id,
                          `${item.word}. అర్థం: ${item.meaningTelugu}.`,
                          'vocab'
                        )
                      }
                      disabled={speakingId !== null && !isSpeaking}
                      className="p-2 rounded-lg border border-slate-200 text-blue-700 hover:bg-blue-50 disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
                      aria-label={`Listen to ${item.word}`}
                      title="ఉచ్చారణ వినండి"
                    >
                      {isSpeaking ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <p className="mt-2.5 text-sm text-slate-800 font-telugu">
                    {item.meaningTelugu}
                  </p>
                  {showEnglish && (
                    <p className="text-xs text-slate-500 mt-1">
                      {item.transliteration} · {item.meaningEnglish}
                    </p>
                  )}
                </div>
                <p className="text-xs text-slate-600 pt-2.5 border-t border-slate-100 font-telugu">
                  {item.exampleTelugu}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Day 1 Classroom Activity: Story Sequencing */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-telugu">
              రోజు 1 కృత్యం: కథా సంఘటనలను సరైన వరుసలో అమర్చండి
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {showEnglish
                ? 'Use the up/down arrows to arrange the 4 story events in chronological order'
                : 'పైకి, కిందకు బాణాలను ఉపయోగించి 4 సంఘటనలను కథ ప్రకారం వరుసలో పెట్టండి'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOrderedIds(INITIAL_SCRAMBLED_IDS);
                setSequenceChecked(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>మళ్ళీ అమర్చు</span>
            </button>
            <button
              type="button"
              onClick={() => setSequenceChecked(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>క్రమం సరిచూడు</span>
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {orderedEvents.map((ev, idx) => {
            const isPositionRight = ev.correctOrder === idx + 1;
            return (
              <div
                key={ev.id}
                className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-colors ${
                  sequenceChecked
                    ? isPositionRight
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-amber-50/70 border-amber-300'
                    : 'bg-slate-50/60 border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700 tabular-nums shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-telugu text-sm sm:text-base text-slate-900">
                      {ev.telugu}
                    </p>
                    {showEnglish && (
                      <p className="text-xs text-slate-500 mt-0.5">{ev.english}</p>
                    )}
                    {sequenceChecked && (
                      <p
                        className={`text-xs font-medium mt-1 ${
                          isPositionRight ? 'text-emerald-800' : 'text-amber-800'
                        }`}
                      >
                        {isPositionRight
                          ? 'సరైన స్థానం ✓'
                          : 'మరోసారి ఆలోచించి స్థానం మార్చండి'}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    aria-label="Move event up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === orderedEvents.length - 1}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    aria-label="Move event down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {sequenceChecked && isSequenceCorrect && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 font-telugu font-medium">
            అద్భుతం! కథలోని నాలుగు సంఘటనలను పూర్తిగా సరైన క్రమంలో అమర్చారు.
          </div>
        )}
      </section>
    </div>
  );
};
