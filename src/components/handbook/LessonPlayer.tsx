import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Headphones,
  Mic,
  Square,
  Volume2,
  Eye,
  EyeOff,
  Bookmark,
  Check,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  Loader2,
  Play,
  Send,
  Maximize2,
  Star,
} from 'lucide-react';
import type { AccentType, Lesson, PronunciationFeedback } from '../../types';
import { useAppState } from '../../services/syncStore';
import { CommuteLoopController, speakText, stopSpeaking } from '../../services/ttsEngine';
import { AudioRecorder, type RecordedClip } from '../../services/audioRecorder';
import { evaluatePronunciation, hasAiCredentials, runRoleplayTurn } from '../../services/aiClient';
import { FlipShowDialog } from '../translator/FlipShowDialog';

interface LessonPlayerProps {
  lesson: Lesson;
  onBack: () => void;
  onOpenSettings: () => void;
}

interface RoleplayMessage {
  role: 'npc' | 'user';
  en: string;
  zh?: string;
  betterEn?: string;
  betterNoteZh?: string;
}

export function LessonPlayer({ lesson, onBack, onOpenSettings }: LessonPlayerProps) {
  const { profile, settings, savePhrase, savedPhrases, markLessonComplete, toggleLessonComplete } = useAppState();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [accent, setAccent] = useState<AccentType>(lesson.accent || profile.defaultAccent);
  const [blindMode, setBlindMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandedTips, setExpandedTips] = useState<Record<string, boolean>>({});
  const [flipTarget, setFlipTarget] = useState<{ en: string; zh: string; hint?: string } | null>(null);

  // Commute loop state
  const commuteRef = useRef(new CommuteLoopController());
  const [commuteActive, setCommuteActive] = useState(false);
  const [commuteStatus, setCommuteStatus] = useState('');

  // Step 2: Shadowing recorder
  const recorderRef = useRef<AudioRecorder | null>(null);
  const [recordingPhraseId, setRecordingPhraseId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0);
  const [clips, setClips] = useState<Record<string, RecordedClip>>({});
  const clipsRef = useRef<Record<string, RecordedClip>>({});
  clipsRef.current = clips;
  const [evaluatingId, setEvaluatingId] = useState<string | null>(null);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, PronunciationFeedback>>({});
  const [step2Error, setStep2Error] = useState('');

  // Step 3: Roleplay
  const [messages, setMessages] = useState<RoleplayMessage[]>([
    {
      role: 'npc',
      en: lesson.roleplay.openingEn,
      zh: lesson.roleplay.openingZh,
    },
  ]);
  const [rpInput, setRpInput] = useState('');
  const [rpRecording, setRpRecording] = useState(false);
  const [rpLoading, setRpLoading] = useState(false);
  const [rpCompleted, setRpCompleted] = useState(false);
  const [rpSummary, setRpSummary] = useState('');
  const [rpError, setRpError] = useState('');
  const [showNpcZh, setShowNpcZh] = useState(true);

  const isCompleted = profile.completedLessonIds.includes(lesson.id);
  const aiReady = hasAiCredentials(settings);

  useEffect(() => {
    const commute = commuteRef.current;
    return () => {
      commute.stop();
      stopSpeaking();
      recorderRef.current?.cancel();
      for (const c of Object.values(clipsRef.current)) {
        try {
          URL.revokeObjectURL(c.objectUrl);
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const toggleCommute = () => {
    if (commuteActive) {
      commuteRef.current.stop();
      setCommuteActive(false);
      setCommuteStatus('');
      return;
    }
    setCommuteActive(true);
    const items = lesson.phrases.map((p) => ({ id: p.id, en: p.en, zh: p.zh }));
    void commuteRef.current.start(
      items,
      accent,
      settings,
      (idx, stage) => {
        const label =
          stage === 'slow'
            ? '慢速英音'
            : stage === 'zh'
              ? '中文提示'
              : stage === 'normal'
                ? '原速英音'
                : '停頓跟讀…';
        setCommuteStatus(`第 ${idx + 1}/${items.length} 句・${label}`);
      },
      () => {
        setCommuteActive(false);
        setCommuteStatus('');
      },
    );
  };

  const handleToggleRecordPhrase = async (phraseId: string) => {
    setStep2Error('');
    if (recordingPhraseId === phraseId) {
      const clip = await recorderRef.current?.stop();
      setRecordingPhraseId(null);
      setVolume(0);
      if (clip) {
        setClips((prev) => {
          const old = prev[phraseId];
          if (old?.objectUrl) {
            try {
              URL.revokeObjectURL(old.objectUrl);
            } catch {
              // ignore
            }
          }
          return { ...prev, [phraseId]: clip };
        });
      }
      return;
    }
    if (recordingPhraseId) {
      recorderRef.current?.cancel();
      setRecordingPhraseId(null);
    }
    try {
      stopSpeaking();
      const rec = new AudioRecorder();
      recorderRef.current = rec;
      setRecordingPhraseId(phraseId);
      await rec.start({
        onVolume: (v) => setVolume(v),
        autoVad: false,
      });
    } catch (err) {
      setRecordingPhraseId(null);
      setStep2Error(err instanceof Error ? err.message : '無法啟動麥克風，請允許權限。');
    }
  };

  const handleEvaluate = async (phraseId: string, en: string, zh: string) => {
    const clip = clips[phraseId];
    if (!clip) return;
    setStep2Error('');
    setEvaluatingId(phraseId);
    try {
      const fb = await evaluatePronunciation(
        { targetEn: en, targetZh: zh, audioBase64: clip.base64, mimeType: clip.mimeType },
        settings,
      );
      setFeedbackMap((prev) => ({ ...prev, [phraseId]: fb }));
    } catch (err) {
      setStep2Error(err instanceof Error ? err.message : '發音評析失敗。');
    } finally {
      setEvaluatingId(null);
    }
  };

  const submitRoleplay = async (opts: { text?: string; audio?: RecordedClip }) => {
    const userTurnCount = messages.filter((m) => m.role === 'user').length + 1;
    setRpError('');
    setRpLoading(true);
    try {
      const history = messages.map((m) => ({
        role: m.role,
        text: m.en,
      }));
      const res = await runRoleplayTurn(
        {
          lessonTitle: lesson.title,
          scenario: lesson.roleplay,
          history,
          userText: opts.text,
          userAudioBase64: opts.audio?.base64,
          userMimeType: opts.audio?.mimeType,
          turnNumber: userTurnCount,
        },
        settings,
      );

      setMessages((prev) => [
        ...prev,
        {
          role: 'user',
          en: res.userTranscript || opts.text || '（語音回覆）',
          betterEn: res.betterExpressionEn,
          betterNoteZh: res.betterExpressionNoteZh,
        },
        {
          role: 'npc',
          en: res.npcReplyEn,
          zh: res.npcReplyZh,
        },
      ]);
      setRpInput('');
      void speakText(res.npcReplyEn, { accent, speed: 'normal', settings });

      if (res.completed) {
        setRpCompleted(true);
        setRpSummary(res.summaryZh || '表現太棒了！你已順利完成這場實境對話。');
        markLessonComplete(lesson.id);
      }
    } catch (err) {
      setRpError(err instanceof Error ? err.message : '角色扮演回應失敗。');
    } finally {
      setRpLoading(false);
    }
  };

  const toggleRpMic = async () => {
    setRpError('');
    if (rpRecording) {
      const clip = await recorderRef.current?.stop();
      setRpRecording(false);
      setVolume(0);
      if (clip) void submitRoleplay({ audio: clip });
      return;
    }
    try {
      stopSpeaking();
      const rec = new AudioRecorder();
      recorderRef.current = rec;
      setRpRecording(true);
      await rec.start({
        onVolume: (v) => setVolume(v),
        autoVad: settings.autoVad,
        silenceMs: 1600,
        onAutoStop: () => {
          void (async () => {
            const clip = await rec.stop();
            setRpRecording(false);
            setVolume(0);
            if (clip) void submitRoleplay({ audio: clip });
          })();
        },
      });
    } catch (err) {
      setRpRecording(false);
      setRpError(err instanceof Error ? err.message : '麥克風啟動失敗。');
    }
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            commuteRef.current.stop();
            stopSpeaking();
            onBack();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold cursor-pointer hover:opacity-80"
          style={{ backgroundColor: 'var(--tv-surface-muted)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          返回課表
        </button>

        <button
          type="button"
          onClick={toggleCommute}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition active:scale-95"
          style={{
            backgroundColor: commuteActive ? 'var(--tv-accent)' : 'var(--tv-primary)',
            color: commuteActive ? '#fff' : 'var(--tv-primary-ink)',
          }}
        >
          <Headphones className="w-4 h-4" />
          {commuteActive ? '停止連播' : '通勤連播'}
        </button>
      </div>

      {commuteActive && (
        <div
          className="rounded-xl px-4 py-2.5 text-xs font-bold flex items-center justify-between"
          style={{ backgroundColor: 'rgba(217, 119, 6, 0.16)', color: 'var(--tv-accent)' }}
        >
          <span>免看螢幕連播中：{commuteStatus}</span>
          <span className="animate-pulse">●</span>
        </div>
      )}

      {/* Lesson Title Card */}
      <div className="journal-card rounded-2xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold" style={{ color: 'var(--tv-accent)' }}>
              {lesson.isCustom ? `AI 專屬課・${lesson.destination ?? ''}` : `M${lesson.month} · W${lesson.week} · 第 ${lesson.order} 堂`}
            </div>
            <h1 className="text-lg font-extrabold mt-0.5">{lesson.title}</h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--tv-text-muted)' }}>
              {lesson.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleLessonComplete(lesson.id)}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition"
            style={{
              borderColor: isCompleted ? 'var(--tv-success)' : 'var(--tv-border)',
              color: isCompleted ? 'var(--tv-success)' : 'var(--tv-text-muted)',
              backgroundColor: isCompleted ? 'rgba(5, 150, 105, 0.1)' : 'transparent',
            }}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isCompleted ? '已蓋章' : '打卡'}
          </button>
        </div>

        {/* Accent & Blind Listen Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5 pt-3 border-t" style={{ borderColor: 'var(--tv-border)' }}>
          <div className="flex items-center gap-1">
            {(['US', 'UK', 'AU'] as AccentType[]).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAccent(a)}
                className="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition"
                style={{
                  backgroundColor: accent === a ? 'var(--tv-primary)' : 'var(--tv-surface-muted)',
                  color: accent === a ? 'var(--tv-primary-ink)' : 'var(--tv-text-muted)',
                }}
              >
                {a === 'US' ? '美音' : a === 'UK' ? '英音' : '澳音'}
              </button>
            ))}
          </div>
          {step === 1 && (
            <button
              type="button"
              onClick={() => {
                setBlindMode((b) => !b);
                setRevealedIds({});
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: blindMode ? 'rgba(217, 119, 6, 0.16)' : 'var(--tv-surface-muted)',
                color: blindMode ? 'var(--tv-accent)' : 'var(--tv-text)',
              }}
            >
              {blindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {blindMode ? '盲聽遮罩中' : '開啟盲聽'}
            </button>
          )}
        </div>
      </div>

      {/* 3-Step Selector */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { id: 1 as const, label: '1 盲聽拆解' },
          { id: 2 as const, label: '2 錄音跟讀' },
          { id: 3 as const, label: '3 角色扮演' },
        ].map((item) => {
          const active = step === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStep(item.id)}
              className="py-2.5 px-2 rounded-xl text-xs font-bold cursor-pointer transition"
              style={{
                backgroundColor: active ? 'var(--tv-primary)' : 'var(--tv-surface)',
                color: active ? 'var(--tv-primary-ink)' : 'var(--tv-text-muted)',
                border: `1px solid ${active ? 'var(--tv-primary)' : 'var(--tv-border)'}`,
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* STEP 1: Blind Listening & Linking Notes */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-3">
            {lesson.phrases.map((p, idx) => {
              const hidden = blindMode && !revealedIds[p.id];
              const isSaved = savedPhrases.some((s) => s.en.toLowerCase() === p.en.toLowerCase());
              const tipOpen = expandedTips[p.id] ?? true;
              return (
                <div key={p.id} className="journal-card rounded-2xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="text-[11px] font-extrabold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-primary)' }}
                    >
                      核心句 {idx + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setFlipTarget({ en: p.en, zh: p.zh, hint: p.linkingNote })}
                        aria-label="大字展示"
                        className="p-1.5 rounded-lg cursor-pointer hover:opacity-75"
                        style={{ color: 'var(--tv-text-muted)' }}
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!isSaved) {
                            savePhrase({
                              en: p.en,
                              zh: p.zh,
                              source: 'handbook',
                              lessonId: lesson.id,
                              linkingNote: p.linkingNote,
                            });
                          }
                        }}
                        aria-label={isSaved ? '已收藏到口袋' : '收藏到口袋'}
                        className="p-1.5 rounded-lg cursor-pointer hover:opacity-75"
                        style={{ color: isSaved ? 'var(--tv-accent)' : 'var(--tv-text-muted)' }}
                      >
                        {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {hidden ? (
                    <button
                      type="button"
                      onClick={() => setRevealedIds((prev) => ({ ...prev, [p.id]: true }))}
                      className="w-full py-5 px-4 rounded-xl border border-dashed text-center text-xs font-semibold cursor-pointer"
                      style={{ borderColor: 'var(--tv-accent)', color: 'var(--tv-accent)' }}
                    >
                      先按下方播放盲聽，點擊此處揭曉英文原文
                    </button>
                  ) : (
                    <div>
                      <p className="text-base font-bold leading-snug">{p.en}</p>
                      <p className="text-sm mt-1" style={{ color: 'var(--tv-text-muted)' }}>
                        {p.zh}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void speakText(p.en, { accent, speed: 'normal', settings })}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer active:scale-95 transition"
                      style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-ink)' }}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      原速
                    </button>
                    <button
                      type="button"
                      onClick={() => void speakText(p.en, { accent, speed: 'slow', settings })}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer active:scale-95 transition"
                      style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text)' }}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      慢速 0.75x
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedTips((prev) => ({ ...prev, [p.id]: !tipOpen }))}
                      className="text-xs font-semibold ml-auto cursor-pointer"
                      style={{ color: 'var(--tv-accent)' }}
                    >
                      {tipOpen ? '收合連音提示' : '連音提示'}
                    </button>
                  </div>

                  {tipOpen && (
                    <div
                      className="rounded-xl p-3 text-xs space-y-1.5"
                      style={{ backgroundColor: 'var(--tv-surface-muted)' }}
                    >
                      <p className="font-semibold">🎧 聽力拆解：{p.linkingNote}</p>
                      {p.variants.length > 0 && (
                        <p style={{ color: 'var(--tv-text-muted)' }}>
                          替換說法：{p.variants.join(' ／ ')}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 4-Turn Dialogue */}
          <div className="journal-card rounded-2xl p-4 space-y-3">
            <h2 className="text-sm font-extrabold flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" style={{ color: 'var(--tv-primary)' }} />
              實戰對話演練
            </h2>
            <div className="space-y-2.5">
              {lesson.dialogue.map((turn, idx) => {
                const isMe = turn.speaker === 'me';
                return (
                  <div
                    key={idx}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-[10px] font-bold mb-1 px-1" style={{ color: 'var(--tv-text-muted)' }}>
                      {turn.roleLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => void speakText(turn.en, { accent, speed: 'normal', settings })}
                      className="max-w-[90%] rounded-2xl px-3.5 py-2.5 text-left cursor-pointer active:scale-[0.98] transition"
                      style={{
                        backgroundColor: isMe ? 'var(--tv-primary)' : 'var(--tv-surface-muted)',
                        color: isMe ? 'var(--tv-primary-ink)' : 'var(--tv-text)',
                      }}
                    >
                      <p className="text-sm font-semibold leading-snug">{turn.en}</p>
                      <p className="text-xs mt-0.5 opacity-80">{turn.zh}</p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full py-3 rounded-xl font-bold text-sm cursor-pointer"
            style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
          >
            下一步：錄音跟讀練習 →
          </button>
        </div>
      )}

      {/* STEP 2: Shadowing Recorder & AI Pronunciation Feedback */}
      {step === 2 && (
        <div className="space-y-3">
          {!aiReady && (
            <div
              className="rounded-xl p-3 text-xs flex items-center justify-between gap-2"
              style={{ backgroundColor: 'rgba(217, 119, 6, 0.14)' }}
            >
              <span>目前可免費錄音與回放對照；填入自己的免費 Gemini API Key 可啟用「AI 發音評析」。</span>
              <button
                type="button"
                onClick={onOpenSettings}
                className="shrink-0 font-bold underline cursor-pointer"
                style={{ color: 'var(--tv-accent)' }}
              >
                去設定
              </button>
            </div>
          )}

          {step2Error && <p className="text-xs font-semibold text-red-500">{step2Error}</p>}

          {lesson.phrases.map((p, idx) => {
            const isRec = recordingPhraseId === p.id;
            const clip = clips[p.id];
            const fb = feedbackMap[p.id];
            const busy = evaluatingId === p.id;
            return (
              <div key={p.id} className="journal-card rounded-2xl p-4 space-y-3">
                <div>
                  <span className="text-[11px] font-bold" style={{ color: 'var(--tv-accent)' }}>
                    跟讀 {idx + 1}
                  </span>
                  <p className="text-base font-bold mt-0.5">{p.en}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--tv-text-muted)' }}>
                    {p.zh}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void speakText(p.en, { accent, speed: 'slow', settings })}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: 'var(--tv-surface-muted)' }}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    聽示範
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleToggleRecordPhrase(p.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer active:scale-95 transition"
                    style={{
                      backgroundColor: isRec ? '#DC2626' : 'var(--tv-primary)',
                      color: '#fff',
                    }}
                  >
                    {isRec ? <Square className="w-3.5 h-3.5 fill-current" /> : <Mic className="w-3.5 h-3.5" />}
                    {isRec ? '停止錄音' : '開始跟讀'}
                  </button>

                  {clip && !isRec && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          const audio = new Audio(clip.objectUrl);
                          void audio.play();
                        }}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer"
                        style={{ backgroundColor: 'var(--tv-surface-muted)' }}
                      >
                        <Play className="w-3.5 h-3.5" />
                        回放
                      </button>
                      <button
                        type="button"
                        disabled={busy || !aiReady}
                        onClick={() => void handleEvaluate(p.id, p.en, p.zh)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50"
                        style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
                      >
                        {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                        AI 評析
                      </button>
                    </>
                  )}
                </div>

                {isRec && (
                  <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--tv-surface-muted)' }}>
                    <div
                      className="h-full bg-red-500 transition-all duration-75"
                      style={{ width: `${Math.max(8, Math.round(volume * 100))}%` }}
                    />
                  </div>
                )}

                {fb && (
                  <div
                    className="rounded-xl p-3.5 text-xs space-y-1.5 border"
                    style={{ backgroundColor: 'var(--tv-surface-muted)', borderColor: 'var(--tv-border)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">AI 聽力與發音簡評</span>
                      <span className="inline-flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className={`w-3.5 h-3.5 ${sIdx < fb.score ? 'fill-amber-500' : 'opacity-30'}`}
                          />
                        ))}
                      </span>
                    </div>
                    <p><span className="font-semibold">我聽到的：</span>{fb.transcript}</p>
                    <p><span className="font-semibold">聽懂度：</span>{fb.intelligibilityZh}</p>
                    <p><span className="font-semibold">亮點：</span>{fb.strengthsZh}</p>
                    <p><span className="font-semibold">建議：</span>{fb.tipsZh}</p>
                    <p className="font-semibold" style={{ color: 'var(--tv-accent)' }}>{fb.encouragementZh}</p>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => setStep(3)}
            className="w-full py-3 rounded-xl font-bold text-sm cursor-pointer"
            style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
          >
            下一步：AI 實境角色扮演 →
          </button>
        </div>
      )}

      {/* STEP 3: AI Roleplay */}
      {step === 3 && (
        <div className="space-y-3">
          <div className="journal-card rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold" style={{ color: 'var(--tv-accent)' }}>
                對方角色：{lesson.roleplay.partnerRole}
              </span>
              <button
                type="button"
                onClick={() => setShowNpcZh((v) => !v)}
                className="text-xs font-semibold cursor-pointer"
                style={{ color: 'var(--tv-text-muted)' }}
              >
                {showNpcZh ? '隱藏中文' : '顯示中文'}
              </button>
            </div>
            <p className="text-xs">{lesson.roleplay.context}</p>
            <p className="text-xs font-semibold" style={{ color: 'var(--tv-primary)' }}>
              🎯 任務目標：{lesson.roleplay.goalZh}
            </p>
          </div>

          {!aiReady && (
            <div
              className="rounded-xl p-3 text-xs flex items-center justify-between gap-2"
              style={{ backgroundColor: 'rgba(217, 119, 6, 0.14)' }}
            >
              <span>填入自己的免費 Gemini API Key 即可與 AI 進行語音角色扮演；離線時亦可直接下方打卡完成。</span>
              <button
                type="button"
                onClick={onOpenSettings}
                className="shrink-0 font-bold underline cursor-pointer"
                style={{ color: 'var(--tv-accent)' }}
              >
                去設定
              </button>
            </div>
          )}

          {/* Chat Thread */}
          <div className="journal-card rounded-2xl p-4 space-y-3 min-h-[220px]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className="max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm"
                  style={{
                    backgroundColor: m.role === 'user' ? 'var(--tv-primary)' : 'var(--tv-surface-muted)',
                    color: m.role === 'user' ? 'var(--tv-primary-ink)' : 'var(--tv-text)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold leading-snug">{m.en}</p>
                    {m.role === 'npc' && (
                      <button
                        type="button"
                        onClick={() => void speakText(m.en, { accent, speed: 'normal', settings })}
                        aria-label="播放對話"
                        className="shrink-0 p-1 opacity-80 hover:opacity-100 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  {m.role === 'npc' && showNpcZh && m.zh && (
                    <p className="text-xs mt-1 opacity-80">{m.zh}</p>
                  )}
                </div>
                {m.role === 'user' && m.betterEn && (
                  <div
                    className="mt-1.5 max-w-[88%] rounded-xl px-3 py-1.5 text-[11px]"
                    style={{ backgroundColor: 'rgba(217, 119, 6, 0.12)', color: 'var(--tv-text)' }}
                  >
                    <span className="font-bold" style={{ color: 'var(--tv-accent)' }}>更道地：</span>
                    {m.betterEn}
                    {m.betterNoteZh ? `（${m.betterNoteZh}）` : ''}
                  </div>
                )}
              </div>
            ))}
            {rpLoading && (
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--tv-text-muted)' }}>
                <Loader2 className="w-4 h-4 animate-spin" />
                對方思考回覆中…
              </div>
            )}
          </div>

          {rpError && <p className="text-xs font-semibold text-red-500">{rpError}</p>}

          {rpCompleted && (
            <div
              className="rounded-2xl p-4 text-center space-y-2 border-2 border-dashed"
              style={{ borderColor: 'var(--tv-success)', backgroundColor: 'rgba(5, 150, 105, 0.08)' }}
            >
              <p className="text-sm font-extrabold" style={{ color: 'var(--tv-success)' }}>
                🎉 通關成功！已蓋上護照完成章
              </p>
              <p className="text-xs">{rpSummary}</p>
            </div>
          )}

          {/* Input Bar */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!aiReady || rpLoading}
              onClick={() => void toggleRpMic()}
              aria-label={rpRecording ? '停止說話' : '用語音回覆'}
              className="shrink-0 w-12 h-12 rounded-2xl inline-flex items-center justify-center cursor-pointer disabled:opacity-50 active:scale-95 transition"
              style={{
                backgroundColor: rpRecording ? '#DC2626' : 'var(--tv-accent)',
                color: '#fff',
              }}
            >
              {rpRecording ? <Square className="w-5 h-5 fill-current" /> : <Mic className="w-5 h-5" />}
            </button>
            <input
              type="text"
              value={rpInput}
              disabled={!aiReady || rpLoading}
              onChange={(e) => setRpInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && rpInput.trim()) {
                  void submitRoleplay({ text: rpInput.trim() });
                }
              }}
              placeholder={rpRecording ? '正在聆聽中…' : '也可以直接打字用英文回覆'}
              className="flex-1 px-3.5 py-3 rounded-2xl border text-sm outline-none disabled:opacity-60"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-border)',
                color: 'var(--tv-text)',
              }}
            />
            <button
              type="button"
              disabled={!aiReady || rpLoading || !rpInput.trim()}
              onClick={() => void submitRoleplay({ text: rpInput.trim() })}
              aria-label="送出回覆"
              className="shrink-0 w-12 h-12 rounded-2xl inline-flex items-center justify-center cursor-pointer disabled:opacity-40"
              style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-ink)' }}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

          {!isCompleted && (
            <button
              type="button"
              onClick={() => markLessonComplete(lesson.id)}
              className="w-full py-3 rounded-xl font-bold text-sm border cursor-pointer"
              style={{
                borderColor: 'var(--tv-success)',
                color: 'var(--tv-success)',
                backgroundColor: 'rgba(5, 150, 105, 0.08)',
              }}
            >
              ✓ 直接標記本課完成・蓋護照章
            </button>
          )}
        </div>
      )}

      <FlipShowDialog
        open={Boolean(flipTarget)}
        onClose={() => setFlipTarget(null)}
        en={flipTarget?.en ?? ''}
        zh={flipTarget?.zh ?? ''}
        hint={flipTarget?.hint}
        source="handbook"
      />
    </div>
  );
}
