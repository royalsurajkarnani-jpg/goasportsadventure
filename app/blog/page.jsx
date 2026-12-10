import Link from "next/link";
import { blogPosts,formatDate  } from "../components/blogPosts";

export const metadata = {
  title: "Blog | Goa Sports Adventure",
  description: "Travel tips, water sports guides and Goa trip ideas.",
};

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-35">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Our Blog</h1>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
          Tips, guides and ideas to plan your Goa water sports and adventure trip.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="rounded-full bg-[#e8f2ff] px-3 py-1 text-xs font-semibold text-[#007aff]">
                  {post.category}
                </span>
                <h2 className="mt-3 text-lg font-semibold leading-snug text-gray-900 group-hover:text-[#007aff]">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm text-gray-600">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}