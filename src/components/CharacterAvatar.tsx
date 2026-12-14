import React from 'react';
import { CharacterId } from '../data/storyData';

interface CharacterAvatarProps {
  characterId: CharacterId;
  speaking?: boolean;
  audioLevel?: number;
  size?: number;
  className?: string;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  characterId,
  speaking = false,
  audioLevel = 0,
  size = 56,
  className = '',
}) => {
  const mouthHeight = speaking ? 2.5 + Math.min(1, audioLevel) * 7.5 : 1.5;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background circle */}
      {characterId === 'narrator' && (
        <>
          <circle cx="40" cy="40" r="38" fill="#EEF2FF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Traditional Telugu storyteller teacher */}
          <path d="M18 74C20 58 28 53 40 53C52 53 60 58 62 74" fill="#334155" />
          <path d="M26 55L40 69L54 55" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="40" cy="36" rx="15" ry="17" fill="#E6B89C" />
          {/* Hair & bun */}
          <circle cx="40" cy="18" r="7" fill="#1E293B" />
          <path d="M25 34C25 22 32 19 40 19C48 19 55 22 55 34C51 27 46 25 40 25C34 25 29 27 25 34Z" fill="#1E293B" />
          {/* Tilak / Bindi */}
          <circle cx="40" cy="30" r="1.8" fill="#B91C1C" />
          {/* Eyes */}
          <circle cx="34" cy="35" r="2" fill="#0F172A" />
          <circle cx="46" cy="35" r="2" fill="#0F172A" />
          {/* Mouth */}
          <ellipse cx="40" cy="44" rx="4.2" ry={mouthHeight * 0.6} fill="#7F1D1D" />
        </>
      )}

      {characterId === 'farmer' && (
        <>
          <circle cx="40" cy="40" r="38" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="1.5" />
          {/* Rural farmer with white kurta & shoulder towel */}
          <path d="M16 74C18 57 27 52 40 52C53 52 62 57 64 74" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M23 55C26 62 29 68 30 74H20C19 67 20 60 23 55Z" fill="#B45309" />
          {/* Head & rural turban */}
          <ellipse cx="40" cy="37" rx="14.5" ry="16" fill="#C98A63" />
          <path d="M24 30C24 21 31 17 40 17C49 17 56 21 56 30C50 26 30 26 24 30Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
          <path d="M28 24C34 21 46 21 52 24" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Eyes */}
          <circle cx="34.5" cy="35" r="2" fill="#0F172A" />
          <circle cx="45.5" cy="35" r="2" fill="#0F172A" />
          {/* Elder white-grey moustache */}
          <path d="M31 42C34 40 37 40 40 41.5C43 40 46 40 49 42" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="40" cy="45.5" rx="3.8" ry={mouthHeight * 0.55} fill="#7F1D1D" />
        </>
      )}

      {characterId === 'king' && (
        <>
          <circle cx="40" cy="40" r="38" fill="#FFE4E6" stroke="#FDA4AF" strokeWidth="1.5" />
          {/* Blue royal tunic & green angavastram matching textbook illustration */}
          <path d="M16 74C18 57 27 52 40 52C53 52 62 57 64 74" fill="#0284C7" />
          <path d="M46 53C53 56 59 62 62 74H49C47 65 45 58 46 53Z" fill="#16A34A" />
          {/* Pearl necklace */}
          <path d="M31 54C35 60 45 60 49 54" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="2 3" strokeLinecap="round" />
          {/* Face */}
          <ellipse cx="40" cy="38" rx="14.5" ry="15.5" fill="#E5B28D" />
          {/* Ruby red royal turban with gold crest */}
          <path d="M22 31C21 20 30 14 40 14C50 14 59 20 58 31C51 27 29 27 22 31Z" fill="#BE123C" />
          <path d="M25 27C33 21 47 21 55 27" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="40" cy="18" r="3.5" fill="#FBBF24" stroke="#9F1239" strokeWidth="1" />
          {/* Tilak */}
          <path d="M40 29V33" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round" />
          {/* Eyes & royal moustache */}
          <circle cx="34.5" cy="36" r="2" fill="#0F172A" />
          <circle cx="45.5" cy="36" r="2" fill="#0F172A" />
          <path d="M29 43C33 40 37 41 40 42C43 41 47 40 51 43" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="40" cy="46.5" rx="4" ry={mouthHeight * 0.58} fill="#7F1D1D" />
        </>
      )}

      {characterId === 'son1' && (
        <>
          <circle cx="40" cy="40" r="38" fill="#E0E7FF" stroke="#A5B4FC" strokeWidth="1.5" />
          {/* Pale lavender-white kurta matching 1st son in textbook */}
          <path d="M18 74C20 57 28 53 40 53C52 53 60 57 62 74" fill="#C7D2FE" stroke="#6366F1" strokeWidth="1.2" />
          <ellipse cx="40" cy="37" rx="14" ry="16" fill="#E5B594" />
          <path d="M26 34C26 22 32 19 40 19C48 19 54 22 54 34C50 27 45 25 40 25C35 25 30 27 26 34Z" fill="#1E293B" />
          <circle cx="34.5" cy="36" r="2" fill="#0F172A" />
          <circle cx="45.5" cy="36" r="2" fill="#0F172A" />
          <path d="M34 42.5C37 41.5 43 41.5 46 42.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="40" cy="46" rx="3.8" ry={mouthHeight * 0.6} fill="#7F1D1D" />
        </>
      )}

      {characterId === 'son2' && (
        <>
          <circle cx="40" cy="40" r="38" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.5" />
          {/* Sky-blue kurta matching 2nd son in textbook */}
          <path d="M18 74C20 57 28 53 40 53C52 53 60 57 62 74" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.2" />
          <ellipse cx="40" cy="37" rx="14" ry="16" fill="#DFA883" />
          <path d="M26 33C26 21 33 18 40 18C47 18 54 21 54 33C49 26 31 26 26 33Z" fill="#0F172A" />
          <circle cx="34.5" cy="36" r="2" fill="#0F172A" />
          <circle cx="45.5" cy="36" r="2" fill="#0F172A" />
          <path d="M35 42.5C37.5 41.8 42.5 41.8 45 42.5" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="40" cy="46" rx="3.6" ry={mouthHeight * 0.6} fill="#7F1D1D" />
        </>
      )}

      {characterId === 'son3' && (
        <>
          <circle cx="40" cy="40" r="38" fill="#D1FAE5" stroke="#6EE7B7" strokeWidth="1.5" />
          {/* Leaf-green kurta matching 3rd son in textbook */}
          <path d="M18 74C20 57 28 53 40 53C52 53 60 57 62 74" fill="#34D399" stroke="#059669" strokeWidth="1.2" />
          <ellipse cx="40" cy="37" rx="14" ry="16" fill="#E6B48F" />
          <path d="M26 34C26 21 32 18 40 18C48 18 54 21 54 34C50 27 45 25 40 25C35 25 30 27 26 34Z" fill="#0F172A" />
          <circle cx="34.5" cy="36" r="2" fill="#0F172A" />
          <circle cx="45.5" cy="36" r="2" fill="#0F172A" />
          <path d="M34 42.5C37 41.5 43 41.5 46 42.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
          <ellipse cx="40" cy="46" rx="4" ry={mouthHeight * 0.6} fill="#7F1D1D" />
        </>
      )}
    </svg>
  );
};
