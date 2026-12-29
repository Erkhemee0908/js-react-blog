import heart from '@/assets/heart.svg';

export default function LikeButton({ count }: { count: number }) {
  return (
    <button
      type="button"
      disabled
      className="border-brand text-brand flex items-center gap-2 rounded-lg border px-4 py-2 text-xs"
    >
      <img src={heart} alt="" className="size-6" />
      {count}
    </button>
  );
}
