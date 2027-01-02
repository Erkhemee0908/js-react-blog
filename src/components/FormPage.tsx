import type { ReactNode } from 'react';

export default function FormPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 pt-12 pb-12 sm:pt-26">
      <h1 className="font-heading mb-4 text-center text-[46px] leading-10 font-bold">
        {title}
      </h1>
      {children}
    </div>
  );
}
