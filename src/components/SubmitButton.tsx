import type { ComponentProps } from 'react';

export default function SubmitButton({
  className = '',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      type="submit"
      className={`bg-brand h-11 cursor-pointer self-end rounded-lg text-lg leading-5.75 text-white disabled:cursor-default disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
