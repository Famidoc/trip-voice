import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { ModalDialog } from '../common/ModalDialog';
import { generateCustomLesson, hasAiCredentials } from '../../services/aiClient';
import { useAppState } from '../../services/syncStore';
import type { Lesson } from '../../types';

interface CustomLessonDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: (lesson: Lesson) => void;
  onOpenSettings: () => void;
}

const PRESET_TOPICS = [
  '英國火車轉乘與牡蠣卡',
  '美國公路自駕加油與停車',
  '義大利餐館點餐與結帳',
  '瑞士山區纜車與買票',
  '德國藥局看診與成藥',
  '法國麵包店與市集殺價',
];

export function CustomLessonDialog({
  open,
  onClose,
  onCreated,
  onOpenSettings,
}: CustomLessonDialogProps) {
  const { profile, settings, addCustomLesson } = useAppState();
  const [destination, setDestination] = useState(profile.destination || '歐洲自由行');
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const ready = hasAiCredentials(settings);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('請輸入想加強的旅遊情境或主題。');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const lesson = await generateCustomLesson(
        { destination: destination.trim() || '歐美自由行', topic: topic.trim() },
        settings,
      );
      addCustomLesson(lesson);
      setTopic('');
      onCreated(lesson);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成失敗，請稍後再試。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalDialog open={open} onClose={onClose} title="AI 依目的地生成專屬補充課">
      <div className="p-5 space-y-4 overflow-y-auto">
        {!ready && (
          <div
            className="p-3.5 rounded-xl text-sm flex items-center justify-between gap-3"
            style={{ backgroundColor: 'rgba(217, 119, 6, 0.14)', color: 'var(--tv-text)' }}
          >
            <span>需先填入親友通行碼或 Gemini API Key 才能使用 AI 加課。</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
              style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
            >
              去設定
            </button>
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-1.5">旅遊國家／城市</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="例如：英國倫敦、義大利米蘭、美西公路"
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
            style={{
              backgroundColor: 'var(--tv-surface-muted)',
              borderColor: 'var(--tv-border)',
              color: 'var(--tv-text)',
            }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5">想特別演練的情境</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="例如：倫敦地鐵罷工改搭公車"
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
            style={{
              backgroundColor: 'var(--tv-surface-muted)',
              borderColor: 'var(--tv-border)',
              color: 'var(--tv-text)',
            }}
          />
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {PRESET_TOPICS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTopic(preset)}
                className="px-2.5 py-1 rounded-full text-xs border cursor-pointer hover:opacity-80 transition"
                style={{
                  borderColor: 'var(--tv-border)',
                  backgroundColor: 'var(--tv-surface)',
                  color: 'var(--tv-text-muted)',
                }}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-sm font-medium text-red-500">{error}</p>
        )}

        <button
          type="button"
          disabled={loading || !ready}
          onClick={() => void handleGenerate()}
          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm cursor-pointer disabled:opacity-50 transition"
          style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-ink)' }}
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {loading ? 'AI 編寫課程中（約 5–10 秒）…' : '立即生成一堂聽說課'}
        </button>
      </div>
    </ModalDialog>
  );
}
