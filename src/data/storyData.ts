export type CharacterId = 'narrator' | 'farmer' | 'king' | 'son1' | 'son2' | 'son3';

export type SceneId =
  | 'drought'
  | 'father_advice'
  | 'royal_court_box'
  | 'clue_weight'
  | 'clue_sound'
  | 'clue_season'
  | 'box_reveal';

export interface CharacterProfile {
  id: CharacterId;
  teluguName: string;
  englishName: string;
  roleTelugu: string;
  roleEnglish: string;
  voiceName: 'Kore' | 'Charon' | 'Fenrir' | 'Puck' | 'Zephyr';
  voiceTraitTelugu: string;
  voiceTraitEnglish: string;
  accentColor: string;
  surfaceTint: string;
  sampleLineTelugu: string;
  sampleLineEnglish: string;
}

export interface StoryBeat {
  id: string;
  beatNumber: number;
  scene: SceneId;
  sceneTitleTelugu: string;
  sceneTitleEnglish: string;
  characterId: CharacterId;
  teluguText: string;
  englishText: string;
  clueTag?: 'weight' | 'sound' | 'season' | 'reveal';
  isDirectDialogue: boolean;
  boxOpen?: boolean;
  guardCarryingBox?: boolean;
}

export interface VocabItem {
  id: string;
  word: string;
  transliteration: string;
  meaningTelugu: string;
  meaningEnglish: string;
  exampleTelugu: string;
  syllables: string;
}

export interface PeriodSlot {
  step: string;
  durationMinutes: number;
  titleTelugu: string;
  titleEnglish: string;
  activityTelugu: string;
  activityEnglish: string;
}

export interface ComprehensionQA {
  id: string;
  questionTelugu: string;
  questionEnglish: string;
  answerTelugu: string;
  answerEnglish: string;
}

export interface QuizQuestion {
  id: string;
  questionTelugu: string;
  questionEnglish: string;
  options: { telugu: string; english: string }[];
  correctIndex: number;
  explanationTelugu: string;
  explanationEnglish: string;
}

export interface SequenceEvent {
  id: string;
  correctOrder: number;
  telugu: string;
  english: string;
}

export const TEXTBOOK_META = {
  titleTelugu: 'తెలివితేటలు',
  titleEnglish: 'Cleverness (Telivitetalu)',
  authorTelugu: 'డా. ఎ. విజయలక్ష్మి',
  authorEnglish: 'Dr. A. Vijayalaxmi',
  illustratorTelugu: 'కూర్మ',
  illustratorEnglish: 'Kurma',
  pdfPath: '/assets/aistudio/____________415257af.pdf',
  paragraphsVerbatim: [
    'ఒక రైతుకు ముగ్గురు కుమారులు ఉండేవారు. ముగ్గురూ బాగా తెలివైనవారు. ఒకసారి తీవ్రమైన కరువు వచ్చింది. పొలాలన్నీ ఎండిపోయాయి. రైతు కుటుంబం ఆకలితో ఉంటున్నారు. దాంతో రైతు తన ముగ్గురు కుమారులను పిలిచి “మీరు మన దేశపు రాజుగారి దగ్గరికి వెళ్లి, మీ తెలివితేటలతో ఆయనను మెప్పించి ఏదో ఒక ఉద్యోగం సంపాదించండి” అని చెప్పాడు. ముగ్గురు కలిసి రాజు దగ్గరకు ఉద్యోగంకోసం వెళ్లారు. రాజుగారు వారి తెలివితేటలను పరీక్షించాలనుకుని భటుడికి సైగ చేసి, ఏదో తీసుకురమ్మని చెప్పాడు.',
    'భటుడు ఒక పెట్టె తెచ్చి అక్కడ పెట్టాడు. రాజుగారు ఈ పెట్టెలో ఏముందో చెప్పమని ముగ్గురు అన్నదమ్ములను అడిగారు. మొదటివాడు “ఇందులో తేలికైనవి ఉన్నాయి. ఎందుకంటే, భటుడు దీన్ని తేలికగా మోసుకొచ్చాడు,” అని అన్నాడు. రెండవవాడు “ఇందులో గుండ్రని వస్తువులు ఉన్నాయి. ఎందుకంటే, అవి అందులో దొర్లుతున్నట్లు వినిపించింది,” అన్నాడు. మూడవవాడు “ఇది ఎండాకాలం, భటులు మామిడితోట వైపునుండి వచ్చారు కనుక అవి మామిడికాయలై ఉండవచ్చును” అన్నాడు. రాజు ఆ పెట్టెను తెరవమన్నాడు. అందులో నిజంగానే మామిడికాయలు ఉన్నాయి. రాజు వారియొక్క తెలివితేటలకు మెచ్చుకుని తన సంస్థానంలో తగిన ఉద్యోగాలిచ్చాడు.',
  ],
};

