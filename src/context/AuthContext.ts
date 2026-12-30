import { createContext } from 'react';
import type {
  SignInData,
  SignUpData,
  UpdateUserData,
  User,
} from '@/types/user';

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signUp: (data: SignUpData) => Promise<void>;
  signIn: (data: SignInData) => Promise<void>;
  updateUser: (data: UpdateUserData) => Promise<void>;
  logOut: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
