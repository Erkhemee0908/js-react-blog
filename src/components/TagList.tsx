export default function TagList({
  tags,
  limit = 10,
}: {
  tags: string[];
  limit?: number;
}) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {tags.slice(0, limit).map((tag) => (
        <li
          key={tag}
          className="rounded-lg border border-gray-400 px-4 text-xs font-semibold leading-5 text-gray-400"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
