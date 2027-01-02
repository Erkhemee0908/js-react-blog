import ArticleList from '@/components/ArticleList';
import PopularTags from '@/components/PopularTags';

export default function Articles() {
  return (
    <>
      <section className="bg-brand px-4 py-10 text-center text-white shadow-[inset_0_0_20px_rgba(0,0,0,0.2)] sm:py-12">
        <h1 className="font-heading text-4xl font-bold underline decoration-1 underline-offset-4 text-shadow-[1px_1px_8px_rgb(0_0_0/0.3)] sm:text-[56px]/16">
          Realworld Blog
        </h1>
        <p className="text-lg sm:text-2xl">A place to share your knowledge.</p>
      </section>

      <div className="mx-auto mt-5 flex max-w-208 flex-col gap-4 px-4 pb-12">
        <PopularTags />
        <ArticleList />
      </div>
    </>
  );
}
