const STACK = [
  { group: 'client', items: ['React', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Vue.js', 'HTML5', 'CSS3', 'Framer Motion'] },
  { group: 'server', items: ['Node.js', 'Express', 'REST + Axios', 'Java'] },
  { group: 'database', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase', 'Drizzle ORM'] },
  { group: 'tools', items: ['Git', 'Vercel', 'Postman', 'Insomnia', 'Figma', 'Claude Code'] },
  { group: 'cms', items: ['WordPress', 'Elementor', 'Wix Studio', 'Wix Velo'] },
];

const MVC = [
  { tag: 'View', dir: 'client/', note: 'React, Tailwind, Axios calls' },
  { tag: 'Controller', dir: 'server/', note: 'Express routes and logic' },
  { tag: 'Model', dir: 'database', note: 'MySQL, PostgreSQL, Drizzle' },
];

const Skills = () => (
  <section id="stack" className="border-t border-line px-5 py-12 sm:px-8">
    <h2 className="mb-6 font-mono text-xs tracking-widest text-dim">
      <span className="text-accent">//</span> stack — what I build with
    </h2>

    <div className="mb-10 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]" aria-label="Client, server and database architecture">
      {MVC.flatMap((m, i) => [
        <div key={m.tag} className="rounded-lg border border-line bg-panel p-4">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-widest text-accent">{m.tag}</p>
          <p className="mt-1.5 font-medium">{m.dir}</p>
          <p className="mt-1 font-mono text-[12px] leading-relaxed text-dim">{m.note}</p>
        </div>,
        i < MVC.length - 1 && (
          <span key={`a${i}`} className="grid place-items-center font-mono text-dim" aria-hidden="true">
            <span className="rotate-90 sm:rotate-0">→</span>
          </span>
        ),
      ])}
    </div>

    <dl className="divide-y divide-line">
      {STACK.map((g) => (
        <div key={g.group} className="grid gap-2 py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
          <dt className="font-mono text-[13px] text-fg">{g.group}/</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li
                  key={i}
                  className="rounded border border-line px-2.5 py-1 font-mono text-[12px] text-dim transition-colors hover:border-faint hover:text-fg"
                >
                  {i}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
