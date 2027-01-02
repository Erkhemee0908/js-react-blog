import { ApiError } from '@/api/auth';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';

type SettingsValues = {
  username: string;
  email: string;
  bio: string;
  image: string;
  password: string;
};
const FIELD =
  'w-full rounded-lg border border-gray px-6 placeholder:text-gray focus-visible:outline-2 focus-visible:outline-brand aria-invalid:border-warning';
const ERROR = 'mt-1 text-sm text-warning';
const INPUT = `${FIELD} h-12`;
const SERVER_FIELDS = [
  'username',
  'email',
  'bio',
  'image',
  'password',
] as const;

export default function UserSettings() {
  const { user, updateUser, logOut } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<SettingsValues>({
    // fills the form when the user loads, e.g. after a page reload
    values: {
      username: user?.username ?? '',
      email: user?.email ?? '',
      bio: user?.bio ?? '',
      image: user?.image ?? '',
      password: '',
    },
    resetOptions: { keepDirtyValues: true },
  });

  const onSubmit: SubmitHandler<SettingsValues> = async ({
    password,
    ...values
  }) => {
    setSaved(false);
    try {
      await updateUser(password ? { ...values, password } : values);
      resetField('password');
      setSaved(true);
    } catch (err) {
      const serverErrors = err instanceof ApiError ? err.errors : {};
      let shown = false;

      for (const field of SERVER_FIELDS) {
        const message = serverErrors[field];
        if (!message) continue;
        setError(field, {
          message: `${field} ${[message].flat().join(', ')}`,
        });
        shown = true;
      }
      if (!shown) {
        setError('root', { message: 'Update failed, Please try again.' });
      }
    }
  };

  const handleLogout = () => {
    logOut();
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-lg px-4 pt-12 pb-12 sm:pt-26">
      <h1 className="font-heading mb-4 text-center text-[46px] leading-10 font-bold">
        Your Settings
      </h1>

      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div>
          <label htmlFor="username" className="sr-only">
            Username
          </label>
          <input
            type="text"
            id="username"
            placeholder="Username"
            autoComplete="username"
            className={INPUT}
            aria-invalid={!!errors.username}
            {...register('username', {
              required: 'Username is required',
              minLength: {
                value: 3,
                message: 'Username must be at least 3 characters',
              },
              maxLength: {
                value: 20,
                message: 'Username must be at most 20 characters',
              },
            })}
          />
          {errors.username && (
            <p role="alers" className={ERROR}>
              {errors.username.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            type="email"
            id="email"
            placeholder="Email Address"
            autoComplete="email"
            className={INPUT}
            aria-invalid={!!errors.email}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.email && (
            <p role="alert" className={ERROR}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bio" className="sr-only">
            Bio
          </label>
          <textarea
            id="bio"
            placeholder="Input your bio"
            className={`${FIELD} block h-25.5 py-4`}
            aria-invalid={!!errors.bio}
            {...register('bio')}
          />
          {errors.bio && (
            <p role="alert" className={ERROR}>
              {errors.bio.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="image" className="sr-only">
            Avatar image URL
          </label>
          <input
            type="url"
            id="image"
            placeholder="Avatar image (URL)"
            className={INPUT}
            aria-invalid={!!errors.image}
            {...register('image', {
              validate: (value) =>
                !value || URL.canParse(value) || 'Enter a valid URL',
            })}
          />
          {errors.image && (
            <p role="alert" className={ERROR}>
              {errors.image.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="password" className="sr-only">
            New password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Password"
            autoComplete="new-password"
            className={INPUT}
            aria-invalid={!!errors.password}
            {...register('password', {
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
              maxLength: {
                value: 40,
                message: 'Password must be at most 40 characters',
              },
            })}
          />
          {errors.password && (
            <p role="alert" className={ERROR}>
              {errors.password.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p role="alert" className={ERROR}>
            {errors.root.message}
          </p>
        )}
        {saved && <p role="status">Settings saved.</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand h-11 w-36 cursor-pointer self-end rounded-lg text-lg leading-5.75 text-white disabled:cursor-default disabled:opacity-50"
        >
          Update Settings
        </button>
      </form>

      <button
        onClick={handleLogout}
        type="button"
        className="mt-4 h-8 cursor-pointer rounded-md border border-warning px-4 text-xs text-warning"
      >
        Or click here to logout
      </button>
    </div>
  );
}
