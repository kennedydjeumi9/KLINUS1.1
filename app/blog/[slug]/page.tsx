import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts } from "../posts";

function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post – KLINUS" };
  return {
    title: `${post.title} – KLINUS`,
    description: post.summary,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return notFound();

  const isProtectClientData = slug === "protect-client-data";

  return (
    <main className="min-h-screen bg-white text-black">
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-16 md:pb-32 md:pt-24">
        <div className="text-sm text-black/60">{post.date}</div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">{post.title}</h1>
        <p className="mt-3 text-[17px] leading-7 text-black/70">{post.summary}</p>

        <div className="prose prose-lg mt-8 max-w-none">
          {isProtectClientData ? (
            <>
              <h2>1) Lock down logins</h2>
              <p>Use a second step when signing in (a code or an app). It keeps strangers out even if a password leaks.</p>

              <h2>2) Keep laptops and phones protected</h2>
              <p>Turn on device encryption and use a screen lock. If a device is lost, your client files stay unreadable.</p>

              <h2>3) Train for tricky emails</h2>
              <p>Give your team short, regular practice spotting fake emails. A minute saved here can prevent a bad day.</p>

              <h2>4) Back up automatically</h2>
              <p>Save copies to two places (office + cloud) and test restores monthly. If something breaks, you can bounce back fast.</p>

              <h2>5) Update software on a schedule</h2>
              <p>Set updates to run weekly so security fixes apply without anyone needing to remember.</p>

              <h2>6) Limit access to need‑to‑know</h2>
              <p>Staff should only see the folders they need for their work. Fewer doors mean fewer worries.</p>

              <h2>7) Have a simple plan for "what if"</h2>
              <p>Write down who to call, where backups live, and how to work if the office is offline. Keep it short and easy to follow.</p>

              <hr />
              <p>
                Need help putting this in place? <a href="mailto:kennedy@klinus.org">Email KLINUS</a> or
                <a className="ml-1" href="https://calendly.com/kennedy-klinus/30min?month=2025-10">book a quick consult</a>.
              </p>
            </>
          ) : (
            <>
              <p>This article is coming soon. Check back shortly.</p>
            </>
          )}
        </div>
      </article>
    </main>
  );
}
