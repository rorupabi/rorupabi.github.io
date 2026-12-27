import { useEffect, useRef, useState } from 'react';
import { RiCloseLine, RiGithubFill, RiLinkedinBoxFill, RiMenuLine } from 'react-icons/ri';
import ThemeToggle from './themeToggle';

const TABS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Skills' },
  { id: 'log', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/rorupabi', Icon: RiGithubFill },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rouen-padilla/', Icon: RiLinkedinBoxFill },
];

// Matches Tailwind's `lg`: tabs from here up, hamburger menu below.
const DESKTOP_QUERY = '(min-width: 64rem)';

const Navbar = () => {
  const [active, setActive] = useState('about');
  const [open, setOpen] = useState(false);
  const [line, setLine] = useState(null); // active tab's position: { left, width }
  const tabsRef = useRef(null);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const els = TABS.map((t) => document.getElementById(t.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keep the underline on the active tab, also when fonts load or the tabs first appear.
  useEffect(() => {
    const tabs = [...tabsRef.current.querySelectorAll('a')];
    const measure = () => {
      const tab = tabs.find((el) => el.hash === `#${active}`);
      setLine(tab?.offsetWidth ? { left: tab.offsetLeft, width: tab.offsetWidth } : null);
    };
    const ro = new ResizeObserver(measure);
    tabs.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [active]);

  // While open: close on Escape, on a press outside, or when the desktop tabs appear.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPress = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onDesktop = (e) => e.matches && setOpen(false);

    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPress);
    desktop.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPress);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-stretch">
        <a
          href="#about"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2 px-5 font-mono text-sm text-fg sm:px-8"
          aria-label="Back to top"
        >
          <span className="text-accent">~/</span>rorupabi
        </a>

        {/* Desktop: editor tabs */}
        <nav ref={tabsRef} aria-label="Sections" className="relative hidden min-w-0 flex-1 text-sm lg:flex">
          {TABS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              aria-current={active === t.id ? 'true' : undefined}
              className={`whitespace-nowrap px-4 py-3.5 transition-colors duration-300 ${
                active === t.id ? 'text-fg' : 'text-dim hover:text-fg'
              }`}
            >
              {t.label}
            </a>
          ))}
          {line && (
            <span
              aria-hidden="true"
              style={{ width: line.width, translate: `${line.left}px` }}
              className="absolute bottom-0 left-0 h-0.5 bg-accent transition-[translate,width] duration-300 ease-out"
            />
          )}
        </nav>
        <div className="hidden shrink-0 items-center gap-1 px-3 text-dim lg:flex">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-1.5 transition-colors hover:text-accent"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <ThemeToggle />

        {/* Phone and tablet: hamburger button */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-14 w-14 shrink-0 cursor-pointer place-items-center text-fg transition-colors hover:text-accent focus-visible:-outline-offset-2 lg:hidden"
        >
          {open ? <RiCloseLine size={24} aria-hidden="true" /> : <RiMenuLine size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Phone and tablet: dropdown menu */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-y border-line bg-ink shadow-2xl shadow-black/25 transition-[opacity,translate,visibility] duration-200 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Mobile sections" className="text-base">
          {TABS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              onClick={() => setOpen(false)}
              aria-current={active === t.id ? 'true' : undefined}
              className={`flex min-h-13 items-center border-b border-line px-5 transition-colors focus-visible:-outline-offset-2 sm:px-8 ${
                active === t.id
                  ? 'bg-panel text-fg shadow-[inset_2px_0_0_var(--color-accent)]'
                  : 'text-dim hover:text-fg'
              }`}
            >
              {t.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-6 px-5 py-2 text-sm text-dim sm:px-8">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center gap-2 transition-colors hover:text-accent"
            >
              <Icon size={20} aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
