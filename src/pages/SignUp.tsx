import { ApiError } from '@/api/auth';
import { useAuth } from '@/hooks/useAuth';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';

type SignUpValues = {
  username: string;
  email: string;
  password: string;
  repeatPassword: string;
  agree: boolean;
};

const INPUT =
  'h-12 w-full rounded-lg border border-gray px-6 placeholder:text-gray focus-visible:outline-2 focus-visible:outline-brand aria-invalid:border-red-600';
const ERROR = 'mt-1 text-sm text-red-600';
const SERVER_FIELDS = ['username', 'email', 'password'] as const;

export default function SignUp() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
      repeatPassword: '',
      agree: false,
    },
  });

  const onSubmit: SubmitHandler<SignUpValues> = async ({
    username,
    email,
    password,
  }) => {
    try {
      await signUp({ username, email, password });
      navigate('/');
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
        setError('root', { message: 'Sign up failed. Please try again.' });
      }
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 pt-12 pb-12 sm:pt-26">
      <h1 className="font-heading mb-4 text-center text-[46px] leading-10 font-bold">
        Sign Up
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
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
            aria-invalid={!!errors.username}
            className={INPUT}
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
            <p role="alert" className={ERROR}>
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
            placeholder="Email address"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={INPUT}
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
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            className={INPUT}
            {...register('password', {
              required: 'Password is required',
              deps: ['repeatPassword'],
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

        <div>
          <label htmlFor="repeatPassword" className="sr-only">
            Repeat password
          </label>
          <input
            type="password"
            id="repeatPassword"
            placeholder="Repeat Password"
            autoComplete="new-password"
            aria-invalid={!!errors.repeatPassword}
            className={INPUT}
            {...register('repeatPassword', {
              required: 'Repeat your password',
              validate: (value, formValues) =>
                value === formValues.password || 'Passwords must match',
            })}
          />
          {errors.repeatPassword && (
            <p role="alert" className={ERROR}>
              {errors.repeatPassword.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              aria-invalid={!!errors.agree}
              className="accent-brand size-4"
              {...register('agree', {
                required: 'You must agree to personal data processing',
              })}
            />
            I agree to the processing of my personal data
          </label>
          {errors.agree && (
            <p role="alert" className={ERROR}>
              {errors.agree.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p role="alert" className={ERROR}>
            {errors.root.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand h-11 w-30 cursor-pointer self-end rounded-lg text-lg leading-5.75 text-white disabled:cursor-default disabled:opacity-50"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