export const CHARACTERS: Record<CharacterId, CharacterProfile> = {
  narrator: {
    id: 'narrator',
    teluguName: 'సూత్రధారుడు',
    englishName: 'Storyteller (Teacher)',
    roleTelugu: 'కథా వివరణ & మార్గదర్శి',
    roleEnglish: 'Story Narration & Context',
    voiceName: 'Kore',
    voiceTraitTelugu: 'స్పష్టమైన, మృదువైన ఉపాధ్యాయ కథన స్వరం',
    voiceTraitEnglish: 'Warm, clear Telugu classroom storyteller',
    accentColor: '#334155',
    surfaceTint: '#F1F5F9',
    sampleLineTelugu: 'నమస్కారం పిల్లలూ! ఈరోజు మనం తెలివితేటలు అనే అద్భుతమైన కథను విందాం.',
    sampleLineEnglish: 'Hello children! Today let us listen to the wonderful story called Cleverness.',
  },
  farmer: {
    id: 'farmer',
    teluguName: 'రైతు (తండ్రి)',
    englishName: 'Farmer (Father)',
    roleTelugu: 'ముగ్గురు కుమారుల తండ్రి',
    roleEnglish: 'Father of the Three Sons',
    voiceName: 'Charon',
    voiceTraitTelugu: 'గంభీరమైన, అనురాగంతో కూడిన పెద్దవారి స్వరం',
    voiceTraitEnglish: 'Gentle, weathered elder fatherly voice',
    accentColor: '#92400E',
    surfaceTint: '#FEF3C7',
    sampleLineTelugu: 'నాయనలారా, మన పొలాలన్నీ ఎండిపోయాయి. మీ తెలివితేటలతో రాజుగారిని మెప్పించండి.',
    sampleLineEnglish: 'My dear sons, all our fields have dried up. Impress the king with your cleverness.',
  },
  king: {
    id: 'king',
    teluguName: 'రాజుగారు',
    englishName: 'The King',
    roleTelugu: 'దేశాధిపతి & పరీక్షకుడు',
    roleEnglish: 'Monarch & Royal Examiner',
    voiceName: 'Fenrir',
    voiceTraitTelugu: 'రాజసమైన, గంభీరమైన దర్బార్ స్వరం',
    voiceTraitEnglish: 'Deep, majestic, commanding royal voice',
    accentColor: '#9F1239',
    surfaceTint: '#FFE4E6',
    sampleLineTelugu: 'మీ తెలివితేటలను పరీక్షించాలనుకుంటున్నాను. ఈ పెట్టెలో ఏముందో చెప్పండి!',
    sampleLineEnglish: 'I wish to test your cleverness. Tell me what is inside this box!',
  },
  son1: {
    id: 'son1',
    teluguName: 'మొదటి కుమారుడు',
    englishName: 'First Son',
    roleTelugu: 'బరువు పరిశీలన (1వ ఆధారం)',
    roleEnglish: 'Observes Weight & Effort (Clue 1)',
    voiceName: 'Puck',
    voiceTraitTelugu: 'చురుకైన, ఉత్సాహవంతమైన యువకుడి స్వరం',
    voiceTraitEnglish: 'Crisp, observant, energetic young male voice',
    accentColor: '#4338CA',
    surfaceTint: '#E0E7FF',
    sampleLineTelugu: 'ఇందులో తేలికైనవి ఉన్నాయి. ఎందుకంటే, భటుడు దీన్ని తేలికగా మోసుకొచ్చాడు.',
    sampleLineEnglish: 'There are light objects inside, because the guard carried it effortlessly.',
  },
  son2: {
    id: 'son2',
    teluguName: 'రెండవ కుమారుడు',
    englishName: 'Second Son',
    roleTelugu: 'శబ్ద పరిశీలన (2వ ఆధారం)',
    roleEnglish: 'Observes Rolling Sound (Clue 2)',
    voiceName: 'Zephyr',
    voiceTraitTelugu: 'ప్రశాంతమైన, సూక్ష్మంగా గమనించే స్వరం',
    voiceTraitEnglish: 'Calm, attentive, analytical youthful voice',
    accentColor: '#0369A1',
    surfaceTint: '#E0F2FE',
    sampleLineTelugu: 'ఇందులో గుండ్రని వస్తువులు ఉన్నాయి. ఎందుకంటే, అవి అందులో దొర్లుతున్నట్లు వినిపించింది.',
    sampleLineEnglish: 'There are round objects inside, because they sounded like they were rolling.',
  },
  son3: {
    id: 'son3',
    teluguName: 'మూడవ కుమారుడు',
    englishName: 'Third Son',
    roleTelugu: 'పరిసర సమన్వయం (3వ ఆధారం)',
    roleEnglish: 'Synthesizes Season & Place (Clue 3)',
    voiceName: 'Puck',
    voiceTraitTelugu: 'ఆత్మవిశ్వాసంతో, చిరునవ్వుతో ముగించే స్పష్టమైన స్వరం',
    voiceTraitEnglish: 'Confident, smiling, deductive concluding voice',
    accentColor: '#047857',
    surfaceTint: '#D1FAE5',
    sampleLineTelugu: 'ఇది ఎండాకాలం, భటులు మామిడితోట వైపునుండి వచ్చారు కనుక అవి మామిడికాయలై ఉండవచ్చును.',
    sampleLineEnglish: 'It is summer and the guards came from the mango orchard, so they must be mangoes.',
  },
};

