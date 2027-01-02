import ErrorMessage from '@/components/ErrorMessage';
import { InputField } from '@/components/FormField';
import FormPage from '@/components/FormPage';
import SubmitButton from '@/components/SubmitButton';
import { useAuth } from '@/hooks/useAuth';
import { setServerErrors } from '@/utils/setServerErrors';
import { emailRules, passwordLength, usernameRules } from '@/utils/validation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';

type SignUpValues = {
  username: string;
  email: string;
  password: string;
  repeatPassword: string;
  agree: boolean;
};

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
      setServerErrors(
        err,
        setError,
        ['username', 'email', 'password'],
        'Sign up failed. Please try again.',
      );
    }
  };

  return (
    <FormPage title="Sign Up">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
        <InputField
          label="Username"
          autoComplete="username"
          error={errors.username}
          {...register('username', usernameRules)}
        />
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
          autoComplete="new-password"
          error={errors.password}
          {...register('password', {
            required: 'Password is required',
            deps: ['repeatPassword'],
            ...passwordLength,
          })}
        />
        <InputField
          label="Repeat password"
          type="password"
          autoComplete="new-password"
          error={errors.repeatPassword}
          {...register('repeatPassword', {
            required: 'Repeat your password',
            validate: (value, formValues) =>
              value === formValues.password || 'Passwords must match',
          })}
        />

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
          <ErrorMessage message={errors.agree?.message} />
        </div>

        <ErrorMessage message={errors.root?.message} />
        <SubmitButton disabled={isSubmitting} className="w-30">
          Sign Up
        </SubmitButton>
      </form>
    </FormPage>
  );
}
