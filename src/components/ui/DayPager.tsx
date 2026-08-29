import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DayPagerProps {
  /** Índice del día seleccionado (0 = más reciente). */
  offset: number;
  /** Número total de días disponibles. */
  count: number;
  /** Cambia el día seleccionado. */
  onChange: (offset: number) => void;
}

// Navegación por días compartida (registros de ventas e inventario).
// Izquierda = día anterior (más antiguo), derecha = siguiente (más reciente).
export function DayPager({ offset, count, onChange }: DayPagerProps) {
  if (count <= 1) return null;

  const btn =
    'flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-espresso hover:text-cream text-espresso disabled:opacity-30 transition-all font-bold text-xs uppercase tracking-widest border border-parchment shadow-sm';

  return (
    <div className="flex items-center gap-8">
      <button
        onClick={() => onChange(Math.min(offset + 1, count - 1))}
        disabled={offset === count - 1}
        className={btn}
      >
        <ChevronLeft size={16} />
        Anterior
      </button>

      <div className="flex gap-3">
        {Array.from({ length: count }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => onChange(idx)}
            aria-label={`Día ${idx + 1}`}
            className={
              'w-3 h-3 rounded-full transition-all border border-bark/20 ' +
              (offset === idx
                ? 'bg-gold scale-125 border-gold ring-4 ring-gold/10'
                : 'bg-dust/20 hover:bg-dust/40')
            }
          />
        ))}
      </div>

      <button
        onClick={() => onChange(Math.max(offset - 1, 0))}
        disabled={offset === 0}
        className={btn}
      >
        Siguiente
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