export const CHARACTER_ORDER: CharacterId[] = [
  'narrator',
  'farmer',
  'king',
  'son1',
  'son2',
  'son3',
];

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'beat-1',
    beatNumber: 1,
    scene: 'drought',
    sceneTitleTelugu: '1. తీవ్రమైన కరువు',
    sceneTitleEnglish: 'Scene 1 · Severe Drought',
    characterId: 'narrator',
    teluguText:
      'ఒక రైతుకు ముగ్గురు కుమారులు ఉండేవారు. ముగ్గురూ బాగా తెలివైనవారు. ఒకసారి తీవ్రమైన కరువు వచ్చింది. పొలాలన్నీ ఎండిపోయాయి. రైతు కుటుంబం ఆకలితో ఉంటున్నారు.',
    englishText:
      'A farmer had three sons, and all three were very clever. Once, a severe drought struck. All the fields dried up, and the farmer’s family was going hungry.',
    isDirectDialogue: false,
  },
  {
    id: 'beat-2',
    beatNumber: 2,
    scene: 'father_advice',
    sceneTitleTelugu: '2. తండ్రి సలహా',
    sceneTitleEnglish: 'Scene 2 · Father’s Counsel',
    characterId: 'narrator',
    teluguText: 'దాంతో రైతు తన ముగ్గురు కుమారులను పిలిచి ఇలా చెప్పాడు:',
    englishText: 'So the farmer called his three sons together and spoke to them:',
    isDirectDialogue: false,
  },
  {
    id: 'beat-3',
    beatNumber: 3,
    scene: 'father_advice',
    sceneTitleTelugu: '2. తండ్రి సలహా',
    sceneTitleEnglish: 'Scene 2 · Father’s Counsel',
    characterId: 'farmer',
    teluguText:
      'మీరు మన దేశపు రాజుగారి దగ్గరికి వెళ్లి, మీ తెలివితేటలతో ఆయనను మెప్పించి ఏదో ఒక ఉద్యోగం సంపాదించండి.',
    englishText:
      'Go to the king of our country, impress him with your cleverness, and earn some employment.',
    isDirectDialogue: true,
  },
  {
    id: 'beat-4',
    beatNumber: 4,
    scene: 'royal_court_box',
    sceneTitleTelugu: '3. రాజుగారి దర్బార్',
    sceneTitleEnglish: 'Scene 3 · The Royal Court',
    characterId: 'narrator',
    teluguText:
      'ముగ్గురు కలిసి రాజు దగ్గరకు ఉద్యోగంకోసం వెళ్లారు. రాజుగారు వారి తెలివితేటలను పరీక్షించాలనుకుని భటుడికి సైగ చేసి, ఏదో తీసుకురమ్మని చెప్పాడు. భటుడు ఒక పెట్టె తెచ్చి అక్కడ పెట్టాడు.',
    englishText:
      'All three went together to the king seeking work. Wanting to test their intelligence, the king signaled a guard to bring something. The guard brought a box and placed it before them.',
    isDirectDialogue: false,
    guardCarryingBox: true,
  },
  {
    id: 'beat-5',
    beatNumber: 5,
    scene: 'royal_court_box',
    sceneTitleTelugu: '3. రాజుగారి పరీక్ష',
    sceneTitleEnglish: 'Scene 3 · The King’s Test',
    characterId: 'king',
    teluguText: 'ఓ తెలివైన అన్నదమ్ములారా! ఈ పెట్టెలో ఏముందో మీ తెలివితేటలతో చెప్పండి.',
    englishText: 'O clever brothers! Use your wit and tell me what is inside this box.',
    isDirectDialogue: true,
  },
  {
    id: 'beat-6',
    beatNumber: 6,
    scene: 'clue_weight',
    sceneTitleTelugu: '4. మొదటి ఆధారం — బరువు',
    sceneTitleEnglish: 'Scene 4 · Clue 1 — Weight',
    characterId: 'son1',
    teluguText:
      'ఇందులో తేలికైనవి ఉన్నాయి. ఎందుకంటే, భటుడు దీన్ని తేలికగా మోసుకొచ్చాడు.',
    englishText:
      'There are light things inside, because the guard carried the box very easily.',
    clueTag: 'weight',
    isDirectDialogue: true,
  },
  {
    id: 'beat-7',
    beatNumber: 7,
    scene: 'clue_sound',
    sceneTitleTelugu: '5. రెండవ ఆధారం — శబ్దం',
    sceneTitleEnglish: 'Scene 5 · Clue 2 — Sound',
    characterId: 'son2',
    teluguText:
      'ఇందులో గుండ్రని వస్తువులు ఉన్నాయి. ఎందుకంటే, అవి అందులో దొర్లుతున్నట్లు వినిపించింది.',
    englishText:
      'There are round objects inside, because I heard them rolling around within it.',
    clueTag: 'sound',
    isDirectDialogue: true,
  },
  {
    id: 'beat-8',
    beatNumber: 8,
    scene: 'clue_season',
    sceneTitleTelugu: '6. మూడవ ఆధారం — పరిసరాలు',
    sceneTitleEnglish: 'Scene 6 · Clue 3 — Context',
    characterId: 'son3',
    teluguText:
      'ఇది ఎండాకాలం, భటులు మామిడితోట వైపునుండి వచ్చారు కనుక అవి మామిడికాయలై ఉండవచ్చును.',
    englishText:
      'It is summer, and the guards came from the direction of the mango orchard, so they must be mangoes.',
    clueTag: 'season',
    isDirectDialogue: true,
  },
  {
    id: 'beat-9',
    beatNumber: 9,
    scene: 'box_reveal',
    sceneTitleTelugu: '7. పెట్టె తెరవడం',
    sceneTitleEnglish: 'Scene 7 · Opening the Box',
    characterId: 'king',
    teluguText: 'భటుడా! ఆ పెట్టెను వెంటనే తెరువు!',
    englishText: 'Guard! Open that box at once!',
    clueTag: 'reveal',
    isDirectDialogue: true,
    boxOpen: true,
  },
  {
    id: 'beat-10',
    beatNumber: 10,
    scene: 'box_reveal',
    sceneTitleTelugu: '7. మామిడికాయలు & ఉద్యోగాలు',
    sceneTitleEnglish: 'Scene 7 · Mangoes & Royal Jobs',
    characterId: 'narrator',
    teluguText:
      'రాజు ఆ పెట్టెను తెరవమన్నాడు. అందులో నిజంగానే మామిడికాయలు ఉన్నాయి. రాజు వారియొక్క తెలివితేటలకు మెచ్చుకుని తన సంస్థానంలో తగిన ఉద్యోగాలిచ్చాడు.',
    englishText:
      'The king ordered the box opened. Inside, there really were mangoes! Delighted by their cleverness, the king awarded them suitable positions in his royal court.',
    clueTag: 'reveal',
    isDirectDialogue: false,
    boxOpen: true,
  },
  {
    id: 'beat-11',
    beatNumber: 11,
    scene: 'box_reveal',
    sceneTitleTelugu: '7. రాజుగారి ప్రశంస',
    sceneTitleEnglish: 'Scene 7 · Royal Praise',
    characterId: 'king',
    teluguText:
      'శభాష్! మీ ముగ్గురి సూక్ష్మ పరిశీలనకు, ఐకమత్యానికి మెచ్చుకున్నాను. నా సంస్థానంలో మీకు తగిన ఉద్యోగాలు ఇస్తున్నాను!',
    englishText:
      'Well done! I applaud the keen observation and unity of all three of you. I grant you worthy posts in my royal court!',
    clueTag: 'reveal',
    isDirectDialogue: true,
    boxOpen: true,
  },
];

