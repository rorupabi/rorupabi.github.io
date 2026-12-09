import { EXPERIENCES } from '../constants/works';
import { Pager, usePaged } from './pager';

const firstSentence = (t) => {
  const s = t.replace(/\s+/g, ' ');
  return s.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? s;
};

const Experience = () => {
  const paged = usePaged(EXPERIENCES);
  return (
  <section id="log" className="border-t border-line px-5 py-12 sm:px-8">
    <h2 className="mb-6 font-mono text-xs tracking-widest text-dim">
      <span className="text-accent">//</span> log — where I have shipped
    </h2>
    <ol>
      {paged.slice.map((e) => (
        <li key={`${e.year}-${e.role}`} className="border-b border-line last:border-b-0">
          <details className="group">
            <summary className="grid cursor-pointer list-none gap-x-5 gap-y-1 py-4 sm:grid-cols-[170px_1fr] [&::-webkit-details-marker]:hidden">
              <time className="font-mono text-[12.5px] text-dim">{e.year}</time>
              <span>
                <strong className="font-medium transition-colors group-hover:text-accent group-open:text-accent">
                  {e.role}
                  {e.company ? ` · ${e.company}` : ''}
                </strong>
                <span className="ml-2 font-mono text-xs text-faint transition-transform group-open:rotate-90 inline-block" aria-hidden="true">›</span>
                <span className="mt-1 block max-w-[70ch] text-sm text-dim group-open:hidden">
                  {firstSentence(e.description)}
                </span>
              </span>
            </summary>
            <div className="pb-6 sm:grid sm:grid-cols-[170px_1fr] sm:gap-x-5">
              <span />
              <div>
                <p className="max-w-[62ch] whitespace-pre-line text-[14.5px] leading-relaxed text-dim">
                  {e.description.replace(/\s*\n\s*/g, ' ')}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.technologies?.map((t) => (
                    <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-[11.5px] text-dim">
                      {t}
                    </li>
                  ))}
                </ul>
                {e.url && (
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-mono text-[13px] text-accent underline-offset-4 hover:underline"
                  >
                    Visit {e.company} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </details>
        </li>
      ))}
    </ol>
    <Pager p={paged} label="Log" />
  </section>
  );
};

export default Experience;
