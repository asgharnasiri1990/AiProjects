import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOCS, docNeighbours, getDoc } from "@/data/docs";
import { getLocale } from "@/lib/locale";
import { getDict, num } from "@/lib/i18n";

export function generateStaticParams() {
  return DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps<"/docs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) return { title: "مقاله پیدا نشد" };
  return { title: doc.title, description: doc.excerpt };
}

export default async function DocPage({ params }: PageProps<"/docs/[slug]">) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  const locale = await getLocale();
  const t = getDict(locale);
  const { previous, next } = docNeighbours(slug);

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <nav aria-label="مسیر" className="mb-6 flex items-center gap-2 text-xs text-muted">
        <Link href="/docs" className="hover:text-teal-dark">
          پایگاه دانش
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink">{doc.title}</span>
      </nav>

      <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">{doc.title}</h1>
      <p className="mt-3 text-sm text-muted">
        {num(doc.minutes, locale)} {t.docMinutes}
      </p>

      <p className="mt-6 text-[15px] leading-8 text-body">{doc.excerpt}</p>

      <div className="mt-8 space-y-8">
        {doc.sections.map((section, index) => (
          <section key={index}>
            {section.heading && (
              <h2 className="mb-3 text-xl font-semibold text-ink">{section.heading}</h2>
            )}
            <div className="space-y-4">
              {section.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex} className="text-[15px] leading-8 text-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <nav className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/docs/${previous.slug}`}
            className="rounded-xl border border-line bg-surface p-4 transition-colors hover:border-teal/60 hover:bg-white"
          >
            <span className="text-[11px] text-muted">مقالهٔ قبلی</span>
            <span className="mt-1 block text-sm font-medium text-ink">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/docs/${next.slug}`}
            className="rounded-xl border border-line bg-surface p-4 text-end transition-colors hover:border-teal/60 hover:bg-white"
          >
            <span className="text-[11px] text-muted">مقالهٔ بعدی</span>
            <span className="mt-1 block text-sm font-medium text-ink">{next.title}</span>
          </Link>
        )}
      </nav>

      <div className="mt-8">
        <Link href="/docs" className="text-sm text-body underline-offset-4 hover:text-teal-dark hover:underline">
          → همهٔ مقاله‌ها
        </Link>
      </div>
    </article>
  );
}
