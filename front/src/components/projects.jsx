import { PROJECTS } from '../constants/works';
import { Pager, usePaged } from './pager';

// Only real projects (job entries live in the log section).
const items = PROJECTS.filter((p) => p.title);

const firstSentence = (t) => t.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? t;

const Projects = () => {
  const paged = usePaged(items);

  return (
    <section id="work" className="border-t border-line px-5 py-12 sm:px-8">
      <h2 className="mb-6 font-mono text-xs tracking-widest text-dim">
        <span className="text-accent">//</span> work — selected projects
      </h2>
      <div>
        {paged.slice.map((p) => (
          <details key={p.title} className="group border-b border-line last:border-b-0">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1 py-4 [&::-webkit-details-marker]:hidden">
              <span className="text-[15px] font-medium text-fg transition-colors group-hover:text-accent group-open:text-accent">
                {p.title}
              </span>
              <span className="font-mono text-xs text-faint">
                <span className="hidden sm:inline">{(p.highlights ?? p.technologies.slice(0, 3)).join(' · ')}</span>
                <span className="ml-3 inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span>
              </span>
              <span className="col-span-2 mt-1 max-w-[70ch] text-sm text-dim group-open:hidden">
                {firstSentence(p.description)}
              </span>
            </summary>
            <div className="grid gap-6 pb-6 pt-1 md:grid-cols-[minmax(0,1fr)_280px]">
              <div>
                <p className="max-w-[62ch] text-[14.5px] leading-relaxed text-dim">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-[11.5px] text-dim">
                      {t}
                    </li>
                  ))}
                </ul>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-mono text-[13px] text-accent underline-offset-4 hover:underline"
                  >
                    Visit live site <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
              {p.image &&
                (p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`} className="block">
                    <img
                      src={p.image}
                      alt={`${p.title} screenshot`}
                      loading="lazy"
                      className="w-full rounded-lg border border-line object-cover transition-colors hover:border-accent"
                    />
                  </a>
                ) : (
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    className="w-full rounded-lg border border-line object-cover"
                  />
                ))}
            </div>
          </details>
        ))}
      </div>
      <Pager p={paged} label="Work" />
    </section>
  );
};

export default Projects;
