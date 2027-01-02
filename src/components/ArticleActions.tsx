import { deleteArticle } from '@/api/articles';
import ErrorMessage from '@/components/ErrorMessage';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';

const BUTTON = 'h-8 cursor-pointer rounded-lg border px-4 text-xs';

export default function ArticleActions({
  slug,
  token,
}: {
  slug: string;
  token: string;
}) {
  const navigate = useNavigate();
  const dialog = useRef<HTMLDialogElement>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  function openModal() {
    setError('');
    dialog.current?.showModal();
  }

  async function handleDelete() {
    setDeleting(true);
    setError('');
    try {
      await deleteArticle(token, slug);
      navigate('/', { replace: true });
    } catch {
      setError('Could not delete the article. Please try again.');
      setDeleting(false);
    }
  }

  return (
    <div className="flex gap-2">
      <Link
        to={`/articles/${slug}/edit`}
        className={`${BUTTON} border-brand text-brand flex items-center`}
      >
        Edit
      </Link>
      <button
        type="button"
        onClick={openModal}
        className={`${BUTTON} border-warning text-warning`}
      >
        Delete
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="delete-title"
        onCancel={(event) => {
          if (deleting) event.preventDefault();
        }}
        className="text-dark m-auto w-80 rounded-lg p-6 backdrop:bg-black/50"
      >
        <h2 id="delete-title" className="font-heading text-xl font-bold">
          Delete this article?
        </h2>
        <p className="text-gray mt-2">This cannot be undone.</p>
        <ErrorMessage message={error} />
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            disabled={deleting}
            onClick={() => dialog.current?.close()}
            className={`${BUTTON} border-gray`}
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className={`${BUTTON} border-warning bg-warning text-white disabled:opacity-50`}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </dialog>
    </div>
  );
}
