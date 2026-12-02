import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ActiveSection, FontSizeOption, ReaderSettings, ReadingTheme } from '../types/reader';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  settings: ReaderSettings;
  onUpdateSettings: (partial: Partial<ReaderSettings>) => void;
}

const NAV_ITEMS: { id: ActiveSection; label: string }[] = [
  { id: 'daily', label: 'Daily Reading' },
  { id: 'continuous', label: '90-Day Continuous' },
  { id: 'search', label: 'Bible & Search' },
  { id: 'eschatology', label: 'Eschatology' },
  { id: 'apologetics', label: 'Apologetics' },
  { id: 'principles', label: '20 Principles' },
  { id: 'import', label: 'Import Text' },
];

const THEME_OPTIONS: { id: ReadingTheme; label: string; swatch: string }[] = [
  { id: 'light', label: 'Light', swatch: '#FAF9F6' },
  { id: 'sepia', label: 'Sepia', swatch: '#F4ECD8' },
  { id: 'dark', label: 'Dark', swatch: '#141413' },
];

const FONT_SIZE_OPTIONS: { id: FontSizeOption; label: string }[] = [
  { id: 'sm', label: 'Small' },
  { id: 'base', label: 'Medium' },
  { id: 'lg', label: 'Large' },
  { id: 'xl', label: 'Extra Large' },
];

export function TopBar({
  activeSection,
  onSelectSection,
  settings,
  onUpdateSettings,
}: TopBarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!settingsOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setSettingsOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [settingsOpen]);

  return (
    <header
      className="sticky top-0 z-30 border-b transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => onSelectSection('daily')}
          className="font-serif-book text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 cursor-pointer"
          style={{ color: 'var(--text-primary)' }}
        >
          NRSVue Reader
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-4 xl:gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className="relative py-1 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Install & Display Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton />

          <div className="relative shrink-0" ref={popoverRef}>
            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-expanded={settingsOpen}
              aria-label="Reading display settings"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: settingsOpen ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Display</span>
            </button>

          {settingsOpen && (
            <div
              role="dialog"
              aria-label="Reading display preferences"
              className="absolute right-0 mt-2 w-72 rounded-xl border p-5 shadow-lg z-40"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                <span className="text-sm font-semibold">Reading Display</span>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Close display settings"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-5">
                {/* Theme Selector */}
                <div>
                  <span
                    className="block text-xs font-medium mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Paper Theme
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {THEME_OPTIONS.map((t) => {
                      const active = settings.theme === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => onUpdateSettings({ theme: t.id })}
                          className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition-all cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                            borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="h-3 w-3 rounded-full border"
                            style={{
                              backgroundColor: t.swatch,
                              borderColor: 'var(--text-muted)',
                            }}
                          />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Font Size Selector */}
                <div>
                  <span
                    className="block text-xs font-medium mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Text Size
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {FONT_SIZE_OPTIONS.map((opt) => {
                      const active = settings.fontSize === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onUpdateSettings({ fontSize: opt.id })}
                          className="min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                            borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                            color: active ? 'var(--accent-text-on-solid)' : 'var(--text-primary)',
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Toggles */}
                <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                  <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[36px]">
                    <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                      Daily Verse Numbers
                    </span>
                    <input
                      type="checkbox"
                      checked={settings.showVerseNumbers}
                      onChange={(e) => onUpdateSettings({ showVerseNumbers: e.target.checked })}
                      className="h-4 w-4 accent-current cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[36px]">
                    <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                      Interpretive Context Panel
                    </span>
                    <input
                      type="checkbox"
                      checked={settings.showStudyLens}
                      onChange={(e) => onUpdateSettings({ showStudyLens: e.target.checked })}
                      className="h-4 w-4 accent-current cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </header>
  );
}
