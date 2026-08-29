// Mapeo único categoría → icono + estilo, compartido por POS, Inventario y Dashboard.
// Fuente única de verdad para iconos de categoría (parte de la base white-label).
import {
  Library, BookOpen, Coffee, GlassWater, CupSoda, IceCream, Cookie,
  Utensils, ShoppingBag, Gift, Ticket, Wine, Beer, Sparkles,
  PenTool, Wrench, Zap, Receipt,
} from 'lucide-react';

export type CategoryStyle = {
  icon: any;
  color: string;
  bg: string;
  border: string;
  text: string;
  hex: string;
};

// Palabras clave → icono. Se usan para deducir el icono desde el NOMBRE de la
// categoría o desde el campo `icon` del producto.
export const ICON_MAP: Record<string, any> = {
  library: Library, 'librería': Library, book: BookOpen, books: BookOpen, libro: BookOpen, libros: BookOpen,
  coffee: Coffee, cafe: Coffee, 'café': Coffee, taza: Coffee, chai: Coffee, 'té': Coffee, te: Coffee,
  chocolate: Coffee, tisana: Coffee, tisanas: Coffee,
  drink: GlassWater, drinks: GlassWater, bebida: GlassWater, bebidas: GlassWater, vaso: GlassWater,
  cup: GlassWater, copa: GlassWater, matcha: GlassWater,
  soda: CupSoda, refresco: CupSoda, popote: CupSoda,
  'ice-cream': IceCream, icecream: IceCream, nieve: IceCream, helado: IceCream, postre: IceCream,
  shopping: ShoppingBag, bag: ShoppingBag, bolsa: ShoppingBag, merch: ShoppingBag, bazar: ShoppingBag,
  cookie: Cookie, cookies: Cookie, snack: Cookie, snacks: Cookie, snak: Cookie,
  'panadería': Cookie, galleta: Cookie, bread: Cookie, pan: Cookie,
  food: Utensils, alimento: Utensils, alimentos: Utensils, comida: Utensils, plato: Utensils, utensils: Utensils,
  gift: Gift, regalo: Gift, regalos: Gift, detalle: Gift,
  papel: BookOpen, 'papelería': BookOpen,
  ticket: Ticket, event: Ticket, evento: Ticket, bolete: Ticket, entrada: Ticket,
  wine: Wine, vino: Wine, vinos: Wine, alcohol: Wine, beer: Beer, cerveza: Beer,
  sparkles: Sparkles, otros: Sparkles, otro: Sparkles, estrella: Sparkles,
};

const mk = (icon: any, bg: string, border: string, hex: string): CategoryStyle => ({
  icon, color: 'bg-dust/10', bg, border, text: 'text-dust', hex,
});

export const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  'Libros': mk(Library, 'bg-bark/5', 'border-bark/10', '#8B6F47'),
  'Books': mk(Library, 'bg-bark/5', 'border-bark/10', '#8B6F47'),
  'Librería': mk(Library, 'bg-bark/5', 'border-bark/10', '#8B6F47'),
  'Café': mk(Coffee, 'bg-espresso/5', 'border-espresso/10', '#2C1A0E'),
  'Coffee': mk(Coffee, 'bg-espresso/5', 'border-espresso/10', '#2C1A0E'),
  'Bebidas': mk(CupSoda, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Drinks': mk(CupSoda, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Nieve': mk(IceCream, 'bg-sage/5', 'border-sage/10', '#6B7B5E'),
  'Ice Cream': mk(IceCream, 'bg-sage/5', 'border-sage/10', '#6B7B5E'),
  'Helados': mk(IceCream, 'bg-sage/5', 'border-sage/10', '#6B7B5E'),
  'Snacks': mk(Cookie, 'bg-bark/5', 'border-bark/10', '#8B6F47'),
  'Cookies': mk(Cookie, 'bg-bark/5', 'border-bark/10', '#8B6F47'),
  'Alimentos': mk(Utensils, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Food': mk(Utensils, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Accesorios': mk(ShoppingBag, 'bg-dust/5', 'border-dust/10', '#9E8E7A'),
  'Regalos': mk(ShoppingBag, 'bg-dust/5', 'border-dust/10', '#9E8E7A'),
  'Gifts': mk(ShoppingBag, 'bg-dust/5', 'border-dust/10', '#9E8E7A'),
  'Bazar': mk(ShoppingBag, 'bg-dust/5', 'border-dust/10', '#9E8E7A'),
  'Eventos': mk(Ticket, 'bg-gold/5', 'border-gold/10', '#D4A843'),
  'Events': mk(Ticket, 'bg-gold/5', 'border-gold/10', '#D4A843'),
  'Vinos': mk(Wine, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Wine': mk(Wine, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Otros': mk(Sparkles, 'bg-dust/5', 'border-dust/10', '#9E8E7A'),
  'Other': mk(Sparkles, 'bg-dust/5', 'border-dust/10', '#9E8E7A'),
  'General': mk(Receipt, 'bg-dust/5', 'border-dust/10', '#9E8E7A'),
  'Servicios': mk(Zap, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Comida': mk(Utensils, 'bg-terra/5', 'border-terra/10', '#C4622D'),
  'Papelería': mk(PenTool, 'bg-sage/5', 'border-sage/10', '#6B7B5E'),
  'Mantenimiento': mk(Wrench, 'bg-bark/5', 'border-bark/10', '#8B6F47'),
};

// Overrides explícitos para categorías con nombre en clave que no se deducen.
// Ej: { 'halfbreed': Coffee, 'hp': Coffee }
export const CATEGORY_ICON_OVERRIDES: Record<string, any> = {};

export const getCategoryStyle = (cat: string): CategoryStyle => {
  const normalized = (cat || '').trim().toLowerCase();
  const key = Object.keys(CATEGORY_STYLES).find(k => k.toLowerCase() === normalized);
  return CATEGORY_STYLES[key || 'Otros'];
};

// Icono de un producto. Prioridad:
// 1) override explícito de categoría, 2) categoría exacta, 3) palabra clave en el
// nombre de la categoría, 4) campo `icon` del producto, 5) fallback (Otros).
export const getProductIcon = (iconName: string | undefined, category: string): any => {
  const cat = (category || '').trim().toLowerCase();

  if (CATEGORY_ICON_OVERRIDES[cat]) return CATEGORY_ICON_OVERRIDES[cat];

  const exact = Object.keys(CATEGORY_STYLES).find(k => k.toLowerCase() === cat);
  if (exact) return CATEGORY_STYLES[exact].icon;

  const kw = Object.keys(ICON_MAP)
    .filter(k => k.length >= 4)
    .sort((a, b) => b.length - a.length)
    .find(k => cat.includes(k));
  if (kw) return ICON_MAP[kw];

  if (iconName) {
    const ni = iconName.trim().toLowerCase();
    if (ICON_MAP[ni]) return ICON_MAP[ni];
  }
  return CATEGORY_STYLES['Otros'].icon;
};
