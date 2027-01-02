import { createArticle } from '@/api/articles';
import ArticleForm from '@/components/ArticleForm';
import { useAuth } from '@/hooks/useAuth';
import type { ArticleInput } from '@/types/article';
import { useNavigate } from 'react-router';

export default function NewArticle() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function publish(values: ArticleInput) {
    if (!user) return;
    const { article } = await createArticle(user.token, values);
    navigate(`/articles/${article.slug}`);
  }

  return (
    <div className="mx-auto max-w-lg px-4 pt-11 pb-12">
      <ArticleForm submitLabel="Publish Article" onSubmit={publish} />
    </div>
  );
}
