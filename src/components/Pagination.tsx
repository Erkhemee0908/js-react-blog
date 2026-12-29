interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  const length = Math.min(7, totalPages);
  const start = Math.max(1, Math.min(page - 3, totalPages - length + 1));
  const pages = Array.from({ length }, (_, i) => start + i);

  return (
    <nav className="flex justify-center">
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          className={`border-brand size-10 cursor-pointer border-y border-r font-semibold first:border-l sm:h-11 ${
            p === page ? 'bg-brand text-white' : 'text-brand hover:bg-brand/10'
          }`}
        >
          {p}
        </button>
      ))}
    </nav>
  );
}
