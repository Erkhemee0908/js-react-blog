import { Link } from 'react-router';

const articles = [
  { slug: 'hello-world', title: 'Hello world' },
  { slug: 'react-router', title: 'React Router basics' },
];

export default function Articles() {
  return (
    <>
      <h1>Articles</h1>
      <ul>
        {articles.map((article) => (
          <li key={article.slug}>
            <Link to={`/article/${article.slug}`}>{article.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
