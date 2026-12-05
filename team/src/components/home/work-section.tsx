import Image from "next/image";
import { ArrowUpRight } from "@/components/icons";
import { Eyebrow } from "@/components/eyebrow";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import { getMember, team } from "@/content/team";
import { projects } from "@/content/work";
import type { Locale } from "@/lib/i18n";
import { displayTracking, focusRing, shell } from "@/lib/styles";

export function WorkSection({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section id="work" className="scroll-mt-24 border-b border-line">
      <div className={`${shell} py-16 md:py-24`}>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow locale={locale}>{text.work.eyebrow}</Eyebrow>
              <h2
                className={`mt-4 max-w-[20ch] font-display text-section font-semibold leading-[1.1] ${displayTracking(locale)}`}
              >
                {text.work.title}
              </h2>
            </div>
            <p className="text-sm leading-7 text-muted lg:col-span-4">
              {text.work.lede}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
          {projects.map((project, index) => {
            const member = project.memberSlug
              ? getMember(project.memberSlug)
              : undefined;
            const shortName =
              member?.name[locale].split(" ")[0] ??
              project.by?.[locale] ??
              team.name[locale];
            const note =
              project.slug === "price-compare"
                ? text.work.source
                : project.href
                  ? text.work.live
                  : text.work.soon;

            return (
              <Reveal
                key={project.slug}
                delay={(index % 3) * 60}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col bg-canvas transition-colors duration-300 hover:bg-surface">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={text.openNewTab}
                      aria-label={`${project.title[locale]} — ${text.work.live}`}
                      className={`absolute inset-0 z-10 ${focusRing}`}
                    />
                  ) : null}

                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface">
                    <Image
                      src={project.image}
                      alt={project.title[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <span className="absolute end-3 top-3 rounded-full border border-line bg-canvas/80 px-2.5 py-1 font-mono text-[9px] text-muted backdrop-blur">
                      {text.work.by} {shortName}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {project.title[locale]}
                    </h3>
                    <p className="mt-2 max-w-xl text-[12px] leading-6 text-muted">
                      {project.description[locale]}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4">
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                        {project.note[locale]}
                      </span>
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={text.openNewTab}
                          className={`relative z-20 inline-flex items-center gap-1 text-[11px] font-medium text-accent hover:underline hover:underline-offset-4 ${focusRing}`}
                        >
                          {note}
                          <ArrowUpRight size={12} />
                        </a>
                      ) : (
                        <span className="text-[11px] text-muted">{note}</span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

        </div>
      </div>
    </section>
  );
}
