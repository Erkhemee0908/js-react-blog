import ErrorMessage from '@/components/ErrorMessage';
import { InputField, TextareaField } from '@/components/FormField';
import FormPage from '@/components/FormPage';
import SubmitButton from '@/components/SubmitButton';
import { useAuth } from '@/hooks/useAuth';
import { setServerErrors } from '@/utils/setServerErrors';
import { emailRules, passwordLength, usernameRules } from '@/utils/validation';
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
      setServerErrors(
        err,
        setError,
        ['username', 'email', 'bio', 'image', 'password'],
        'Update failed. Please try again.',
      );
    }
  };

  const handleLogout = () => {
    logOut();
    navigate('/');
  };

  return (
    <FormPage title="Your Settings">
      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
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
        <TextareaField
          label="Bio"
          placeholder="Input your bio"
          error={errors.bio}
          {...register('bio')}
        />
        <InputField
          label="Avatar image URL"
          placeholder="Avatar image (URL)"
          type="url"
          error={errors.image}
          {...register('image', {
            validate: (value) =>
              !value || URL.canParse(value) || 'Enter a valid URL',
          })}
        />
        <InputField
          label="New password"
          placeholder="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password}
          {...register('password', passwordLength)}
        />

        <ErrorMessage message={errors.root?.message} />
        {saved && <p role="status">Settings saved.</p>}

        <SubmitButton disabled={isSubmitting} className="w-36">
          Update Settings
        </SubmitButton>
      </form>

      <button
        onClick={handleLogout}
        type="button"
        className="border-warning text-warning mt-4 h-8 cursor-pointer rounded-md border px-4 text-xs"
      >
        Or click here to logout
      </button>
    </FormPage>
  );
}