export const VOCABULARY_LIST: VocabItem[] = [
  {
    id: 'v1',
    word: 'తెలివితేటలు',
    transliteration: 'Telivitetalu',
    syllables: 'తె - లి - వి - తే - ట - లు',
    meaningTelugu: 'బుద్ధి కుశలత, సమయస్ఫూర్తి',
    meaningEnglish: 'Cleverness, sharp wit, intelligence',
    exampleTelugu: 'ముగ్గురు అన్నదమ్ములు తమ తెలివితేటలతో ఉద్యోగం సంపాదించారు.',
  },
  {
    id: 'v2',
    word: 'కరువు',
    transliteration: 'Karuvu',
    syllables: 'క - రు - వు',
    meaningTelugu: 'వర్షాలు లేక పంటలు ఎండిపోయే స్థితి',
    meaningEnglish: 'Drought, severe scarcity of rain and food',
    exampleTelugu: 'తీవ్రమైన కరువు వల్ల పొలాలన్నీ ఎండిపోయాయి.',
  },
  {
    id: 'v3',
    word: 'భటుడు',
    transliteration: 'Bhatudu',
    syllables: 'భ - టు - డు',
    meaningTelugu: 'రాజుగారి సైనికుడు, సేవకుడు',
    meaningEnglish: 'Royal guard, palace soldier',
    exampleTelugu: 'భటుడు ఒక పెట్టె తెచ్చి రాజుగారి ముందు పెట్టాడు.',
  },
  {
    id: 'v4',
    word: 'సైగ',
    transliteration: 'Saiga',
    syllables: 'సై - గ',
    meaningTelugu: 'మాటలు లేకుండా కంటితో లేదా చేతితో చూపే సంకేతం',
    meaningEnglish: 'Silent gesture or signal',
    exampleTelugu: 'రాజుగారు భటుడికి సైగ చేసి పెట్టె తీసుకురమ్మన్నారు.',
  },
  {
    id: 'v5',
    word: 'తేలికైనవి',
    transliteration: 'Telikainavi',
    syllables: 'తే - లి - కై - న - వి',
    meaningTelugu: 'బరువు తక్కువగా ఉండే వస్తువులు',
    meaningEnglish: 'Lightweight objects',
    exampleTelugu: 'పెట్టెలో తేలికైనవి ఉన్నాయని మొదటివాడు చెప్పాడు.',
  },
  {
    id: 'v6',
    word: 'గుండ్రని',
    transliteration: 'Gundrani',
    syllables: 'గుం - డ్ర - ని',
    meaningTelugu: 'వృత్తాకారంలో దొర్లే ఆకారం',
    meaningEnglish: 'Round, spherical in shape',
    exampleTelugu: 'గుండ్రని వస్తువులు పెట్టెలో దొర్లుతున్నట్లు వినిపించింది.',
  },
  {
    id: 'v7',
    word: 'మామిడితోట',
    transliteration: 'Mamidithota',
    syllables: 'మా - మి - డి - తో - ట',
    meaningTelugu: 'మామిడి చెట్లు పెంచే తోట',
    meaningEnglish: 'Mango orchard / mango grove',
    exampleTelugu: 'ఎండాకాలంలో భటులు మామిడితోట వైపునుండి వచ్చారు.',
  },
  {
    id: 'v8',
    word: 'సంస్థానం',
    transliteration: 'Samsthanam',
    syllables: 'సం - స్థా - నం',
    meaningTelugu: 'రాజుగారి రాజ్య పరిపాలనా దర్బారు',
    meaningEnglish: 'Royal court / kingdom estate',
    exampleTelugu: 'రాజు తన సంస్థానంలో వారికి తగిన ఉద్యోగాలిచ్చాడు.',
  },
];

