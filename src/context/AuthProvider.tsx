import { getCurrentUser, loginUser, putUser, registerUser } from '@/api/auth';
import type {
  SignInData,
  SignUpData,
  UpdateUserData,
  User,
} from '@/types/user';
import { ApiError } from '@/api/client';
import { useEffect, useState, type ReactNode } from 'react';
import { AuthContext } from './AuthContext';

const TOKEN_KEY = 'token';

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(
    () => localStorage.getItem(TOKEN_KEY) !== null,
  );

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;

    const controller = new AbortController();

    getCurrentUser(token, controller.signal)
      .then((current) => {
        setUser(current);
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        if (err instanceof ApiError && err.status === 401)
          localStorage.removeItem(TOKEN_KEY);
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  function save(next: User) {
    localStorage.setItem(TOKEN_KEY, next.token);
    setUser(next);
  }

  async function signUp(data: SignUpData) {
    save(await registerUser(data));
  }

  async function signIn(data: SignInData) {
    save(await loginUser(data));
  }

  async function updateUser(data: UpdateUserData) {
    if (!user) throw new Error('Not signed in');
    save(await putUser(user.token, data));
  }

  function logOut() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext value={{ user, loading, signUp, signIn, updateUser, logOut }}>
      {children}
    </AuthContext>
  );
}
