import TagList from '@/components/TagList';
import { useTags } from '@/hooks/useArticles';

const TAG_LIMIT = 5;

export default function PopularTags() {
  const { data } = useTags();
  if (!data) return null;

  return (
    <section className="border-gray rounded-lg border p-4">
      <h2 className="font-heading mb-3 font-bold">Popular tags</h2>
      <TagList limit={TAG_LIMIT} tags={data.tags} />
    </section>
  );
}
