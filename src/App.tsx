import { useState } from 'react';
import { Play, Square } from 'lucide-react';
import { TEXTBOOK_META } from './data/storyData';
import { useStoryPlayer } from './hooks/useStoryPlayer';
import { StoryStage } from './components/StoryStage';
import { DayOneLesson } from './components/DayOneLesson';
import { DayTwoLesson } from './components/DayTwoLesson';
import { VoiceCastPanel } from './components/VoiceCastPanel';

type ActiveTab = 'theatre' | 'day1' | 'day2' | 'voices';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('theatre');
  const [showEnglish, setShowEnglish] = useState(true);

  const {
    state: player,
    playBeat,
    stopPlayback,
    selectBeat,
    setPlaybackRate,
    toggleCharacterMute,
    continueAfterStudent,
    speakStandalone,
  } = useStoryPlayer();

  const handlePrimaryStoryAction = () => {
    if (player.isPlaying || player.isLoadingAudio) {
      stopPlayback();
    } else {
      setActiveTab('theatre');
      void playBeat(0, true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('theatre')}
            className="text-xl font-bold tracking-tight text-slate-900 font-telugu whitespace-nowrap shrink-0 cursor-pointer"
          >
            {TEXTBOOK_META.titleTelugu}
          </button>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {(
              [
                { id: 'theatre', label: 'కథా రంగస్థలం' },
                { id: 'day1', label: 'రోజు 1 పాఠం' },
                { id: 'day2', label: 'రోజు 2 పాఠం' },
                { id: 'voices', label: 'పాత్రల స్వరాలు' },
              ] as { id: ActiveTab; label: string }[]
            ).map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 font-telugu cursor-pointer ${
                    active
                      ? 'border-blue-700 text-blue-800 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrimaryStoryAction}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                player.isPlaying || player.isLoadingAudio
                  ? 'bg-slate-900 hover:bg-slate-800 text-white'
                  : 'bg-blue-700 hover:bg-blue-800 text-white'
              }`}
            >
              {player.isPlaying || player.isLoadingAudio ? (
                <>
                  <Square className="w-3.5 h-3.5" />
                  <span>ఆపండి</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>పూర్తి కథ వినండి</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Clean Contextual Lesson Header & Workspace Controls (Below Header per Design Contract) */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
              <span>ప్రభుత్వ పాఠశాల తెలుగు పాఠం</span>
              <span aria-hidden="true">·</span>
              <span>రచయిత్రి: {TEXTBOOK_META.authorTelugu}</span>
              <span aria-hidden="true">·</span>
              <span>2 రోజుల పాఠ్య ప్రణాళిక (రేపు & ఎల్లుండి)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-telugu [text-wrap:balance]">
              తెలివితేటలు — పాత్రల తెలుగు స్వర సమన్వయ తరగతి గది
            </h1>
          </div>

          {/* Interactive Bilingual Helper Segmented Control */}
          <div className="flex items-center gap-2">
            <div className="inline-flex p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setShowEnglish(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !showEnglish
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                తెలుగు మాత్రమే
              </button>
              <button
                type="button"
                onClick={() => setShowEnglish(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showEnglish
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                తెలుగు + English
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Tab Switcher (visible below md breakpoint) */}
        <div className="md:hidden flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
          {(
            [
              { id: 'theatre', label: 'కథా రంగస్థలం' },
              { id: 'day1', label: 'రోజు 1' },
              { id: 'day2', label: 'రోజు 2' },
              { id: 'voices', label: 'స్వరాలు' },
            ] as { id: ActiveTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 font-telugu cursor-pointer ${
                activeTab === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Active Classroom Module */}
        {activeTab === 'theatre' && (
          <StoryStage
            player={player}
            showEnglish={showEnglish}
            onPlayBeat={(idx, auto) => void playBeat(idx, auto)}
            onStop={stopPlayback}
            onSelectBeat={selectBeat}
            onChangeSpeed={setPlaybackRate}
            onToggleMute={toggleCharacterMute}
            onContinueAfterStudent={continueAfterStudent}
          />
        )}

        {activeTab === 'day1' && (
          <DayOneLesson
            showEnglish={showEnglish}
            onSpeakText={(text, charId, mode) =>
              speakStandalone(text, charId, mode ?? 'vocab')
            }
            onJumpToTheatre={() => {
              setActiveTab('theatre');
              void playBeat(0, true);
            }}
          />
        )}

        {activeTab === 'day2' && (
          <DayTwoLesson
            showEnglish={showEnglish}
            mutedCharacters={player.mutedCharacters}
            onToggleMute={toggleCharacterMute}
            onLaunchRolePlay={() => {
              setActiveTab('theatre');
              void playBeat(0, true);
            }}
            onSpeakText={(text, charId, mode) =>
              speakStandalone(text, charId, mode ?? 'story')
            }
          />
        )}

        {activeTab === 'voices' && (
          <VoiceCastPanel
            showEnglish={showEnglish}
            onSpeakSample={(text, charId, onAmp) =>
              speakStandalone(text, charId, 'story', onAmp)
            }
          />
        )}
      </main>

      {/* Quiet Editorial Classroom Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span className="font-telugu">
            తెలివితేటలు · మూల కథ: {TEXTBOOK_META.authorTelugu} · చిత్రాలు: {TEXTBOOK_META.illustratorTelugu}
          </span>
          <span>2-Day Government School Classroom Module</span>
        </div>
      </footer>
    </div>
  );
}
