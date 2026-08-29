import { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingCart, Package, Receipt, Coffee, History, Users, ArrowDownCircle, X } from 'lucide-react';
import { cn, getTodayMX } from '../lib/utils';
import { business } from '../config/business';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  currentUser: any;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ activeView, setActiveView, currentUser, isOpen, onClose }: SidebarProps) {
  const [now, setNow] = useState(getTodayMX());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'Operaciones' },
    { id: 'ventas', label: 'Ventas del día', icon: ShoppingCart, section: 'Operaciones' },
    { id: 'gastos', label: 'Gastos del día', icon: ArrowDownCircle, section: 'Operaciones' },
    { id: 'cuentas', label: 'Cuentas abiertas', icon: Users, section: 'Operaciones' },
    { id: 'inventario', label: 'Inventario', icon: Package, section: 'Operaciones' },
    { id: 'registros', label: 'Registro de ventas', icon: Receipt, section: 'Registros' },
    { id: 'registros_inventario', label: 'Registro de inventario', icon: History, section: 'Registros' },
  ];

  const sections = ['Operaciones', 'Registros'];

  return (
    <aside className={cn(
      "fixed lg:static inset-y-0 left-0 z-50 w-[280px] bg-espresso flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 shrink-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="p-8 border-b border-white/10 relative">
        <button
          onClick={onClose}
          className="lg:hidden absolute right-4 top-4 text-dust hover:text-cream"
          aria-label="Cerrar menú"
        >
          <X size={24} />
        </button>
        <div className="font-serif text-3xl text-cream tracking-wide flex items-center gap-3">
          <Coffee size={28} className="text-gold" />
          {business.name}
        </div>
        <div className="text-[12px] text-dust tracking-[0.15em] uppercase mt-2 font-medium">
          Punto de Venta
        </div>
      </div>

      <nav className="py-8 flex-1 flex flex-col">
        {sections.map((section, idx) => (
          <div key={section} className={cn("mb-8", idx === sections.length - 1 && "mt-auto mb-4")}>
            <div className="text-[11px] tracking-[0.2em] uppercase text-dust/60 px-8 mb-5 font-bold">
              {section}
            </div>
            <div className="space-y-2">
              {menuItems
                .filter((item) => item.section === section)
                .map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={cn(
                      "w-full flex items-center justify-start text-left gap-4 px-8 py-4 text-[16px] transition-colors border-l-4 h-[56px]",
                      activeView === item.id
                        ? "text-gold bg-gold/10 border-gold font-medium"
                        : "text-white/40 hover:text-cream hover:bg-white/5 border-transparent"
                    )}
                  >
                    <item.icon size={20} />
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-8 border-t border-white/10 text-dust text-[13px] bg-espresso/20 space-y-4">
        {currentUser && (
          <div className="flex items-center gap-3 pb-4 border-b border-white/5">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold shrink-0">
              <Users size={20} />
            </div>
            <div className="overflow-hidden">
              <div className="text-white/80 font-medium truncate">{currentUser.name}</div>
              <div className="text-[10px] uppercase tracking-widest text-gold/60 font-bold">{currentUser.role}</div>
            </div>
          </div>
        )}
        <div>
          <div className="capitalize font-medium text-white/50">{now.toLocaleDateString(business.locale, { weekday: 'long', timeZone: business.timezone })}</div>
          <div className="text-white/30 text-sm mt-1">
            {now.toLocaleDateString(business.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: business.timezone })}
            <span className="ml-2 opacity-50 uppercase text-[9px] tracking-tighter">{business.locationShort}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