export const DAY_ONE_TIMELINE: PeriodSlot[] = [
  {
    step: '01',
    durationMinutes: 5,
    titleTelugu: 'ప్రారంభ చర్చ (ఉన్ముఖీకరణ)',
    titleEnglish: 'Warm-up Discussion',
    activityTelugu: 'కరువు అంటే ఏమిటి? కష్టం వచ్చినప్పుడు ఆలోచన ఎలా సహాయపడుతుంది? అనే ప్రశ్నలతో పాఠాన్ని ప్రారంభించాలి.',
    activityEnglish: 'Ask students what happens during a drought and how smart thinking helps solve hard problems.',
  },
  {
    step: '02',
    durationMinutes: 15,
    titleTelugu: 'పాత్రల స్వరాలతో కథా శ్రవణం',
    titleEnglish: 'Synchronized Story Listening',
    activityTelugu: 'కథా రంగస్థలంలో ప్రతి పాత్రకు ప్రత్యేక తెలుగు స్వరంతో పూర్తి కథను వినిపించి, బొమ్మలను చూపించాలి.',
    activityEnglish: 'Play the full synchronized character-voiced story on the stage while students follow the highlighted Telugu text.',
  },
  {
    step: '03',
    durationMinutes: 15,
    titleTelugu: 'ఆదర్శ పఠనం & కఠిన పదాలు',
    titleEnglish: 'Guided Reading & Vocabulary',
    activityTelugu: 'పాఠ్యపుస్తకంలోని రెండు పేరాలను స్పష్టంగా చదివి, 8 కఠిన పదాలను అక్షర విభజనతో పలికించాలి.',
    activityEnglish: 'Read both textbook paragraphs aloud together and practice pronouncing the 8 key vocabulary words.',
  },
  {
    step: '04',
    durationMinutes: 10,
    titleTelugu: 'కథా క్రమ అమరిక (కృత్యం)',
    titleEnglish: 'Story Sequencing Check',
    activityTelugu: 'కథలోని నాలుగు ముఖ్య సంఘటనలను విద్యార్థులచే సరైన వరుసలో అమర్చి అర్థం చేసుకున్నారో సరిచూడాలి.',
    activityEnglish: 'Have students arrange the 4 key story events in chronological order to verify Day 1 comprehension.',
  },
];

