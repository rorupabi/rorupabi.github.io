const NotFound = () => {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 py-16">
      <div className="w-full max-w-xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-faint">error 404</p>
        <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">
          Page not found<span className="text-accent">.</span>
        </h1>

        <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-panel p-4 font-mono text-[13px] leading-7 text-dim">
          <div>
            <span className="text-faint">$</span> GET <span className="break-all text-accent">{path}</span>
          </div>
          <div>
            <span className="text-red-400">Error:</span> route does not exist
          </div>
          <div className="text-faint">status: 404</div>
        </div>

        <p className="mt-6 text-[15px] leading-relaxed text-dim">
          The page you tried to open is not here. It may have been moved, or the address was typed wrong.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-[#141008] transition-transform hover:-translate-y-0.5"
          >
            <span aria-hidden="true">←</span> Back to home
          </a>
          <a
            href="/#work"
            className="inline-flex items-center rounded-lg border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-faint"
          >
            View work
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
