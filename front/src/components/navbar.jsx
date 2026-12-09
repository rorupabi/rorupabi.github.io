import { useEffect, useState } from 'react';
import { RiGithubFill, RiLinkedinBoxFill } from 'react-icons/ri';

const TABS = [
  { id: 'about', label: 'about.jsx' },
  { id: 'work', label: 'work.jsx' },
  { id: 'stack', label: 'stack.jsx' },
  { id: 'log', label: 'log.md' },
  { id: 'contact', label: 'contact.js' },
];

const Navbar = () => {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const els = TABS.map((t) => document.getElementById(t.id)).filter(Boolean);    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // On small screens the tab bar scrolls sideways: keep the active tab in view.
  useEffect(() => {
    const nav = document.querySelector('nav[aria-label="Sections"]');
    const tab = nav?.querySelector('[aria-current="true"]');
    if (!nav || !tab) return;
    nav.scrollTo({ left: tab.offsetLeft - nav.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-stretch border-x border-line">
        <a
          href="#about"
          className="hidden shrink-0 items-center gap-2 border-r border-line px-5 font-mono text-sm text-fg sm:flex"
          aria-label="Back to top"
        >
          <span className="text-accent">~/</span>rorupabi
        </a>
        <nav aria-label="Sections" className="flex min-w-0 flex-1 overflow-x-auto font-mono text-[13px]">
          {TABS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              aria-current={active === t.id ? 'true' : undefined}
              className={`whitespace-nowrap border-r border-line px-3 py-3.5 transition-colors min-[400px]:px-4 sm:px-5 ${
                active === t.id
                  ? 'bg-ink text-fg shadow-[inset_0_-2px_0_var(--color-accent)]'
                  : 'text-dim hover:text-fg'
              }`}
            >
              {t.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 px-3 text-dim">
          <a
            href="https://github.com/rorupabi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-1.5 transition-colors hover:text-accent"
          >
            <RiGithubFill size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/rouen-padilla/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-1.5 transition-colors hover:text-accent"
          >
            <RiLinkedinBoxFill size={20} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
