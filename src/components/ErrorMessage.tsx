export default function ErrorMessage({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p role="alert" className="text-warning mt-1 text-sm">
      {message}
    </p>
  );
}
