import { ApiError } from '@/api/client';
import ErrorMessage from '@/components/ErrorMessage';
import { InputField } from '@/components/FormField';
import FormPage from '@/components/FormPage';
import SubmitButton from '@/components/SubmitButton';
import { useAuth } from '@/hooks/useAuth';
import type { SignInData } from '@/types/user';
import { emailRules } from '@/utils/validation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';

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
    <FormPage title="Sign In">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
        <InputField
          label="Email address"
          type="email"
          autoComplete="email"
          error={errors.email}
          {...register('email', emailRules)}
        />
        <InputField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password}
          {...register('password', { required: 'Password is required' })}
        />
        <ErrorMessage message={errors.root?.message} />
        <SubmitButton disabled={isSubmitting} className="w-30">
          Sign In
        </SubmitButton>
      </form>
    </FormPage>
  );
}
