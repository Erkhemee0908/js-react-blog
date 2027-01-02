import { updateArticle } from '@/api/articles';
import ArticleForm from '@/components/ArticleForm';
import ErrorMessage from '@/components/ErrorMessage';
import { useArticle } from '@/hooks/useArticles';
import { useAuth } from '@/hooks/useAuth';
import type { ArticleInput } from '@/types/article';
import { Navigate, useNavigate, useParams } from 'react-router';

export default function EditArticle() {
  const { slug = '' } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data, loading, error } = useArticle(slug);

  if (loading) return <p className="py-10 text-center">Loading...</p>;

  if (!data || !user) {
    return (
      <div className="py-10 text-center">
        <ErrorMessage message={error ?? 'Article not found'} />
      </div>
    );
  }

  const { article } = data;
  const token = user.token;

  if (article.author.username !== user.username) {
    return <Navigate to={`/articles/${slug}`} replace />;
  }

  async function save(values: ArticleInput) {
    const updated = await updateArticle(token, slug, values);
    // a new title can change the slug, so use the one from the response
    navigate(`/articles/${updated.article.slug}`);
  }

  return (
    <div className="mx-auto max-w-lg px-4 pt-11 pb-12">
      <ArticleForm
        key={article.slug}
        defaultValues={{
          title: article.title,
          description: article.description,
          body: article.body,
          tagList: article.tagList,
        }}
        submitLabel="Update Article"
        onSubmit={save}
      />
    </div>
  );
}
