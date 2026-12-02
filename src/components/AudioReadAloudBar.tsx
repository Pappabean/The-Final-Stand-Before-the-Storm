import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface AudioReadAloudBarProps {
  title: string;
  segments: string[];
}

const SPEED_OPTIONS = [0.85, 1, 1.15, 1.3];

export function AudioReadAloudBar({ title, segments }: AudioReadAloudBarProps) {
  const [supported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [rate, setRate] = useState<number>(1);
  const [currentIdx, setCurrentIdx] = useState(0);

  const activeRunIdRef = useRef(0);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  function stopPlayback() {
    activeRunIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
    setCurrentIdx(0);
  }

  // Stop automatically if the underlying passage changes or component unmounts
  useEffect(() => {
    stopPlayback();
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [title, segments]);

  if (!supported || segments.length === 0) return null;

  function speakFrom(index: number, runId: number) {
    if (runId !== activeRunIdRef.current) return;
    if (index >= segments.length) {
      setStatus('idle');
      setCurrentIdx(0);
      return;
    }

    const text = segments[index]?.trim();
    if (!text) {
      speakFrom(index + 1, runId);
      return;
    }

    setCurrentIdx(index);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rateRef.current;
    utterance.onend = () => {
      if (runId === activeRunIdRef.current) {
        speakFrom(index + 1, runId);
      }
    };
    utterance.onerror = () => {
      if (runId === activeRunIdRef.current) {
        setStatus('idle');
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  function handlePlayOrToggle() {
    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
      return;
    }
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }

    window.speechSynthesis.cancel();
    const nextRunId = activeRunIdRef.current + 1;
    activeRunIdRef.current = nextRunId;
    setStatus('playing');
    speakFrom(0, nextRunId);
  }

  function handleRateChange(nextRate: number) {
    setRate(nextRate);
    rateRef.current = nextRate;
    if (status === 'playing') {
      const resumeIdx = currentIdx;
      window.speechSynthesis.cancel();
      const nextRunId = activeRunIdRef.current + 1;
      activeRunIdRef.current = nextRunId;
      speakFrom(resumeIdx, nextRunId);
    }
  }

  return (
    <div
      role="region"
      aria-label={`Audio read-aloud for ${title}`}
      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex items-center gap-2">
        <Volume2
          className="h-3.5 w-3.5 shrink-0"
          style={{ color: status === 'playing' ? 'var(--accent-primary)' : 'var(--text-muted)' }}
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={handlePlayOrToggle}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium whitespace-nowrap cursor-pointer"
          style={{
            backgroundColor: status === 'playing' ? 'var(--accent-primary)' : 'var(--bg-surface)',
            borderColor: status === 'playing' ? 'var(--accent-primary)' : 'var(--border-hairline)',
            color: status === 'playing' ? 'var(--accent-text-on-solid)' : 'var(--text-primary)',
          }}
        >
          {status === 'playing' ? (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause Audio</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>{status === 'paused' ? 'Resume Audio' : 'Listen Read-Aloud'}</span>
            </>
          )}
        </button>

        {status !== 'idle' && (
          <button
            type="button"
            onClick={stopPlayback}
            aria-label="Stop read-aloud"
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border px-2 py-1 font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <Square className="h-3 w-3" aria-hidden="true" />
            <span>Stop</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        {status !== 'idle' && (
          <span className="tabular-nums text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Section {currentIdx + 1}/{segments.length}
          </span>
        )}
        <div
          className="inline-flex rounded-md border p-0.5"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-hairline)',
          }}
          role="group"
          aria-label="Playback speed"
        >
          {SPEED_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleRateChange(opt)}
              className="min-h-[26px] rounded px-1.5 text-[11px] font-medium tabular-nums cursor-pointer"
              style={{
                backgroundColor: rate === opt ? 'var(--bg-surface)' : 'transparent',
                color: rate === opt ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              {opt}×
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
