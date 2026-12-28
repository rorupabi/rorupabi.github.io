import profile from '../assets/profilepic.jpg';

const RESUME_URL = '/Rouen-Padilla-CV.pdf';

const SKILLS = [
  { title: 'What visitors see', text: 'Pages that look good and work on any device', tools: 'React, Next.js, Tailwind' },
  { title: 'What runs behind it', text: 'Logins, bookings, payments and forms', tools: 'Node.js, Express, REST APIs' },
  { title: 'Where information lives', text: 'Records stored safely and easy to find', tools: 'MySQL, PostgreSQL, MongoDB' },
];
const BodySection = () => (
  <section id="about" className="grid gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_260px] md:py-16">
    <div className="min-w-0">
      <div className="fade-in">
        <p className="font-mono text-sm text-accent">Full-Stack Developer</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Rouen Padilla</h1>
      </div>
      <p className="fade-in mt-5 max-w-[46ch] text-lg leading-relaxed text-fg [animation-delay:80ms] sm:text-xl">
        I build complete websites and web apps, from the pages people see to the systems that run behind them.
      </p>
      <p className="fade-in mt-4 max-w-[60ch] text-[15px] leading-relaxed text-dim [animation-delay:80ms]">
        My projects include a class scheduling system for a university and a vehicle rental site where customers
        can reserve, pay a reservation fee and send their requirements from their phone.
      </p>

      <ul className="fade-in mt-8 grid gap-3 [animation-delay:160ms] sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
        {SKILLS.map((s) => (
          <li key={s.title} className="rounded-lg border border-line bg-panel p-4">
            <h2 className="text-[15px] font-medium">{s.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-dim">{s.text}</p>
            <p className="mt-3 font-mono text-[11.5px] leading-relaxed text-dim">{s.tools}</p>
          </li>
        ))}
      </ul>

      <p className="fade-in mt-6 text-sm leading-relaxed text-dim [animation-delay:240ms]">
        BS Computer Science, Centro Escolar University Makati (2021 to 2025)
        <br />
        Dean's Lister, 2022 to 2025
      </p>
      <div className="fade-in mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
        <a
          href="#work"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-on-accent btn-motion"
        >
          View work <span aria-hidden="true">→</span>
        </a>
        <a
          href={RESUME_URL}
          download="Rouen-Padilla-CV.pdf"
          className="inline-flex min-h-11 items-center rounded-lg border border-line px-5 py-2.5 text-sm font-medium btn-motion hover:border-accent"
        >
          Download CV
        </a>
        <a
          href="https://github.com/rorupabi"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-lg border border-line px-5 py-2.5 text-sm font-medium btn-motion hover:border-accent"
        >
          GitHub
        </a>
      </div>
    </div>

    <figure className="fade-in order-first [animation-delay:160ms] mx-auto w-40 md:order-none md:w-full">
      <img
        src={profile}
        alt="Rouen Padilla"
        className="aspect-[4/5] w-full rounded-lg border border-line object-cover"
      />
      <figcaption className="mt-2 font-mono text-[11px] text-faint">Taguig, Metro Manila</figcaption>
    </figure>
  </section>
);

export default BodySection;
