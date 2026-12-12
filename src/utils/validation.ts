import type { UserRole } from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

/** Mínimo 8 caracteres, con al menos una letra y un número. */
export function isValidPassword(password: string): boolean {
  return password.length >= 8 && /[A-Za-zÀ-ÿ]/.test(password) && /\d/.test(password);
}

export interface RegisterValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole | '';
}

export type RegisterErrors = Partial<Record<keyof RegisterValues, string>>;

export const MESSAGES = {
  nameRequired: 'Ingresa tu nombre completo',
  emailInvalid: 'Introduce un correo válido',
  emailTaken: 'Este correo ya está registrado',
  passwordInvalid: 'La contraseña debe tener mínimo 8 caracteres, con al menos una letra y un número',
  passwordMismatch: 'Las contraseñas no coinciden',
  roleRequired: 'Selecciona el tipo de usuario',
  loginFailed: 'Correo o contraseña incorrectos',
  loginEmailRequired: 'Ingresa tu correo electrónico',
  loginPasswordRequired: 'Ingresa tu contraseña',
  dateRequired: 'Selecciona una fecha',
  datePast: 'Elige una fecha posterior a hoy',
  timeRequired: 'Selecciona una hora',
  timeTaken: 'Esa hora ya está ocupada, elige otra',
} as const;

export function validateRegister(values: RegisterValues, isEmailTaken: (email: string) => boolean): RegisterErrors {
  const errors: RegisterErrors = {};

  if (!values.name.trim()) errors.name = MESSAGES.nameRequired;

  if (!isValidEmail(values.email)) errors.email = MESSAGES.emailInvalid;
  else if (isEmailTaken(values.email)) errors.email = MESSAGES.emailTaken;

  if (!isValidPassword(values.password)) errors.password = MESSAGES.passwordInvalid;

  if (!values.confirmPassword || values.confirmPassword !== values.password) {
    errors.confirmPassword = MESSAGES.passwordMismatch;
  }

  if (!values.role) errors.role = MESSAGES.roleRequired;

  return errors;
}
