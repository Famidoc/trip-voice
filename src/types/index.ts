export type AccentType = 'US' | 'UK' | 'AU';
export type TtsAccent = AccentType | 'ZH' | 'FR' | 'DE' | 'IT' | 'ES' | 'JA' | 'KO' | 'AUTO';
export type ThemeMode = 'system' | 'light' | 'dark';
export type NavTab = 'handbook' | 'translator' | 'pocket' | 'emergency';
export type TranslatorMode = 'dialog' | 'subtitle' | 'photo';
export type LessonCategory =
  | 'warmup'
  | 'airport'
  | 'hotel'
  | 'dining'
  | 'shopping'
  | 'sightseeing'
  | 'transport'
  | 'emergency'
  | 'review'
  | 'custom';

export interface PhraseItem {
  id: string;
  en: string;
  zh: string;
  linkingNote: string;
  variants: string[];
}

export interface DialogueTurn {
  speaker: 'local' | 'me';
  roleLabel: string;
  en: string;
  zh: string;
}

export interface RoleplayScenario {
  partnerRole: string;
  context: string;
  openingEn: string;
  openingZh: string;
  goalZh: string;
}

export interface Lesson {
  id: string;
  order: number;
  month: number; // 1..5
  week: number; // 1..22
  dayInWeek: number; // 1..5
  title: string;
  subtitle: string;
  category: LessonCategory;
  accent: AccentType;
  phrases: PhraseItem[];
  dialogue: DialogueTurn[];
  roleplay: RoleplayScenario;
  isCustom?: boolean;
  destination?: string;
}

export type EmergencyCategory =
  | 'airport'
  | 'food'
  | 'medical'
  | 'transport'
  | 'emergency'
  | 'hotel';

export interface EmergencyCard {
  id: string;
  category: EmergencyCategory;
  titleZh: string;
  en: string;
  zh: string;
  pronunciationTip: string;
}

export interface SavedPhrase {
  id: string;
  en: string;
  zh: string;
  source: 'handbook' | 'translator' | 'custom';
  lessonId?: string;
  detectedLang?: string;
  linkingNote?: string;
  pinnedEmergency?: boolean;
  createdAt: number;
}

export interface SuggestedReply {
  en: string;
  zh: string;
  tone: string;
  linkingNote: string;
}

export interface TranslationEntry {
  id: string;
  direction: 'foreign-to-zh' | 'zh-to-foreign';
  mode: 'dialog' | 'subtitle';
  detectedLang: string;
  targetLang?: string;
  sourceText: string;
  translatedText: string;
  pronunciationHint?: string;
  suggestedReplies: SuggestedReply[];
  createdAt: number;
}

export interface ImageTranslationItem {
  original: string;
  zh: string;
  note?: string;
  highlight?: 'recommended' | 'warning' | 'price';
}

export interface ImageTranslationResult {
  summary: string;
  detectedLang: string;
  items: ImageTranslationItem[];
  usefulPhrases: Array<{
    en: string;
    zh: string;
    linkingNote: string;
  }>;
}

export interface PronunciationFeedback {
  score: number;
  transcript: string;
  intelligibilityZh: string;
  strengthsZh: string;
  tipsZh: string;
  encouragementZh: string;
}

export interface RoleplayResponse {
  userTranscript: string;
  npcReplyEn: string;
  npcReplyZh: string;
  betterExpressionEn?: string;
  betterExpressionNoteZh?: string;
  completed: boolean;
  summaryZh?: string;
}

export interface UserProfile {
  departureDate: string; // YYYY-MM-DD
  destination: string;
  completedLessonIds: string[];
  streak: number;
  lastStudyDate: string | null;
  defaultAccent: AccentType;
  defaultTargetLang: string;
  updatedAt: number;
}

export interface AppSettings {
  customGeminiKey: string;
  geminiModel: string;
  preferOfflineTts: boolean;
  theme: ThemeMode;
  autoVad: boolean;
  subtitleFontSize: 'normal' | 'large';
}

export interface MonthMeta {
  month: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  weeksRange: string;
  lessonCount: number;
  badgeColor: string;
}

export interface BackupPayload {
  version: number;
  exportedAt: string;
  profile: UserProfile;
  customLessons: Lesson[];
  savedPhrases: SavedPhrase[];
  translationHistory: TranslationEntry[];
}
