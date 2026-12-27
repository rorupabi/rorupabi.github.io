import { useState } from 'react';
import { CONTACT } from '../constants/works';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';
const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };

const field =
  'w-full rounded-lg border border-line bg-panel px-3.5 py-2.5 text-base text-fg lg:text-sm placeholder:text-faint transition-colors focus:border-accent focus:outline-none';

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/send-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setForm(EMPTY);
      setStatus('sent');
    } catch (err) {
      setError(
        err instanceof TypeError
          ? `Could not reach the server. You can email me at ${CONTACT.email}.`
          : err.message
      );
      setStatus('error');
    }
  };

  return (
    <footer id="contact" className="border-t border-line">
      <div className="grid gap-10 px-5 py-12 sm:px-8 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">Contact</h2>
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-block break-all border-b border-accent pb-1 text-xl font-medium tracking-tight transition-colors hover:text-accent sm:text-3xl md:text-2xl lg:text-3xl"
          >
            {CONTACT.email}
          </a>
          <dl className="mt-8 grid gap-4 font-mono text-[13px] max-lg:[&_a]:inline-flex max-lg:[&_a]:min-h-11 max-lg:[&_a]:min-w-11 max-lg:[&_a]:items-center">
            <div>
              <dt className="text-faint">location</dt>
              <dd className="text-dim">{CONTACT.address}</dd>
            </div>
            <div>
              <dt className="text-faint">resume</dt>
              <dd>
                <a className="text-dim hover:text-accent" href="/Rouen-Padilla-CV.pdf" download="Rouen-Padilla-CV.pdf">
                  Download CV
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-faint">elsewhere</dt>
              <dd className="flex gap-4 text-dim">
                <a className="hover:text-accent" href="https://github.com/rorupabi" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="hover:text-accent" href="https://www.linkedin.com/in/rouen-padilla/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={submit} className="grid gap-3" noValidate={false}>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className="mb-1 block font-mono text-xs text-faint">name</label>
              <input id="cf-name" name="name" required maxLength={100} value={form.name} onChange={update} className={field} placeholder="Your name" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="cf-email" className="mb-1 block font-mono text-xs text-faint">email</label>
              <input id="cf-email" name="email" type="email" required maxLength={150} value={form.email} onChange={update} className={field} placeholder="you@company.com" autoComplete="email" />
            </div>
          </div>
          <div>
            <label htmlFor="cf-subject" className="mb-1 block font-mono text-xs text-faint">subject</label>
            <input id="cf-subject" name="subject" required maxLength={150} value={form.subject} onChange={update} className={field} placeholder="What is this about?" />
          </div>
          <div>
            <label htmlFor="cf-message" className="mb-1 block font-mono text-xs text-faint">message</label>
            <textarea id="cf-message" name="message" required maxLength={3000} rows={5} value={form.message} onChange={update} className={`${field} resize-y`} placeholder="Tell me about the role or project" />
          </div>

          {/* Honeypot: hidden from people, filled in by bots. */}
          <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="min-h-11 rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-transform enabled:hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" aria-live="polite" className={`text-sm ${status === 'error' ? 'text-danger' : 'text-accent'}`}>
              {status === 'sent' && 'Message sent. I will reply to your email.'}
              {status === 'error' && error}
            </p>
          </div>
        </form>
      </div>

      <div className="flex flex-wrap justify-between footer-bar gap-2 px-5 py-2 font-mono text-[11.5px] font-medium sm:px-8">
        <span>main ✓ · React · Node · SQL</span>
        <span>© {new Date().getFullYear()} Rouen Padilla</span>
      </div>
    </footer>
  );
};

export default Contact;
