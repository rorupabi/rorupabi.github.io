import { PROJECTS } from '../constants/works';
import { Pager, usePaged } from './pager';
import Reveal from './reveal';

// Only real projects (job entries live in the experience section).
const items = PROJECTS.filter((p) => p.title);

const firstSentence = (t) => t.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? t;

const ProjectCard = ({ p, delay }) => {
  const summary = firstSentence(p.description);
  const rest = p.description.slice(summary.length).trim();

  const image = (
    <img
      src={p.image}
      alt={`${p.title} screenshot`}
      loading="lazy"
      className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover/shot:scale-[1.03]"
    />
  );

  return (
    <Reveal as="li" delay={delay} className="flex flex-col overflow-hidden rounded-lg border border-line bg-panel">
      {p.url ? (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${p.title}`}
          className="group/shot block overflow-hidden border-b border-line focus-visible:-outline-offset-2"
        >
          {image}
        </a>
      ) : (
        <div className="border-b border-line">{image}</div>
      )}
      <div className="flex flex-1 flex-col items-start p-5">
        <h3 className="text-lg font-medium leading-snug">{p.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-dim">{summary}</p>

        <details className="group mb-2 mt-2 w-full">
          <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-sm text-dim transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
            Details
            <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span>
          </summary>
          {rest && <p className="mt-1 text-sm leading-relaxed text-dim">{rest}</p>}
          <ul aria-label="Built with" className="mb-2 mt-3 flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-[11.5px] text-dim">
                {t}
              </li>
            ))}
          </ul>
        </details>

        {p.url && (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit site: ${p.title}`}
            className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-medium btn-motion hover:border-accent hover:text-accent"
          >
            Visit site <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </Reveal>
  );
};

const Projects = () => {
  const paged = usePaged(items);

  return (
    <section id="work" className="border-t border-line px-5 py-12 sm:px-8">
      <Reveal as="h2" className="mb-6 text-2xl font-semibold tracking-tight">Work</Reveal>
      <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
        {paged.slice.map((p, i) => (
          <ProjectCard key={p.title} p={p} delay={(i % 2) * 100} />
        ))}
      </ul>
      <Pager p={paged} label="Work" />
    </section>
  );
};

export default Projects;