export const DAY_TWO_TIMELINE: PeriodSlot[] = [
  {
    step: '01',
    durationMinutes: 10,
    titleTelugu: 'మూడు ఆధారాల తార్కిక ప్రయోగం',
    titleEnglish: '3-Clue Mystery Box Lab',
    activityTelugu: 'బరువు, శబ్దం, పరిసరాల ఆధారాలను ఒక్కొక్కటిగా జతచేసి పెట్టెలో మామిడికాయలు ఎలా ఊహించారో వివరించాలి.',
    activityEnglish: 'Use the interactive Deduction Box to step through weight, rolling sound, and season/orchard clues.',
  },
  {
    step: '02',
    durationMinutes: 15,
    titleTelugu: 'ప్రశ్నలు — జవాబులు & పరీక్ష',
    titleEnglish: 'Oral Q&A & Class Quiz',
    activityTelugu: 'పాఠ్యపుస్తక ప్రశ్నలకు విద్యార్థులచే మౌఖికంగా సమాధానాలు చెప్పించి, 5 ప్రశ్నల క్విజ్ నిర్వహించాలి.',
    activityEnglish: 'Guide oral Telugu answers to the 5 comprehension questions and complete the interactive class quiz.',
  },
  {
    step: '03',
    durationMinutes: 15,
    titleTelugu: 'తరగతి పాత్రాభినయం (నాటకం)',
    titleEnglish: 'Live Classroom Role-Play',
    activityTelugu: '6 మంది విద్యార్థులకు పాత్రలు ఇచ్చి, ఒక పాత్ర స్వరాన్ని మ్యూట్ చేసి విద్యార్థితో ప్రత్యక్షంగా చదివించాలి.',
    activityEnglish: 'Assign 6 students to character roles and mute student roles in the theatre so children perform live with the app.',
  },
  {
    step: '04',
    durationMinutes: 5,
    titleTelugu: 'నీతి & ఇంటి పని',
    titleEnglish: 'Moral & Homework',
    activityTelugu: 'సమయస్ఫూర్తి, ఐకమత్యం అనే నీతిని చర్చించి, నోటుబుక్‌లో 3 ఆధారాలను రాసుకొచ్చే ఇంటి పని ఇవ్వాలి.',
    activityEnglish: 'Summarize the moral on teamwork & keen observation, and assign the 3-clue notebook writing homework.',
  },
];

