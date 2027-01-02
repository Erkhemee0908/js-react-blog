import ErrorMessage from '@/components/ErrorMessage';
import { InputField, TextareaField } from '@/components/FormField';
import SubmitButton from '@/components/SubmitButton';
import { useTags } from '@/hooks/useArticles';
import type { ArticleInput } from '@/types/article';
import { setServerErrors } from '@/utils/setServerErrors';
import { requiredText } from '@/utils/validation';
import { useController, useForm, type SubmitHandler } from 'react-hook-form';

const TAG_LIMIT = 5;

const EMPTY: ArticleInput = {
  title: '',
  description: '',
  body: '',
  tagList: [],
};

interface Props {
  defaultValues?: ArticleInput;
  submitLabel: string;
  onSubmit: (values: ArticleInput) => Promise<void>;
}

export default function ArticleForm({
  defaultValues = EMPTY,
  submitLabel,
  onSubmit,
}: Props) {
  const { data } = useTags();
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ArticleInput>({ defaultValues });
  const { field: tags } = useController({ name: 'tagList', control });

  const popular = data?.tags.filter(Boolean).slice(0, TAG_LIMIT) ?? [];
  const options = [...new Set([...defaultValues.tagList, ...popular])];

  function toggleTag(tag: string) {
    tags.onChange(
      tags.value.includes(tag)
        ? tags.value.filter((t) => t !== tag)
        : [...tags.value, tag],
    );
  }

  const submit: SubmitHandler<ArticleInput> = async (values) => {
    try {
      await onSubmit(values);
    } catch (err) {
      setServerErrors(
        err,
        setError,
        ['title', 'description', 'body'],
        'Could not save the article. Please try again.',
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      noValidate
      className="flex flex-col gap-4"
    >
      <InputField
        label="Title"
        error={errors.title}
        {...register('title', requiredText('Title'))}
      />
      <InputField
        label="Short description"
        error={errors.description}
        {...register('description', requiredText('Description'))}
      />
      <TextareaField
        label="Input your text"
        error={errors.body}
        {...register('body', requiredText('Text'))}
      />

      <div className="flex flex-wrap gap-1.5">
        {options.map((tag) => {
          const selected = tags.value.includes(tag);

          return (
            <button
              key={tag}
              type="button"
              aria-pressed={selected}
              onClick={() => toggleTag(tag)}
              className={`cursor-pointer rounded-lg border px-4 text-xs leading-5 font-semibold ${
                selected ? 'border-brand text-brand' : 'border-gray text-gray'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <ErrorMessage message={errors.root?.message} />
      <SubmitButton disabled={isSubmitting} className="w-33">
        {submitLabel}
      </SubmitButton>
    </form>
  );
}
