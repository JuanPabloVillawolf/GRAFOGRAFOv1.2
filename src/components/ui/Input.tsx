import { cn } from '../../lib/utils';

const base =
  'w-full bg-parchment/30 border border-mist rounded-xl py-3 px-4 text-sm text-espresso outline-none focus:border-bark transition-colors placeholder:text-dust/60';

// Campos de formulario compartidos con estilos y focus unificados (antes ~20 copias divergentes).

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(base, className)} />;
}

export function TextArea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(base, 'resize-none', className)} />;
}

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className={cn(base, 'appearance-none cursor-pointer', className)}>
      {children}
    </select>
  );
}
