import { blogPosts,getPostBySlug,formatDate } from "@/app/components/blogPosts";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;
  return {
    title,
    description,
    openGraph: { title, description, images: [post.image] },
  };
}

// [text](/link) ko clickable link banata hai
function RichText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    return (
      <Link
        key={i}
        href={m[2]}
        className="font-medium text-[#007aff] underline underline-offset-2 hover:text-[#005ec4]"
      >
        {m[1]}
      </Link>
    );
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <main className="mx-auto max-w-3xl px-5 py-25">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Link href="/blog" className="text-sm font-medium text-[#007aff] hover:underline">
        ← Back to Blog
      </Link>

      <span className="mt-6 inline-block rounded-full bg-[#e8f2ff] px-3 py-1 text-xs font-semibold text-[#007aff]">
        {post.category}
      </span>
      <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-gray-500">
        {formatDate(post.date)} · {post.readTime}
      </p>

      <img
        src={post.image}
        alt={post.title}
        className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover"
      />

      <article className="mt-8 space-y-5 text-[17px] leading-8 text-gray-700">
        {post.content.map((block, i) => {
          if (block.type === "h2")
            return (
              <h2 key={i} className="pt-4 text-2xl font-semibold text-gray-900">
                {block.text}
              </h2>
            );

          if (block.type === "ul")
            return (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            );

          if (block.type === "table")
            return (
              <div key={i} className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full min-w-[480px] text-left text-base leading-6">
                  <thead className="bg-[#e8f2ff] text-gray-900">
                    <tr>
                      {block.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-t border-gray-200 even:bg-gray-50">
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-3 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          if (block.type === "callout")
            return (
              <div
                key={i}
                className="rounded-xl border-l-4 border-[#007aff] bg-[#e8f2ff] p-5 text-gray-800"
              >
                <RichText text={block.text} />
              </div>
            );

          return (
            <p key={i}>
              <RichText text={block.text} />
            </p>
          );
        })}
      </article>

      {/* FAQs */}
      {post.faqs?.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-semibold text-gray-900">FAQs</h2>
          <div className="space-y-3">
            {post.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-gray-200 bg-white px-5 py-4 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-gray-900">
                  {f.q}
                  <span className="text-[#007aff] transition group-open:rotate-45 text-2xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-base leading-7 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <div className="mt-12 rounded-2xl border-l-4 border-[#007aff] bg-[#e8f2ff] p-6 text-center">
        <h3 className="text-xl font-semibold text-gray-900">Ready to book your Goa adventure?</h3>
        <p className="mt-2 text-gray-600">No payment required to enquire. Same-day booking available.</p>
        <a
          href="https://wa.me/917678464517?text=Hi%2C%20I%20want%20to%20know%20more%20about%20your%20packages."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:bg-[#1ebe5b]"
        >
          Chat on WhatsApp
        </a>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="mt-14">
          <h3 className="mb-5 text-xl font-semibold text-gray-900">More articles</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="rounded-xl border border-gray-200 p-4 transition hover:shadow-md"
              >
                <p className="font-medium text-gray-900">{p.title}</p>
                <p className="mt-1 text-xs text-gray-500">{formatDate(p.date)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}