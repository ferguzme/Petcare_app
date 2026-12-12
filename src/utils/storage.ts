export const STORAGE_KEYS = {
  users: 'petcare:users',
  session: 'petcare:session',
  bookings: 'petcare:bookings',
} as const;

/**
 * Lee y parsea un valor de localStorage.
 * Si la clave no existe, el JSON está corrupto o localStorage no está disponible,
 * devuelve el valor por defecto sin lanzar errores.
 */
export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Serializa y guarda un valor en localStorage. Ignora errores de cuota o de acceso. */
export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage no disponible (modo privado, cuota llena): la app sigue funcionando en memoria.
  }
}
