import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium shadow-md"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--accent-primary)',
        color: 'var(--text-primary)',
      }}
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
      <span>Offline Mode · Full LSV Bible &amp; local study progress available</span>
    </div>
  );
}
