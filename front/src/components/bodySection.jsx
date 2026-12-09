import profile from '../assets/profilepic.jpg';

const RESUME_URL = '/Rouen-Padilla-CV.pdf';

const str = (v) => <span className="text-accent">"{v}"</span>;
const list = (items) => (
  <>
    [
    {items.map((v, i) => (
      <span key={v}>
        {str(v)}
        {i < items.length - 1 ? ', ' : ''}
      </span>
    ))}
    ]
  </>
);

const LINES = [
  <><span className="text-dim">const</span> <span className="text-white">developer</span> = {'{'}</>,
  <>  name: {str('Rouen Padilla')},</>,
  <>  role: {str('Full-Stack Developer')},</>,
  <>  client: {list(['React', 'Next.js', 'Tailwind'])},</>,
  <>  server: {list(['Node.js', 'Express', 'REST APIs'])},</>,
  <>  database: {list(['MySQL', 'PostgreSQL', 'MongoDB'])},</>,
  <>  location: {str('Taguig, PH')},</>,
  <>{'};'}</>,
];

const BodySection = () => (
  <section id="about" className="grid gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_260px] md:py-16">
    <div className="min-w-0">
      <p className="mb-6 font-mono text-xs uppercase tracking-widest text-faint">about.jsx</p>
      <div
        className="grid grid-cols-[auto_1fr] gap-x-3 overflow-x-auto font-mono text-[11px] leading-7 min-[400px]:text-[12.5px] sm:gap-x-5 sm:text-[14px] sm:leading-8 md:text-[12px] lg:text-[15px]"
        aria-label="Introduction written as code"
      >
        <div className="select-none text-right text-faint" aria-hidden="true">
          {LINES.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <div className="whitespace-pre text-[#c9c9cf]">
          {LINES.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </div>

      <p className="mt-8 max-w-[60ch] text-[15px] leading-relaxed text-dim">
        Computer Science graduate who builds full-stack web apps: React and Tailwind on the client, Node and
        Express on the server, SQL databases underneath. I structure projects as client and server with MVC, from
        a timetabling scheduler to a rental platform with payments and file uploads.
      </p>

      <p className="mt-5 font-mono text-[12.5px] leading-relaxed text-faint">
        <span className="text-dim">education</span> · BS Computer Science, Centro Escolar University – Makati, 2021–2025
        <br />
        <span className="text-dim">honors</span> · Dean's Lister, 2022–2025
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#work"
          className="inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-[#141008] transition-transform hover:-translate-y-0.5"
        >
          View work <span aria-hidden="true">→</span>
        </a>
        <a
          href={RESUME_URL}
          download="Rouen-Padilla-CV.pdf"
          className="inline-flex items-center rounded-lg border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-faint"
        >
          Download CV
        </a>
        <a
          href="https://github.com/rorupabi"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-faint"
        >
          GitHub
        </a>
      </div>
    </div>

    <figure className="order-first mx-auto w-40 md:order-none md:w-full">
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
