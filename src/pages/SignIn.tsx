import { ApiError } from '@/api/auth';
import { useAuth } from '@/hooks/useAuth';
import type { SignInData } from '@/types/user';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';

const INPUT =
  'h-12 w-full rounded-lg border border-gray px-6 placeholder:text-gray focus-visible:outline-2 focus-visible:outline-brand aria-invalid:border-warning';
const ERROR = 'mt-1 text-sm text-warning';

export default function SignIn() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignInData>({
    defaultValues: { email: '', password: '' },
  });

  const onSubmit: SubmitHandler<SignInData> = async (data) => {
    try {
      await signIn(data);
      navigate('/');
    } catch (err) {
      const rejected =
        err instanceof ApiError && [401, 403, 422].includes(err.status);

      setError('root', {
        message: rejected
          ? 'Email or password is incorrect'
          : 'Sign in failed. Please try again.',
      });
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 pt-12 pb-12 sm:pt-26">
      <h1 className="font-heading mb-4 text-center text-[46px] leading-10 font-bold">
        Sign In
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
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
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            className={INPUT}
            {...register('password', { required: 'Password is required' })}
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

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand h-11 w-30 cursor-pointer self-end rounded-lg text-lg leading-5.75 text-white disabled:cursor-default disabled:opacity-50"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
