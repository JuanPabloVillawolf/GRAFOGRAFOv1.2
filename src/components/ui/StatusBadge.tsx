import { cn } from '../../lib/utils';

type Tone = 'positive' | 'negative' | 'warning' | 'neutral' | 'accent';

interface StatusBadgeProps {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}

const TONES: Record<Tone, string> = {
  positive: 'bg-positive/10 text-positive',
  negative: 'bg-negative/10 text-negative',
  warning: 'bg-warning/15 text-bark',
  neutral: 'bg-parchment text-dust',
  accent: 'bg-gold/10 text-bark',
};

// Píldora de estado compartida — reemplaza los badges ad-hoc con colores fuera de paleta.
export function StatusBadge({ tone = 'neutral', className, children }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full',
        'text-[10px] font-bold uppercase tracking-wider',
        TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
