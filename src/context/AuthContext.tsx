import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session, User, UserRole } from '../types';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';
import { createId } from '../utils/format';

/** Id con el que se registran las reservas hechas sin iniciar sesión. */
export const GUEST_ID = 'guest';
export const GUEST_NAME = 'Invitado';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

interface AuthContextValue {
  users: User[];
  currentUser: User | null;
  /** Id del usuario en sesión o del invitado. */
  activeUserId: string;
  /** Nombre del usuario en sesión o "Invitado". */
  activeUserName: string;
  isEmailTaken: (email: string) => boolean;
  register: (input: RegisterInput) => User;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  reset: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const sameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => readStorage<User[]>(STORAGE_KEYS.users, []));
  const [session, setSession] = useState<Session | null>(() => readStorage<Session | null>(STORAGE_KEYS.session, null));

  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORAGE_KEYS.session, session), [session]);

  // Mantiene sincronizadas varias pestañas abiertas.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.users) setUsers(readStorage<User[]>(STORAGE_KEYS.users, []));
      if (event.key === STORAGE_KEYS.session) setSession(readStorage<Session | null>(STORAGE_KEYS.session, null));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const currentUser = useMemo(
    () => (session ? users.find((user) => user.id === session.userId) ?? null : null),
    [session, users],
  );

  const isEmailTaken = useCallback((email: string) => users.some((user) => sameEmail(user.email, email)), [users]);

  const register = useCallback((input: RegisterInput) => {
    const user: User = {
      id: createId(),
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      password: input.password,
      role: input.role,
    };
    setUsers((previous) => [...previous, user]);
    setSession({ userId: user.id });
    return user;
  }, []);

  const login = useCallback(
    (email: string, password: string) => {
      const user = users.find((candidate) => sameEmail(candidate.email, email) && candidate.password === password);
      if (!user) return false;
      setSession({ userId: user.id });
      return true;
    },
    [users],
  );

  const logout = useCallback(() => setSession(null), []);

  const reset = useCallback(() => {
    setUsers([]);
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      users,
      currentUser,
      activeUserId: currentUser?.id ?? GUEST_ID,
      activeUserName: currentUser?.name ?? GUEST_NAME,
      isEmailTaken,
      register,
      login,
      logout,
      reset,
    }),
    [users, currentUser, isEmailTaken, register, login, logout, reset],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return context;
}
