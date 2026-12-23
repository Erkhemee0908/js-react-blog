import { Link, useParams } from 'react-router';

export default function Article() {
  const { slug } = useParams();
  return (
    <>
      <Link to="/article">← Back to articles</Link>
      <h1>Article: {slug}</h1>
    </>
  );
}
