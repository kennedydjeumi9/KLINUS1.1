import Link from "next/link";
import { posts } from "./posts";

export const metadata = {
  title: "Blog – KLINUS",
  description: "Insights on law firm IT, cybersecurity, backups, and uptime.",
};

export default function BlogIndex() {
  const [featured, ...rest] = posts;

  return (
    <main className="min-h-screen bg-white text-black">
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6">
          <div className="overflow-hidden rounded-b-[28px] border-x border-b border-black/10">
            <div className="bg-[radial-gradient(1200px_600px_at_0%_0%,#111_0%,#000_60%)] px-6 py-16 text-white md:px-10 md:py-24">
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.06] tracking-tight md:text-6xl">
                Read the latest from KLINUS
              </h1>
              <p className="mt-4 max-w-2xl text-white/80 text-lg">
                Practical guidance for law firm IT, security, and uptime.
              </p>
            </div>
            {/* Featured card */}
            {featured && (
              <article className="bg-white p-6 md:p-10">
                <div className="text-sm text-black/60">{featured.date}</div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                  <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                </h2>
                <p className="mt-2 max-w-3xl text-black/70">{featured.summary}</p>
                <div className="mt-4">
                  <Link href={`/blog/${featured.slug}`} className="font-semibold text-black hover:underline">
                    Read more
                  </Link>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* Rest of posts */}
      {rest.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-10">
          <div className="grid gap-8 md:grid-cols-2">
            {rest.map((p) => (
              <article key={p.slug} className="rounded-2xl border border-black/10 p-6 transition-colors hover:border-black/30">
                <div className="text-sm text-black/60">{p.date}</div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="mt-2 text-black/70">{p.summary}</p>
                <div className="mt-4">
                  <Link href={`/blog/${p.slug}`} className="font-semibold text-black hover:underline">
                    Read more
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
