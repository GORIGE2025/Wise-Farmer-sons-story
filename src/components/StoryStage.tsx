import React from 'react';
import {
  Play,
  Square,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Loader2,
  ChevronRight,
  Mic,
} from 'lucide-react';
import {
  CHARACTERS,
  CharacterId,
  STORY_BEATS,
} from '../data/storyData';
import { StoryPlayerState } from '../hooks/useStoryPlayer';
import { CharacterAvatar } from './CharacterAvatar';

interface StoryStageProps {
  player: StoryPlayerState;
  showEnglish: boolean;
  onPlayBeat: (index: number, autoContinue: boolean) => void;
  onStop: () => void;
  onSelectBeat: (index: number) => void;
  onChangeSpeed: (rate: number) => void;
  onToggleMute: (charId: CharacterId) => void;
  onContinueAfterStudent: () => void;
}

export const StoryStage: React.FC<StoryStageProps> = ({
  player,
  showEnglish,
  onPlayBeat,
  onStop,
  onSelectBeat,
  onChangeSpeed,
  onToggleMute,
  onContinueAfterStudent,
}) => {
  const {
    currentBeatIndex,
    currentBeat,
    isPlaying,
    isAutoPlay,
    isLoadingAudio,
    waitingForStudent,
    audioLevel,
    wordProgress,
    playbackRate,
    error,
    mutedCharacters,
  } = player;

  const activeChar = CHARACTERS[currentBeat.characterId];
  const isVillageScene =
    currentBeat.scene === 'drought' || currentBeat.scene === 'father_advice';
  const isBoxOpen = Boolean(currentBeat.boxOpen);

  // Split Telugu line into words for smooth synchronized karaoke highlighting
  const words = currentBeat.teluguText.split(/\s+/);
  const activeWordIdx = isPlaying
    ? Math.min(words.length - 1, Math.floor(wordProgress * words.length))
    : wordProgress >= 0.99
      ? words.length
      : -1;

  const isCharSpeaking = (id: CharacterId) =>
    currentBeat.characterId === id && (isPlaying || waitingForStudent);

  const mouthScale = (id: CharacterId) =>
    currentBeat.characterId === id && isPlaying
      ? 2 + Math.min(1, audioLevel) * 7
      : 1.4;

  const charOpacity = (id: CharacterId) => {
    if (currentBeat.characterId === 'narrator') return 1;
    return currentBeat.characterId === id ? 1 : 0.72;
  };

  const charLift = (id: CharacterId) =>
    currentBeat.characterId === id && (isPlaying || waitingForStudent)
      ? 'translateY(-4px)'
      : 'translateY(0px)';

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left/Main Interactive Theatre Stage (7 columns on desktop) */}
      <div className="lg:col-span-8 flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {/* Stage Header Info Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-900 font-telugu">
              {currentBeat.sceneTitleTelugu}
            </span>
            {showEnglish && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-500">{currentBeat.sceneTitleEnglish}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums">
            <span>
              భాగం {currentBeatIndex + 1} / {STORY_BEATS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>స్వరం: {activeChar.voiceName}</span>
          </div>
        </div>

        {/* 16:9 Animated Storybook Theatre SVG */}
        <div className="relative w-full aspect-[16/9] bg-slate-100 overflow-hidden select-none">
          <svg
            viewBox="0 0 960 540"
            className="w-full h-full block"
            role="img"
            aria-label={`${currentBeat.sceneTitleTelugu} — ${activeChar.teluguName}`}
          >
            <defs>
              <linearGradient id="droughtSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="65%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="palaceWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>
              <linearGradient id="palaceFloor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F1F5F9" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
              <linearGradient id="mangoGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
              <radialGradient id="speakerGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {isVillageScene ? (
              /* ================= VILLAGE & DROUGHT SCENES (1 & 2) ================= */
              <g>
                <rect width="960" height="540" fill="url(#droughtSky)" />
                {/* Blazing summer drought sun */}
                <circle cx="810" cy="105" r="46" fill="#F59E0B" opacity="0.25" />
                <circle cx="810" cy="105" r="30" fill="#F59E0B" />
                {/* Distant dry hills */}
                <path
                  d="M0 325 Q180 250 380 310 Q600 240 820 300 L960 280 L960 540 L0 540 Z"
                  fill="#D6B98C"
                />
                {/* Parched cracked farmland */}
                <rect x="0" y="340" width="960" height="200" fill="#C79F6D" />
                <g stroke="#92400E" strokeWidth="1.8" opacity="0.45" fill="none">
                  <path d="M55 380 L110 410 L90 465 L145 505" />
                  <path d="M110 410 L185 395 L220 440" />
                  <path d="M320 430 L395 450 L440 495" />
                  <path d="M620 390 L690 425 L665 480" />
                  <path d="M770 410 L840 445 L905 420" />
                </g>

                {/* Rural thatched hut on left */}
                <g transform="translate(55, 195)">
                  <rect x="20" y="65" width="150" height="90" fill="#E7D5B8" stroke="#92400E" strokeWidth="2" />
                  <path d="M0 72 L95 10 L190 72 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
                  <rect x="75" y="102" width="38" height="53" rx="18" fill="#78350F" />
                </g>

                {/* Wilted dry crop stalks */}
                <g stroke="#92400E" strokeWidth="2.5" fill="none" opacity="0.7">
                  <path d="M750 355 Q745 315 725 305" />
                  <path d="M790 365 Q795 320 820 315" />
                  <path d="M840 350 Q838 308 815 298" />
                </g>

                {/* FARMER (Father) on left-center */}
                <g
                  style={{
                    transform: charLift('farmer'),
                    opacity: charOpacity('farmer'),
                    transition: 'transform 200ms ease, opacity 200ms ease',
                  }}
                >
                  {isCharSpeaking('farmer') && (
                    <ellipse cx="310" cy="360" rx="95" ry="130" fill="url(#speakerGlow)" />
                  )}
                  {/* Dhoti & Kurta */}
                  <path d="M268 475 L278 330 L342 330 L352 475 Z" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
                  {/* Brown shoulder angavastram */}
                  <path d="M276 332 L302 332 L314 422 L284 422 Z" fill="#B45309" />
                  {/* Pointing gesturing hand toward palace direction */}
                  <path
                    d={
                      isCharSpeaking('farmer')
                        ? 'M340 350 L405 326'
                        : 'M340 355 L385 352'
                    }
                    stroke="#C98A63"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* Head */}
                  <ellipse cx="310" cy="285" rx="28" ry="32" fill="#C98A63" />
                  {/* Traditional rural white turban */}
                  <path d="M278 272 C278 248 294 240 310 240 C326 240 342 248 342 272 C328 263 292 263 278 272 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
                  <circle cx="300" cy="284" r="3.2" fill="#0F172A" />
                  <circle cx="320" cy="284" r="3.2" fill="#0F172A" />
                  <path d="M294 297 Q310 291 326 297" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                  <ellipse cx="310" cy="303" rx="6" ry={mouthScale('farmer')} fill="#7F1D1D" />
                  <text x="310" y="505" textAnchor="middle" fill="#451A03" fontSize="16" fontWeight="700">
                    రైతు (తండ్రి)
                  </text>
                </g>

                {/* THREE SONS standing respectfully listening to Father */}
                {[
                  { id: 'son1' as CharacterId, x: 525, shirt: '#C7D2FE', stroke: '#4F46E5', label: 'మొదటివాడు' },
                  { id: 'son2' as CharacterId, x: 635, shirt: '#38BDF8', stroke: '#0284C7', label: 'రెండవవాడు' },
                  { id: 'son3' as CharacterId, x: 745, shirt: '#34D399', stroke: '#059669', label: 'మూడవవాడు' },
                ].map((son) => (
                  <g
                    key={son.id}
                    style={{
                      opacity: charOpacity(son.id),
                      transition: 'opacity 200ms ease',
                    }}
                  >
                    <path
                      d={`M${son.x - 32} 475 L${son.x - 26} 342 L${son.x + 26} 342 L${son.x + 32} 475 Z`}
                      fill="#F8FAFC"
                      stroke="#64748B"
                      strokeWidth="1.5"
                    />
                    <path
                      d={`M${son.x - 34} 415 L${son.x - 28} 340 L${son.x + 28} 340 L${son.x + 34} 415 Z`}
                      fill={son.shirt}
                      stroke={son.stroke}
                      strokeWidth="1.8"
                    />
                    <ellipse cx={son.x} cy="302" rx="22" ry="26" fill="#E4B18D" />
                    <path
                      d={`M${son.x - 22} 296 C${son.x - 22} 274 ${son.x - 10} 270 ${son.x} 270 C${son.x + 10} 270 ${son.x + 22} 274 ${son.x + 22} 296 C${son.x + 14} 284 ${son.x - 14} 284 ${son.x - 22} 296 Z`}
                      fill="#1E293B"
                    />
                    <circle cx={son.x - 7} cy="302" r="2.6" fill="#0F172A" />
                    <circle cx={son.x + 7} cy="302" r="2.6" fill="#0F172A" />
                    <path d={`M${son.x - 6} 314 Q${son.x} 317 ${son.x + 6} 314`} stroke="#7F1D1D" strokeWidth="2" fill="none" />
                    <text x={son.x} y="505" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="600">
                      {son.label}
                    </text>
                  </g>
                ))}
              </g>
            ) : (
              /* ================= ROYAL PALACE DURBAR SCENES (3 TO 7) ================= */
              <g>
                <rect width="960" height="540" fill="url(#palaceWall)" />
                {/* Arched Palace Corridor & Pillars inspired by Kurma's textbook illustration */}
                <g fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2">
                  {/* Left & center sandstone arches */}
                  <path d="M40 375 V150 Q145 75 250 150 V375 Z" fill="#F8FAFC" />
                  <path d="M295 375 V150 Q420 75 545 150 V375 Z" fill="#FEFCE8" />
                  <path d="M590 375 V150 Q715 75 840 150 V375 Z" fill="#F8FAFC" />
                </g>

                {/* Glimpse of Summer Sun & Mango Orchard through central palace arch */}
                <g opacity={currentBeat.clueTag === 'season' || isBoxOpen ? 1 : 0.45}>
                  <circle cx="485" cy="165" r="22" fill="#FBBF24" />
                  <path d="M315 290 Q365 210 425 250 Q470 220 520 285 L520 355 L315 355 Z" fill="#86EFAC" />
                  <circle cx="370" cy="255" r="7" fill="#F59E0B" />
                  <circle cx="415" cy="268" r="7" fill="#F59E0B" />
                  <circle cx="460" cy="252" r="7" fill="#F59E0B" />
                </g>

                {/* Carved Palace Pillars */}
                {[250, 545, 845].map((px) => (
                  <g key={px}>
                    <rect x={px} y="70" width="42" height="310" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x={px - 6} y="66" width="54" height="18" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
                    <rect x={px - 6} y="362" width="54" height="18" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
                  </g>
                ))}

                {/* Durbar marble floor */}
                <rect x="0" y="380" width="960" height="160" fill="url(#palaceFloor)" />
                <line x1="0" y1="380" x2="960" y2="380" stroke="#94A3B8" strokeWidth="2" />

                {/* ========== THREE CLEVER BROTHERS (Left Side, matching textbook) ========== */}
                {[
                  {
                    id: 'son1' as CharacterId,
                    x: 118,
                    kurta: '#E0E7FF',
                    kurtaStroke: '#4F46E5',
                    sash: '#FACC15',
                    label: 'మొదటివాడు',
                  },
                  {
                    id: 'son2' as CharacterId,
                    x: 222,
                    kurta: '#7DD3FC',
                    kurtaStroke: '#0284C7',
                    sash: '#B91C1C',
                    label: 'రెండవవాడు',
                  },
                  {
                    id: 'son3' as CharacterId,
                    x: 326,
                    kurta: '#6EE7B7',
                    kurtaStroke: '#059669',
                    sash: '#F59E0B',
                    label: 'మూడవవాడు',
                  },
                ].map((son) => {
                  const active = isCharSpeaking(son.id);
                  return (
                    <g
                      key={son.id}
                      style={{
                        transform: charLift(son.id),
                        opacity: charOpacity(son.id),
                        transition: 'transform 200ms ease, opacity 200ms ease',
                      }}
                    >
                      {active && (
                        <ellipse cx={son.x} cy="340" rx="68" ry="135" fill="url(#speakerGlow)" />
                      )}
                      {/* White Dhoti */}
                      <path
                        d={`M${son.x - 32} 478 L${son.x - 25} 370 L${son.x + 25} 370 L${son.x + 32} 478 Z`}
                        fill="#FFFFFF"
                        stroke="#64748B"
                        strokeWidth="1.8"
                      />
                      {/* Colored Kurta */}
                      <path
                        d={`M${son.x - 38} 398 L${son.x - 30} 302 L${son.x + 30} 302 L${son.x + 38} 398 Z`}
                        fill={son.kurta}
                        stroke={son.kurtaStroke}
                        strokeWidth="2"
                      />
                      {/* Waist Sash */}
                      <rect x={son.x - 34} y="384" width="68" height="10" rx="4" fill={son.sash} />
                      {/* Expressive Hand Pointing toward Mystery Box */}
                      <path
                        d={
                          active
                            ? `M${son.x + 24} 338 L${son.x + 62} 324`
                            : `M${son.x + 22} 342 L${son.x + 48} 348`
                        }
                        stroke="#E3AF8B"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      {/* Head */}
                      <ellipse cx={son.x} cy="264" rx="23" ry="27" fill="#E5B38F" />
                      {/* Hair */}
                      <path
                        d={`M${son.x - 23} 258 C${son.x - 23} 234 ${son.x - 10} 231 ${son.x} 231 C${son.x + 10} 231 ${son.x + 23} 234 ${son.x + 23} 258 C${son.x + 14} 245 ${son.x - 14} 245 ${son.x - 23} 258 Z`}
                        fill="#0F172A"
                      />
                      {/* Eyes */}
                      <circle cx={son.x - 6} cy="264" r="2.6" fill="#0F172A" />
                      <circle cx={son.x + 8} cy="264" r="2.6" fill="#0F172A" />
                      {/* Thin moustache */}
                      <path
                        d={`M${son.x - 7} 274 Q${son.x + 1} 272 ${son.x + 9} 274`}
                        stroke="#1E293B"
                        strokeWidth="2"
                        fill="none"
                      />
                      {/* Lip-synced mouth */}
                      <ellipse
                        cx={son.x + 1}
                        cy="280"
                        rx="5"
                        ry={mouthScale(son.id)}
                        fill="#7F1D1D"
                      />
                      {/* Nameplate */}
                      <text
                        x={son.x}
                        y="508"
                        textAnchor="middle"
                        fill={active ? '#1E40AF' : '#334155'}
                        fontSize="14"
                        fontWeight={active ? '700' : '600'}
                      >
                        {son.label}
                      </text>
                    </g>
                  );
                })}

                {/* ========== CENTER STAGE: YELLOW TABLE & RED MYSTERY BOX ========== */}
                <g transform="translate(475, 365)">
                  {/* Round golden table */}
                  <ellipse cx="0" cy="86" rx="88" ry="28" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
                  <path d="M-86 86 V125 Q0 148 86 125 V86" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.2" />

                  {/* Clues Animation Rings */}
                  {currentBeat.clueTag === 'weight' && (
                    <g>
                      <path d="M-65 -42 Q0 -75 65 -42" stroke="#4338CA" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
                      <rect x="-78" y="-88" width="156" height="32" rx="8" fill="#FFFFFF" stroke="#4338CA" strokeWidth="1.5" />
                      <text x="0" y="-67" textAnchor="middle" fill="#312E81" fontSize="14" fontWeight="700">
                        ఆధారం 1: తేలికైనవి
                      </text>
                    </g>
                  )}

                  {currentBeat.clueTag === 'sound' && (
                    <g>
                      <circle cx="0" cy="25" r="58" stroke="#0284C7" strokeWidth="2" strokeDasharray="6 6" fill="none" opacity="0.7" />
                      <circle cx="0" cy="25" r="76" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="4 6" fill="none" opacity="0.45" />
                      <rect x="-86" y="-88" width="172" height="32" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
                      <text x="0" y="-67" textAnchor="middle" fill="#0C4A6E" fontSize="14" fontWeight="700">
                        ఆధారం 2: గుండ్రని శబ్దం
                      </text>
                    </g>
                  )}

                  {currentBeat.clueTag === 'season' && (
                    <g>
                      <rect x="-102" y="-88" width="204" height="32" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
                      <text x="0" y="-67" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="700">
                        ఆధారం 3: ఎండాకాలం · మామిడితోట
                      </text>
                    </g>
                  )}

                  {/* Red Wooden Box Body */}
                  <rect x="-56" y="8" width="112" height="72" rx="6" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
                  <rect x="-52" y="12" width="104" height="64" rx="4" fill="#EF4444" />

                  {/* Golden Mangoes revealed when box opens */}
                  {isBoxOpen && (
                    <g>
                      <ellipse cx="-26" cy="4" rx="18" ry="14" fill="url(#mangoGrad)" stroke="#B45309" strokeWidth="1.5" />
                      <ellipse cx="4" cy="-2" rx="20" ry="15" fill="url(#mangoGrad)" stroke="#B45309" strokeWidth="1.5" />
                      <ellipse cx="30" cy="6" rx="17" ry="13" fill="url(#mangoGrad)" stroke="#B45309" strokeWidth="1.5" />
                      <ellipse cx="-10" cy="12" rx="18" ry="12" fill="url(#mangoGrad)" stroke="#B45309" strokeWidth="1.5" />
                      <ellipse cx="18" cy="14" rx="17" ry="12" fill="url(#mangoGrad)" stroke="#B45309" strokeWidth="1.5" />
                      {/* Fresh green mango leaves */}
                      <path d="M-38 -6 Q-22 -22 -8 -8" fill="#16A34A" />
                      <path d="M16 -14 Q36 -26 46 -6" fill="#16A34A" />
                      <rect x="-78" y="-76" width="156" height="32" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
                      <text x="0" y="-55" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="700">
                        మామిడికాయలు!
                      </text>
                    </g>
                  )}

                  {/* Box Lid (closed vs hinged open) */}
                  <g
                    style={{
                      transformOrigin: '-56px 8px',
                      transform: isBoxOpen ? 'rotate(-58deg) translateY(-10px)' : 'rotate(0deg)',
                      transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <path
                      d="M-60 10 L-48 -14 L48 -14 L60 10 Z"
                      fill="#F97316"
                      stroke="#7F1D1D"
                      strokeWidth="2.4"
                    />
                  </g>

                  {/* Silver Latch */}
                  <rect x="-10" y="16" width="20" height="24" rx="3" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
                  <circle cx="0" cy="28" r="3" fill="#475569" />
                </g>

                {/* ========== ROYAL KING ON THRONE (Right Side, matching textbook) ========== */}
                <g
                  style={{
                    transform: charLift('king'),
                    opacity: charOpacity('king'),
                    transition: 'transform 200ms ease, opacity 200ms ease',
                  }}
                >
                  {isCharSpeaking('king') && (
                    <ellipse cx="775" cy="315" rx="108" ry="155" fill="url(#speakerGlow)" />
                  )}
                  {/* Throne & Purple Royal Bolster */}
                  <rect x="692" y="160" width="168" height="220" rx="18" fill="#D946EF" opacity="0.22" stroke="#A21CAF" strokeWidth="2" />
                  <ellipse cx="835" cy="335" rx="36" ry="52" fill="#C026D3" stroke="#86198F" strokeWidth="2" />
                  <rect x="678" y="385" width="198" height="90" rx="14" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />

                  {/* King's Blue Tunic & Green Angavastram */}
                  <path d="M712 415 L726 292 L826 292 L842 415 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" />
                  <path d="M786 295 C814 316 836 355 846 426 L798 430 C790 374 780 330 786 295 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
                  {/* Pearl Necklace */}
                  <path d="M744 302 Q776 336 808 302" stroke="#FFFFFF" strokeWidth="4.5" strokeDasharray="3 5" strokeLinecap="round" fill="none" />

                  {/* King's Gesturing Arm pointing toward the box & brothers */}
                  <path
                    d={
                      isCharSpeaking('king')
                        ? 'M728 332 L658 312'
                        : 'M728 338 L675 335'
                    }
                    stroke="#E5B28D"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />

                  {/* King's Head */}
                  <ellipse cx="775" cy="248" rx="30" ry="34" fill="#E5B28D" />
                  {/* Ruby-red Jeweled Turban */}
                  <path d="M735 234 C732 200 752 184 775 184 C798 184 820 200 816 234 C798 223 752 223 735 234 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.2" />
                  <path d="M742 224 Q775 204 810 224" stroke="#FBBF24" strokeWidth="3" fill="none" />
                  <circle cx="775" cy="196" r="7" fill="#FBBF24" stroke="#881337" strokeWidth="1.8" />
                  {/* Tilak */}
                  <path d="M775 228 V238" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round" />
                  {/* Royal Eyes & Curved Moustache */}
                  <circle cx="763" cy="245" r="3.2" fill="#0F172A" />
                  <circle cx="787" cy="245" r="3.2" fill="#0F172A" />
                  <path d="M750 262 Q764 252 775 258 Q786 252 800 262" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
                  {/* Lip-synced King Mouth */}
                  <ellipse cx="775" cy="268" rx="6.5" ry={mouthScale('king')} fill="#7F1D1D" />

                  <text
                    x="775"
                    y="508"
                    textAnchor="middle"
                    fill={isCharSpeaking('king') ? '#9F1239' : '#334155'}
                    fontSize="16"
                    fontWeight="700"
                  >
                    రాజుగారు
                  </text>
                </g>
              </g>
            )}
          </svg>

          {/* Student Turn Overlay in Role-Play Mute Mode */}
          {waitingForStudent && (
            <div className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-sm border border-blue-200 rounded-xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 font-telugu">
                    విద్యార్థి చదవాలి: {activeChar.teluguName}
                  </p>
                  <p className="text-xs text-slate-600">
                    Role-play mute is on for this character. Let the student read aloud, then continue.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onContinueAfterStudent}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>తదుపరి సంభాషణ</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Live Synchronized Telugu Karaoke Dialogue Panel */}
        <div className="p-5 sm:p-6 bg-white border-t border-slate-200">
          <div className="flex items-start gap-4">
            <div className="shrink-0">
              <CharacterAvatar
                characterId={currentBeat.characterId}
                speaking={isPlaying}
                audioLevel={audioLevel}
                size={54}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 text-sm">
                  <span
                    className="font-bold font-telugu"
                    style={{ color: activeChar.accentColor }}
                  >
                    {activeChar.teluguName}
                  </span>
                  {showEnglish && (
                    <>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-500 text-xs">{activeChar.englishName}</span>
                    </>
                  )}
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs text-slate-500">
                    {currentBeat.isDirectDialogue ? 'సంభాషణ' : 'కథనం'}
                  </span>
                </div>

                {/* Live Sound Wave Bars when Speaking */}
                {isPlaying && (
                  <div className="flex items-end gap-1 h-4" aria-label="Speaking">
                    {[0.45, 0.9, 0.65, 1.0, 0.5].map((mult, idx) => (
                      <span
                        key={idx}
                        className="w-1 rounded-full transition-transform duration-75"
                        style={{
                          height: `${Math.max(4, Math.round((0.25 + audioLevel * mult) * 16))}px`,
                          backgroundColor: activeChar.accentColor,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Karaoke Highlighted Telugu Sentence */}
              <p className="font-telugu text-lg sm:text-xl font-medium text-slate-900 leading-relaxed">
                {words.map((word, idx) => {
                  const isCurrentWord = idx === activeWordIdx;
                  const isSpoken = idx < activeWordIdx;
                  return (
                    <span
                      key={`${currentBeat.id}-w-${idx}`}
                      className={`inline-block mr-1.5 px-0.5 rounded transition-colors duration-100 ${
                        isCurrentWord
                          ? 'bg-amber-200/80 text-slate-950 font-semibold'
                          : isSpoken
                            ? 'text-slate-900'
                            : 'text-slate-700'
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </p>

              {showEnglish && (
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {currentBeat.englishText}
                </p>
              )}

              {error && (
                <p className="mt-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}
            </div>
          </div>

          {/* Synchronized Playback Control Bar */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPlayBeat(Math.max(0, currentBeatIndex - 1), isAutoPlay)}
                disabled={currentBeatIndex === 0}
                className="p-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Previous line"
                title="మునుపటి సంభాషణ"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              {isPlaying || isLoadingAudio ? (
                <button
                  type="button"
                  onClick={onStop}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isLoadingAudio ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                  <span>{isLoadingAudio ? 'స్వరం సిద్ధమవుతోంది...' : 'ఆపండి'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onPlayBeat(currentBeatIndex, true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>ఇక్కడి నుండి వినిపించు</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onPlayBeat(currentBeatIndex, false)}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="ఈ ఒక్క వాక్యం మళ్ళీ వినండి"
              >
                <RotateCcw className="w-4 h-4" />
                <span>మళ్ళీ విను</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onPlayBeat(
                    Math.min(STORY_BEATS.length - 1, currentBeatIndex + 1),
                    isAutoPlay
                  )
                }
                disabled={currentBeatIndex === STORY_BEATS.length - 1}
                className="p-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Next line"
                title="తదుపరి సంభాషణ"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Classroom Reading Speed Segmented Control */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">వేగం:</span>
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                {[
                  { rate: 0.85, label: 'నెమ్మది 0.85x' },
                  { rate: 1.0, label: 'సాధారణం 1x' },
                ].map((opt) => (
                  <button
                    key={opt.rate}
                    type="button"
                    onClick={() => onChangeSpeed(opt.rate)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      playbackRate === opt.rate
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Control & Synchronized Script Deck (4 columns on desktop) */}
      <aside className="lg:col-span-4 flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 font-telugu">
              పాత్రల సంభాషణ క్రమం
            </h2>
            <p className="text-xs text-slate-500">
              {showEnglish
                ? 'Click any line to jump & hear locked character voice'
                : 'ఏ సంభాషణనైనా తాకి ఆ పాత్ర స్వరాన్ని వినండి'}
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums shrink-0">
            11 భాగాలు
          </span>
        </div>

        {/* Role-Play Quick Mute Strip */}
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-700 font-telugu">
              పాత్రాభినయం మ్యూట్ (విద్యార్థి చదవడానికి):
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['farmer', 'king', 'son1', 'son2', 'son3'] as CharacterId[]).map(
              (cid) => {
                const c = CHARACTERS[cid];
                const isMuted = mutedCharacters.has(cid);
                return (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => onToggleMute(cid)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isMuted
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                    title={
                      isMuted
                        ? 'Unmute AI voice for this character'
                        : 'Mute AI voice so a student reads this role'
                    }
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5 text-amber-700" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-slate-500" />
                    )}
                    <span className="font-telugu">{c.teluguName.split(' ')[0]}</span>
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Scrollable Synchronized Script Lines */}
        <div className="flex-1 overflow-y-auto max-h-[540px] divide-y divide-slate-100">
          {STORY_BEATS.map((beat, index) => {
            const char = CHARACTERS[beat.characterId];
            const isSelected = index === currentBeatIndex;
            const isCharMuted = mutedCharacters.has(beat.characterId);
            return (
              <button
                key={beat.id}
                type="button"
                onClick={() => {
                  onSelectBeat(index);
                  onPlayBeat(index, false);
                }}
                className={`w-full text-left px-4 py-3.5 transition-colors flex items-start gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50/70'
                    : 'bg-white hover:bg-slate-50'
                }`}
              >
                <span className="text-xs font-medium text-slate-400 tabular-nums pt-0.5 shrink-0 w-5">
                  {String(beat.beatNumber).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span
                      className="text-xs font-semibold font-telugu truncate"
                      style={{ color: char.accentColor }}
                    >
                      {char.teluguName}
                    </span>
                    <span className="text-[11px] text-slate-400 shrink-0">
                      {isCharMuted ? 'విద్యార్థి వంతు' : char.voiceName}
                    </span>
                  </div>
                  <p
                    className={`font-telugu text-sm leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-slate-950 font-medium' : 'text-slate-600'
                    }`}
                  >
                    {beat.teluguText}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </section>
  );
};
