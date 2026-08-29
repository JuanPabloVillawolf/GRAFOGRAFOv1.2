import { cn } from '../../lib/utils';

type Variant = 'primary' | 'ghost' | 'danger';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const VARIANTS: Record<Variant, string> = {
  // CTA principal cálido (café → bark)
  primary:
    'bg-espresso text-cream hover:bg-bark shadow-lg shadow-espresso/20',
  // Secundario con borde
  ghost:
    'bg-surface border border-mist text-espresso hover:bg-parchment',
  // Destructivo (usa token semántico negative)
  danger:
    'border border-negative/40 text-negative hover:bg-negative/10',
};

// Botón compartido: unifica el CTA repetido en toda la app.
// Conserva colores/tipografía; acepta className para ajustes puntuales.
export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl py-3 px-6',
        'text-sm font-bold uppercase tracking-widest transition-all',
        'disabled:opacity-50 disabled:pointer-events-none',
        VARIANTS[variant],
        className
      )}
    >
      {children}
    </button>
  );
}
