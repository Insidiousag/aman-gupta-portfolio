'use client';

import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { SocialIcon } from '@/components/ui/social-icon';
import { PROFILE, SOCIAL_LINKS } from '@/data/profile';
import { SectionHeader } from '@/components/ui/section-header';
import { Button, buttonVariants } from '@/components/ui/button';
import { Reveal } from '@/components/animations/reveal';
import { cn } from '@/lib/utils';

type FormStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; message: string }
  | { type: 'fallback'; message: string; mailtoUrl: string }
  | { type: 'error'; message: string };

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const linkedinUrl = SOCIAL_LINKS.find((s) => s.id === 'linkedin')?.href ?? '#';
  const githubUrl = SOCIAL_LINKS.find((s) => s.id === 'github')?.href ?? '#';

  const buildMailtoUrl = (data: FormValues) => {
    const subject = encodeURIComponent(data.subject.trim() || `Portfolio Inquiry from ${data.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Aman,\n\n${data.message.trim()}\n\n—\n${data.name.trim()}\n${data.email.trim()}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const validate = (data: FormValues) => {
    const errors: Partial<Record<keyof FormValues, string>> = {};
    if (data.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      errors.subject = 'Please add a brief subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      errors.message = 'Please share a bit more detail (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validate(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus({ type: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        delivered?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && payload.delivered) {
        setStatus({
          type: 'success',
          message: payload.message ?? 'Your message has been delivered to Aman.',
        });
        setValues(INITIAL_VALUES);
        return;
      }

      if (payload.configured === false) {
        setStatus({
          type: 'fallback',
          message:
            'Automated server email relay is not configured on this deployment. Use the button below to send your pre-filled message directly via your email client.',
          mailtoUrl: buildMailtoUrl(values),
        });
        return;
      }

      setStatus({
        type: 'error',
        message: payload.error ?? 'Unable to send your message right now. Please email Aman directly.',
      });
    } catch {
      setStatus({
        type: 'fallback',
        message:
          'Network error while contacting the relay endpoint. You can send your pre-filled message directly via your email client below.',
        mailtoUrl: buildMailtoUrl(values),
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback handled by mailto link
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title={PROFILE.contactHeadline}
          description={PROFILE.contactSubcopy}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                Direct Channels
              </p>

              <div className="mt-5 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/85 bg-slate-950/65 p-4">
                  <a
                    href={PROFILE.emailHref}
                    className="group flex min-w-0 flex-1 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-white group-hover:text-cyan-300">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-white cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.phoneHref}
                  className="group flex items-center gap-3.5 rounded-2xl border border-slate-800/85 bg-slate-950/65 p-4 transition-colors hover:border-cyan-400/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-400/10 text-blue-300">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-cyan-300">
                      {PROFILE.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'secondary', size: 'md' })}
                >
                  <SocialIcon platform="linkedin" className="h-4 w-4 text-cyan-300" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'secondary', size: 'md' })}
                >
                  <SocialIcon platform="github" className="h-4 w-4 text-cyan-300" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Validated Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className={cn(
                      'mt-2 w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/70',
                      fieldErrors.name ? 'border-rose-500/70' : 'border-slate-800',
                    )}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className={cn(
                      'mt-2 w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/70',
                      fieldErrors.email ? 'border-rose-500/70' : 'border-slate-800',
                    )}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Software Engineering Role / GenAI Collaboration"
                  className={cn(
                    'mt-2 w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/70',
                    fieldErrors.subject ? 'border-rose-500/70' : 'border-slate-800',
                  )}
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell me about the role, project, or idea..."
                  className={cn(
                    'mt-2 w-full resize-y rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/70',
                    fieldErrors.message ? 'border-rose-500/70' : 'border-slate-800',
                  )}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {/* Status Feedback (Never fake success) */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'fallback' && (
                <div
                  role="status"
                  className="mt-5 space-y-3 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-4 text-sm text-cyan-100"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan-300" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={status.mailtoUrl}
                    className={buttonVariants({ variant: 'primary', size: 'sm' })}
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via Email Client (mailto)</span>
                  </a>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status.type === 'submitting'}
                >
                  {status.type === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </Button>

                <a
                  href={PROFILE.emailHref}
                  className="text-xs text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline"
                >
                  Or email directly via mailto
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
