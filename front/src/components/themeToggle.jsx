import { useState } from 'react';
import { RiMoonLine, RiSunLine } from 'react-icons/ri';

const ThemeToggle = () => {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');

  const toggle = () => {
    const next = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage blocked: the choice lasts until the page reloads.
    }
    setLight(!light);
  };

  const label = light ? 'Switch to dark mode' : 'Switch to light mode';
  const Icon = light ? RiMoonLine : RiSunLine;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="ml-auto grid min-h-12 w-14 shrink-0 cursor-pointer place-items-center text-dim transition-colors hover:text-accent focus-visible:-outline-offset-2 lg:ml-0 lg:mr-4"
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
