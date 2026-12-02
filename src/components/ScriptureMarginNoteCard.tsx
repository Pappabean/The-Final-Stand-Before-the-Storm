import { CheckCircle2, NotebookPen, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { ScriptureNoteEntry } from '../types/reader';

interface ScriptureMarginNoteCardProps {
  refKey: string;
  label: string;
  existingNote?: ScriptureNoteEntry;
  onSaveNote: (refKey: string, label: string, note: string) => void;
  onDeleteNote: (refKey: string) => void;
}

export function ScriptureMarginNoteCard({
  refKey,
  label,
  existingNote,
  onSaveNote,
  onDeleteNote,
}: ScriptureMarginNoteCardProps) {
  const [open, setOpen] = useState(Boolean(existingNote?.note));
  const [draft, setDraft] = useState(existingNote?.note ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  const [lastKey, setLastKey] = useState(refKey);
  if (lastKey !== refKey) {
    setLastKey(refKey);
    setDraft(existingNote?.note ?? '');
    setOpen(Boolean(existingNote?.note));
    setSavedNotice(false);
  }

  return (
    <div
      className="rounded-xl border p-4 space-y-3"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
          <NotebookPen className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <span>Margin Note · {label}</span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="text-xs underline underline-offset-4 cursor-pointer"
          style={{ color: 'var(--accent-primary)' }}
        >
          {open ? 'Collapse' : existingNote?.note ? 'View / Edit Note' : 'Add Margin Note'}
        </button>
      </div>

      {open && (
        <div className="space-y-2.5">
          <textarea
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Record observations, cross-references, or reflections for ${label}...`}
            className="w-full rounded-lg border p-3 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              {savedNotice && (
                <span
                  className="inline-flex items-center gap-1 text-xs font-medium"
                  style={{ color: 'var(--success-fg)' }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Saved
                </span>
              )}
              {existingNote?.note && (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteNote(refKey);
                    setDraft('');
                    setOpen(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs cursor-pointer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onSaveNote(refKey, label, draft);
                setSavedNotice(true);
                setTimeout(() => setSavedNotice(false), 2000);
              }}
              className="min-h-[34px] rounded-lg px-4 py-1 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-text-on-solid)',
              }}
            >
              Save Margin Note
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