export const SEQUENCE_EVENTS: SequenceEvent[] = [
  {
    id: 'seq-1',
    correctOrder: 1,
    telugu: 'తీవ్రమైన కరువు రావడంతో రైతు తన ముగ్గురు కుమారులను రాజుగారి దగ్గరకు ఉద్యోగం కోసం పంపాడు.',
    english: 'When severe drought struck, the farmer sent his three clever sons to the king to seek work.',
  },
  {
    id: 'seq-2',
    correctOrder: 2,
    telugu: 'రాజుగారు భటుడికి సైగ చేసి ఒక మూసిన పెట్టెను తెప్పించి, అందులో ఏముందో చెప్పమన్నాడు.',
    english: 'The king signaled a guard to bring a closed box and asked the brothers what was inside.',
  },
  {
    id: 'seq-3',
    correctOrder: 3,
    telugu: 'ముగ్గురు అన్నదమ్ములు బరువు, దొర్లే శబ్దం, మామిడితోట ఆధారాలతో అవి మామిడికాయలని ఊహించారు.',
    english: 'Using weight, rolling sound, and the mango orchard clues, the three brothers deduced mangoes.',
  },
  {
    id: 'seq-4',
    correctOrder: 4,
    telugu: 'పెట్టెలో నిజంగానే మామిడికాయలు ఉండటంతో రాజు మెచ్చుకుని తన సంస్థానంలో ఉద్యోగాలిచ్చాడు.',
    english: 'Finding real mangoes inside, the king praised their intelligence and gave them royal jobs.',
  },
];

