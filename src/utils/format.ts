/** Formatea un valor en pesos colombianos: 30000 → "$30.000". */
export function formatCOP(value: number): string {
  const digits = Math.round(value).toString();
  return `$${digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

/** Duración legible: 45 → "45 min", 90 → "1 h 30 min", 480 → "8 h". */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** Fecha local de hoy en formato AAAA-MM-DD (no usa UTC para evitar desfases de zona horaria). */
export function todayISO(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Franjas horarias disponibles: de 08:00 a 17:00, cada hora. */
export const TIME_SLOTS: string[] = Array.from({ length: 10 }, (_, index) => `${String(8 + index).padStart(2, '0')}:00`);

/** Normaliza texto para búsquedas: minúsculas y sin tildes. */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/** Genera un id único; usa crypto.randomUUID cuando está disponible. */
export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
