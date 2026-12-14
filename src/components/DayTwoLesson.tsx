import React, { useState } from 'react';
import {
  Volume2,
  Loader2,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  RotateCcw,
  Users,
  Mic,
  ArrowRight,
  Lock,
  Unlock,
} from 'lucide-react';
import {
  CHARACTERS,
  CharacterId,
  COMPREHENSION_QA,
  DAY_TWO_TIMELINE,
  QUIZ_QUESTIONS,
} from '../data/storyData';
import { CharacterAvatar } from './CharacterAvatar';

interface DayTwoLessonProps {
  showEnglish: boolean;
  mutedCharacters: Set<CharacterId>;
  onToggleMute: (charId: CharacterId) => void;
  onLaunchRolePlay: () => void;
  onSpeakText: (
    text: string,
    characterId: CharacterId,
    mode?: 'story' | 'vocab'
  ) => Promise<void>;
}

interface CandidateObject {
  id: string;
  telugu: string;
  english: string;
  isLight: boolean;
  isRound: boolean;
  isSummerOrchard: boolean;
}

const CANDIDATES: CandidateObject[] = [
  {
    id: 'stone',
    telugu: 'బండరాయి',
    english: 'Heavy Stone',
    isLight: false,
    isRound: false,
    isSummerOrchard: false,
  },
  {
    id: 'book',
    telugu: 'పుస్తకం',
    english: 'Book',
    isLight: true,
    isRound: false,
    isSummerOrchard: false,
  },
  {
    id: 'ball',
    telugu: 'రబ్బరు బంతి',
    english: 'Rubber Ball',
    isLight: true,
    isRound: true,
    isSummerOrchard: false,
  },
  {
    id: 'mango',
    telugu: 'మామిడికాయలు',
    english: 'Mangoes',
    isLight: true,
    isRound: true,
    isSummerOrchard: true,
  },
];

