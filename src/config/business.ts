// Configuración del negocio — fuente única de verdad para todo lo específico del tenant.
// Para adaptar la app a otra librería/cafetería, se edita SOLO este archivo.
// (Base para la versión genérica/white-label: nombre, moneda, zona horaria, etc.)

export interface BusinessConfig {
  /** Nombre visible del negocio (login, sidebar, encabezados). */
  name: string;
  /** Frase corta bajo el nombre / título del dashboard. */
  tagline: string;
  /** Giro del negocio (ej. "librería-cafetería"), usado en el prompt del asistente. */
  businessType: string;
  /** Ubicación mostrada en la UI (ej. "Tijuana, B.C."). */
  location: string;
  /** Etiqueta corta de ubicación (ej. "TJ"). */
  locationShort: string;
  /** Zona horaria IANA usada para todos los registros y cálculos de "hoy". */
  timezone: string;
  /** Locale para formateo de fechas y moneda (ej. "es-MX"). */
  locale: string;
  /** Código de moneda ISO 4217 (ej. "MXN"). */
  currency: string;
  /** Umbral por debajo del cual el stock se considera crítico. */
  lowStockThreshold: number;
  /** Horario operativo usado en gráficas por hora (24h). */
  businessHours: { open: number; close: number };
  /** Métodos de pago estándar ofrecidos en el POS (además de "Pendiente" y "Gratis", que son comportamientos especiales). */
  paymentMethods: string[];
}

export const business: BusinessConfig = {
  name: 'Grafógrafo',
  tagline: 'Pero primero un café ... ☕',
  businessType: 'librería-cafetería',
  location: 'Tijuana, B.C.',
  locationShort: 'TJ',
  timezone: 'America/Tijuana',
  locale: 'es-MX',
  currency: 'MXN',
  lowStockThreshold: 5,
  businessHours: { open: 9, close: 21 },
  paymentMethods: ['Efectivo', 'Tarjeta', 'Transferencia'],
};
