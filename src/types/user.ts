export interface User {
  email: string;
  token: string;
  username: string;
  bio: string | null;
  image: string | null;
}

export interface SignUpData {
  username: string;
  email: string;
  password: string;
}

export type SignInData = Pick<SignUpData, 'email' | 'password'>;

export type UpdateUserData = Partial<
  SignUpData & { bio: string; image: string }
>;

export type ServerErrors = Record<string, string | string[]>;