export const DayTwoLesson: React.FC<DayTwoLessonProps> = ({
  showEnglish,
  mutedCharacters,
  onToggleMute,
  onLaunchRolePlay,
  onSpeakText,
}) => {
  // Interactive 3-Clue Deduction Lab state
  const [clue1Active, setClue1Active] = useState(false);
  const [clue2Active, setClue2Active] = useState(false);
  const [clue3Active, setClue3Active] = useState(false);

  // Oral Q&A reveal state
  const [revealedQas, setRevealedQas] = useState<Set<string>>(new Set());
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Interactive 5-question MCQ Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const allCluesUnlocked = clue1Active && clue2Active && clue3Active;

  const isCandidateValid = (c: CandidateObject) => {
    if (clue1Active && !c.isLight) return false;
    if (clue2Active && !c.isRound) return false;
    if (clue3Active && !c.isSummerOrchard) return false;
    return true;
  };

  const handleSpeak = async (
    id: string,
    text: string,
    charId: CharacterId = 'narrator'
  ) => {
    setAudioError(null);
    setSpeakingId(id);
    try {
      await onSpeakText(text, charId, 'story');
    } catch (err: unknown) {
      setAudioError(
        err instanceof Error ? err.message : 'Unable to play Telugu audio right now.'
      );
    } finally {
      setSpeakingId((prev) => (prev === id ? null : prev));
    }
  };

  const toggleQa = (id: string) => {
    setRevealedQas((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-8">
      {/* Day 2 Header & 45-Min Period Timetable */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="pb-5 border-b border-slate-100">
          <p className="text-xs font-medium text-blue-700 mb-1">
            ఎల్లుండి — రెండవ రోజు పాఠ్య ప్రణాళిక · 45 నిమిషాల పీరియడ్
          </p>
          <h2 className="text-2xl font-bold text-slate-900 font-telugu">
            రోజు 2: తార్కిక ఆలోచన, ప్రశ్నలు–జవాబులు, పాత్రాభినయం & నీతి
          </h2>
          {showEnglish && (
            <p className="text-sm text-slate-500 mt-1">
              Day 2 (Day After Tomorrow): 3-Clue Logical Deduction Lab, Oral Q&A, Quiz, Live Classroom Role-Play & Moral
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {DAY_TWO_TIMELINE.map((slot) => (
            <div
              key={slot.step}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
            >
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
          ))}
        </div>
      </section>

      {audioError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {audioError}
        </div>
      )}

      {/* Interactive 3-Clue Mystery Box Deduction Lab */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-telugu">
              తెలివితేటల పెట్టె — 3 ఆధారాల తార్కిక ప్రయోగం
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {showEnglish
                ? 'Activate each brother’s clue one by one to eliminate impossible objects and unlock the box'
                : 'ప్రతి అన్నదమ్ముడి ఆధారాన్ని ఒక్కొక్కటిగా ఎంచుకుని పెట్టెలో ఏముందో కనుగొనండి'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setClue1Active(false);
              setClue2Active(false);
              setClue3Active(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>మళ్ళీ ప్రారంభించు</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
          {/* Three Interactive Brother Clue Toggles */}
          <div className="lg:col-span-7 space-y-3">
            {[
              {
                key: 'c1',
                charId: 'son1' as CharacterId,
                active: clue1Active,
                toggle: () => setClue1Active((v) => !v),
                titleTelugu: 'ఆధారం 1 · బరువు పరిశీలన (మొదటి కుమారుడు)',
                detailTelugu:
                  'భటుడు పెట్టెను తేలికగా మోసుకొచ్చాడు → లోపల తేలికైనవి ఉన్నాయి.',
                detailEnglish:
                  'Guard carried it effortlessly → Contents must be lightweight.',
                spokenText: CHARACTERS.son1.sampleLineTelugu,
              },
              {
                key: 'c2',
                charId: 'son2' as CharacterId,
                active: clue2Active,
                toggle: () => setClue2Active((v) => !v),
                titleTelugu: 'ఆధారం 2 · శబ్ద పరిశీలన (రెండవ కుమారుడు)',
                detailTelugu:
                  'లోపల దొర్లుతున్నట్లు వినిపించింది → అవి గుండ్రని వస్తువులు.',
                detailEnglish:
                  'Rolling sound heard inside → Objects must be round.',
                spokenText: CHARACTERS.son2.sampleLineTelugu,
              },
              {
                key: 'c3',
                charId: 'son3' as CharacterId,
                active: clue3Active,
                toggle: () => setClue3Active((v) => !v),
                titleTelugu: 'ఆధారం 3 · పరిసర పరిశీలన (మూడవ కుమారుడు)',
                detailTelugu:
                  'ఇది ఎండాకాలం + భటులు మామిడితోట వైపునుండి వచ్చారు → అవి మామిడికాయలు!',
                detailEnglish:
                  'Summer season + guards came from the mango orchard → Mangoes!',
                spokenText: CHARACTERS.son3.sampleLineTelugu,
              },
            ].map((clue) => {
              const isSpeaking = speakingId === clue.key;
              return (
                <div
                  key={clue.key}
                  className={`p-4 rounded-xl border transition-colors flex items-start justify-between gap-4 ${
                    clue.active
                      ? 'bg-blue-50/70 border-blue-300'
                      : 'bg-slate-50/60 border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={clue.toggle}
                    className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                  >
                    <CharacterAvatar characterId={clue.charId} size={44} className="shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-slate-900 font-telugu">
                        {clue.titleTelugu}
                      </p>
                      <p className="text-sm text-slate-700 font-telugu mt-1">
                        {clue.detailTelugu}
                      </p>
                      {showEnglish && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {clue.detailEnglish}
                        </p>
                      )}
                      <span
                        className={`inline-block mt-2 text-xs font-semibold ${
                          clue.active ? 'text-blue-700' : 'text-slate-500'
                        }`}
                      >
                        {clue.active ? 'ఆధారం జతచేయబడింది ✓' : 'జతచేయడానికి నొక్కండి'}
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeak(clue.key, clue.spokenText, clue.charId)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-blue-700 hover:bg-blue-50 shrink-0 cursor-pointer"
                    title="ఈ కుమారుడి స్వరం వినండి"
                    aria-label={`Play ${clue.titleTelugu}`}
                  >
                    {isSpeaking ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Live Elimination & Mystery Box Unlock Panel */}
          <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-bold text-slate-900 font-telugu">
                సాధ్యమయ్యే వస్తువులు
              </h4>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                {allCluesUnlocked ? (
                  <>
                    <Unlock className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-800">పెట్టె తెరుచుకుంది</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-slate-500" />
                    <span>పెట్టె మూసి ఉంది</span>
                  </>
                )}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {CANDIDATES.map((obj) => {
                const valid = isCandidateValid(obj);
                const isWinner = allCluesUnlocked && obj.id === 'mango';
                return (
                  <div
                    key={obj.id}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isWinner
                        ? 'bg-amber-50 border-amber-400 text-amber-950'
                        : valid
                          ? 'bg-white border-slate-200 text-slate-900'
                          : 'bg-slate-100/70 border-slate-200/60 text-slate-400 line-through opacity-60'
                    }`}
                  >
                    <p className="font-telugu font-bold text-base">{obj.telugu}</p>
                    {showEnglish && (
                      <p className="text-xs opacity-80">{obj.english}</p>
                    )}
                    <p className="text-[11px] mt-1.5 font-medium">
                      {isWinner
                        ? 'సరైన సమాధానం ✓'
                        : valid
                          ? 'సాధ్యమే'
                          : 'తొలగించబడింది ✕'}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-600 font-telugu leading-relaxed">
              {allCluesUnlocked
                ? 'మూడు ఆధారాలు కలిపినప్పుడు మిగిలిన ఏకైక వస్తువు: మామిడికాయలు! అందుకే ఐకమత్యంతో కూడిన పరిశీలన విజయాన్ని అందించింది.'
                : 'పై మూడు ఆధారాలను ఒక్కొక్కటిగా నొక్కి, ఏ వస్తువులు తొలగిపోతాయో విద్యార్థులతో చర్చించండి.'}
            </div>
          </div>
        </div>
      </section>

      {/* Oral Comprehension Q&A + Interactive MCQ Quiz Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Textbook Oral Questions & Model Answers */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 font-telugu">
              ప్రశ్నలు — జవాబులు (మౌఖిక సాధన)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {showEnglish
                ? 'Ask students first, then reveal and play the model Telugu answer'
                : 'ముందుగా విద్యార్థులను అడిగి, తరువాత సమాధానం చూపి వినిపించండి'}
            </p>
          </div>

          <div className="divide-y divide-slate-100 mt-2">
            {COMPREHENSION_QA.map((qa) => {
              const revealed = revealedQas.has(qa.id);
              const isSpeaking = speakingId === qa.id;
              return (
                <div key={qa.id} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-telugu text-sm sm:text-base font-semibold text-slate-900">
                        {qa.questionTelugu}
                      </p>
                      {showEnglish && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {qa.questionEnglish}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleQa(qa.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {revealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>దాచు</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>జవాబు</span>
                        </>
                      )}
                    </button>
                  </div>

                  {revealed && (
                    <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-3">
                      <div>
                        <p className="font-telugu text-sm text-slate-800 leading-relaxed">
                          {qa.answerTelugu}
                        </p>
                        {showEnglish && (
                          <p className="text-xs text-slate-500 mt-1">
                            {qa.answerEnglish}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSpeak(qa.id, qa.answerTelugu, 'narrator')}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-blue-700 hover:bg-blue-50 shrink-0 cursor-pointer"
                        aria-label="Listen to model answer"
                      >
                        {isSpeaking ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Class Assessment Quiz */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-telugu">
                తరగతి పరీక్ష (క్విజ్)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                స్కోరు: {correctCount} / {QUIZ_QUESTIONS.length} · జవాబులు ఇచ్చినవి: {answeredCount}
              </p>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAnswers({})}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
              >
                మళ్ళీ రాయి
              </button>
            )}
          </div>

          <div className="space-y-5 mt-4">
            {QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const isAnswered = chosen !== undefined;
              const isRight = chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/50"
                >
                  <p className="font-telugu text-sm font-semibold text-slate-900">
                    {qIdx + 1}. {q.questionTelugu}
                  </p>
                  {showEnglish && (
                    <p className="text-xs text-slate-500 mt-0.5">{q.questionEnglish}</p>
                  )}

                  <div className="mt-3 space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isCorrectOpt = oIdx === q.correctIndex;
                      let btnStyle =
                        'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
                      if (isAnswered) {
                        if (isCorrectOpt) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                        } else if (isSelected && !isCorrectOpt) {
                          btnStyle = 'bg-red-50 border-red-300 text-red-900';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: oIdx,
                            }))
                          }
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${btnStyle}`}
                        >
                          <span className="font-telugu">
                            {opt.telugu}
                            {showEnglish && (
                              <span className="text-xs opacity-70 ml-2 font-sans">
                                ({opt.english})
                              </span>
                            )}
                          </span>
                          {isAnswered && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                          )}
                          {isAnswered && isSelected && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p
                      className={`mt-2.5 text-xs font-telugu ${
                        isRight ? 'text-emerald-800' : 'text-amber-800'
                      }`}
                    >
                      {isRight ? 'సరైన జవాబు: ' : 'వివరణ: '}
                      {q.explanationTelugu}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Classroom Live Role-Play Studio & Moral / Homework */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-telugu flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-700" />
                <span>తరగతి పాత్రాభినయం (Role-Play Studio)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {showEnglish
                  ? 'Select any character role below to mute its AI voice so a student performs that role live on stage.'
                  : 'విద్యార్థి నటించే పాత్రను ఎంచుకుని మ్యూట్ చేయండి. మిగిలిన పాత్రలను యాప్ స్వయంగా వినిపిస్తుంది.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {(['farmer', 'king', 'son1', 'son2', 'son3'] as CharacterId[]).map(
              (cid) => {
                const c = CHARACTERS[cid];
                const isMuted = mutedCharacters.has(cid);
                return (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => onToggleMute(cid)}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isMuted
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CharacterAvatar characterId={cid} size={40} className="shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 font-telugu truncate">
                          {c.teluguName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {isMuted ? 'విద్యార్థి చదువుతారు' : `స్వరం: ${c.voiceName}`}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        isMuted ? 'text-amber-900' : 'text-slate-500'
                      }`}
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>{isMuted ? 'విద్యార్థి' : 'యాప్'}</span>
                    </span>
                  </button>
                );
              }
            )}
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={onLaunchRolePlay}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>పాత్రాభినయం ప్రారంభించు</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Lesson Moral & Take-Home Homework */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs font-medium text-amber-800 mb-1">
              కథలోని నీతి · Moral of the Story
            </p>
            <h3 className="text-xl font-bold text-slate-900 font-telugu leading-snug">
              “సూక్ష్మ పరిశీలన, సమయస్ఫూర్తి మరియు ఐకమత్యంతో ఎలాంటి సమస్యనైనా పరిష్కరించవచ్చు.”
            </h3>
            {showEnglish && (
              <p className="text-sm text-slate-600 mt-2">
                “With keen observation, quick thinking, and unity, any difficult challenge can be solved.”
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <h4 className="text-sm font-bold text-slate-900 font-telugu">
              రోజు 2 ఇంటి పని (Homework)
            </h4>
            <ul className="text-sm text-slate-700 font-telugu space-y-2 list-disc pl-5">
              <li>ముగ్గురు అన్నదమ్ములు చెప్పిన మూడు ఆధారాలను పట్టికగా నోటుబుక్‌లో రాయండి.</li>
              <li>కరువు, భటుడు, సైగ, సంస్థానం అనే పదాలతో సొంత వాక్యాలు రాయండి.</li>
              <li>ఈ కథను మీ ఇంట్లో తల్లిదండ్రులకు మీ సొంత మాటల్లో చెప్పండి.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};
