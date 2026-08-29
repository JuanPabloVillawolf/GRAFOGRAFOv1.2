import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  /** Ancho máximo (clase Tailwind), por defecto max-w-md. */
  maxWidth?: string;
  className?: string;
  children: React.ReactNode;
}

// Modal compartido: overlay + animación + cabecera opcional + tope de altura con scroll.
// Unifica el shell repetido y la escala de z-index (siempre por encima del sidebar).
export function Modal({ open, onClose, title, icon, maxWidth = 'max-w-md', className, children }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-espresso/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'bg-surface w-full rounded-3xl shadow-2xl border border-parchment',
              'max-h-[90vh] overflow-y-auto',
              maxWidth,
              className
            )}
          >
            {title && (
              <div className="flex items-center justify-between p-6 border-b border-mist">
                <div className="flex items-center gap-2">
                  {icon}
                  <h3 className="font-serif text-lg text-espresso">{title}</h3>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Cerrar"
                  className="text-dust hover:text-espresso transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            )}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