export const COMPREHENSION_QA: ComprehensionQA[] = [
  {
    id: 'qa-1',
    questionTelugu: '1. రైతు తన ముగ్గురు కుమారులను రాజుగారి దగ్గరకు ఎందుకు పంపాడు?',
    questionEnglish: 'Why did the farmer send his three sons to the king?',
    answerTelugu:
      'తీవ్రమైన కరువు వల్ల పొలాలన్నీ ఎండిపోయి, కుటుంబం ఆకలితో ఉండటంతో రాజుగారిని తెలివితేటలతో మెప్పించి ఉద్యోగం సంపాదించమని పంపాడు.',
    answerEnglish:
      'Because severe drought dried up all the fields and the family was hungry, he sent them to impress the king with their cleverness and earn employment.',
  },
  {
    id: 'qa-2',
    questionTelugu: '2. మొదటి కుమారుడు పెట్టెలో తేలికైనవి ఉన్నాయని ఎలా చెప్పగలిగాడు?',
    questionEnglish: 'How did the first son know there were light objects in the box?',
    answerTelugu:
      'భటుడు ఆ పెట్టెను ఏమాత్రం కష్టపడకుండా తేలికగా మోసుకొచ్చాడు కాబట్టి అందులో తేలికైనవి ఉన్నాయని చెప్పాడు.',
    answerEnglish:
      'He observed that the guard carried the box effortlessly, proving the contents were lightweight.',
  },
  {
    id: 'qa-3',
    questionTelugu: '3. రెండవ కుమారుడు ఏ ఆధారంతో గుండ్రని వస్తువులు ఉన్నాయని చెప్పాడు?',
    questionEnglish: 'Based on what clue did the second son say the objects were round?',
    answerTelugu:
      'పెట్టెను కింద పెట్టినప్పుడు లోపలి వస్తువులు దొర్లుతున్నట్లు శబ్దం వినిపించింది కాబట్టి అవి గుండ్రని వస్తువులని చెప్పాడు.',
    answerEnglish:
      'He listened carefully and heard the objects rolling inside the box, which meant they were round.',
  },
  {
    id: 'qa-4',
    questionTelugu: '4. మూడవ కుమారుడు అవి మామిడికాయలని ఎలా నిర్ధారించాడు?',
    questionEnglish: 'How did the third son conclude they were mangoes?',
    answerTelugu:
      'అది ఎండాకాలం కావడం, భటులు మామిడితోట వైపునుండి రావడాన్ని గమనించి, అన్నల ఆధారాలతో కలిపి అవి మామిడికాయలని చెప్పాడు.',
    answerEnglish:
      'Combining his brothers’ clues with the fact that it was summer and the guards walked from the mango orchard, he deduced they were mangoes.',
  },
  {
    id: 'qa-5',
    questionTelugu: '5. ఈ కథ ద్వారా మనం నేర్చుకునే నీతి ఏమిటి?',
    questionEnglish: 'What moral do we learn from this story?',
    answerTelugu:
      'సూక్ష్మ పరిశీలన, సమయస్ఫూర్తి, ఐకమత్యంతో ఆలోచిస్తే ఎలాంటి క్లిష్ట సమస్యనైనా సులభంగా పరిష్కరించవచ్చు.',
    answerEnglish:
      'With keen observation, quick wit, and teamwork, we can solve even difficult problems easily.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    questionTelugu: 'రైతు పొలాలు ఎందుకు ఎండిపోయాయి?',
    questionEnglish: 'Why did the farmer’s fields dry up?',
    options: [
      { telugu: 'తీవ్రమైన కరువు రావడం వల్ల', english: 'Because of severe drought' },
      { telugu: 'భారీ వర్షాలు పడటం వల్ల', english: 'Because of heavy rains' },
      { telugu: 'పక్షులు ధాన్యం తినడం వల్ల', english: 'Because birds ate the grain' },
    ],
    correctIndex: 0,
    explanationTelugu: 'ఒకసారి తీవ్రమైన కరువు రావడం వల్ల పొలాలన్నీ ఎండిపోయాయి.',
    explanationEnglish: 'A severe drought struck, causing all the fields to dry up.',
  },
  {
    id: 'q2',
    questionTelugu: 'రాజుగారు భటుడికి ఎలా ఆజ్ఞాపించారు?',
    questionEnglish: 'How did the king instruct the guard?',
    options: [
      { telugu: 'ఉత్తరం రాసి ఇచ్చారు', english: 'By writing a letter' },
      { telugu: 'సైగ చేసి తీసుకురమ్మని చెప్పారు', english: 'By gesturing silently' },
      { telugu: 'గట్టిగా అరిచి పిలిచారు', english: 'By shouting loudly' },
    ],
    correctIndex: 1,
    explanationTelugu: 'రాజుగారు భటుడికి సైగ చేసి, ఏదో తీసుకురమ్మని చెప్పారు.',
    explanationEnglish: 'The king signaled the guard silently so the brothers would not hear what was brought.',
  },
  {
    id: 'q3',
    questionTelugu: '“అవి అందులో దొర్లుతున్నట్లు వినిపించింది” అని చెప్పినది ఎవరు?',
    questionEnglish: 'Who said, “It sounded like they were rolling inside”?',
    options: [
      { telugu: 'మొదటి కుమారుడు', english: 'First son' },
      { telugu: 'రెండవ కుమారుడు', english: 'Second son' },
      { telugu: 'మూడవ కుమారుడు', english: 'Third son' },
    ],
    correctIndex: 1,
    explanationTelugu: 'రెండవ కుమారుడు శబ్దాన్ని విని అవి గుండ్రని వస్తువులని చెప్పాడు.',
    explanationEnglish: 'The second son listened to the rolling sound and deduced the objects were round.',
  },
  {
    id: 'q4',
    questionTelugu: 'భటులు ఏ వైపునుండి పెట్టెను తీసుకువచ్చారు?',
    questionEnglish: 'From which direction did the guards bring the box?',
    options: [
      { telugu: 'నది వైపునుండి', english: 'From the river' },
      { telugu: 'వంటశాల వైపునుండి', english: 'From the kitchen' },
      { telugu: 'మామిడితోట వైపునుండి', english: 'From the mango orchard' },
    ],
    correctIndex: 2,
    explanationTelugu: 'ఎండాకాలంలో భటులు మామిడితోట వైపునుండి వచ్చారని మూడవవాడు గమనించాడు.',
    explanationEnglish: 'The third son noticed the guards came from the mango orchard during summer.',
  },
  {
    id: 'q5',
    questionTelugu: 'రాజుగారు ముగ్గురు అన్నదమ్ములకు ఏ బహుమతి ఇచ్చారు?',
    questionEnglish: 'What reward did the king give the three brothers?',
    options: [
      { telugu: 'తన సంస్థానంలో తగిన ఉద్యోగాలిచ్చాడు', english: 'Suitable jobs in his royal court' },
      { telugu: 'ఒక బంగారు రథం ఇచ్చాడు', english: 'A golden chariot' },
      { telugu: 'మామిడితోటను రాసిచ్చాడు', english: 'Gave them the mango orchard' },
    ],
    correctIndex: 0,
    explanationTelugu: 'రాజు వారి తెలివితేటలకు మెచ్చుకుని తన సంస్థానంలో తగిన ఉద్యోగాలిచ్చాడు.',
    explanationEnglish: 'Pleased with their intelligence, the king granted them suitable jobs in his royal court.',
  },
];
