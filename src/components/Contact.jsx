import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EASE_EDITORIAL, SectionFrame, SlideIn, SpotlightCard } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

export default function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '', gmailUrl: '' });
  const [submitting, setSubmitting] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '', gmailUrl: '' });
    }
  };

  const buildMailLinks = (name, email, message) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    return {
      mailtoUrl: `mailto:${profile.email}?subject=${subject}&body=${body}`,
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        profile.email
      )}&su=${subject}&body=${body}`,
      plainText: `To: ${profile.email}\nSubject: Portfolio Inquiry from ${name}\nFrom: ${email}\n\n${message}`,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setStatus({
        type: 'error',
        message: 'Please complete your name, email address, and message before sending.',
        gmailUrl: '',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({
        type: 'error',
        message: 'Please provide a valid email address.',
        gmailUrl: '',
      });
      return;
    }

    if (profile.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({
          type: 'success',
          message: 'Your message has been delivered. Thank you for reaching out!',
          gmailUrl: '',
        });
        setFormState({ name: '', email: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          message: `Delivery failed. Please email directly at ${profile.email}.`,
          gmailUrl: '',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const { mailtoUrl, gmailUrl } = buildMailLinks(name, email, message);
    window.location.href = mailtoUrl;

    setStatus({
      type: 'success',
      message: `Draft prepared for ${profile.email}. If your default mail app didn't open, use Gmail Web or copy the draft below.`,
      gmailUrl,
    });
  };

  const handleCopyDraft = async () => {
    const { plainText } = buildMailLinks(
      formState.name.trim() || 'Visitor',
      formState.email.trim() || 'Not provided',
      formState.message.trim()
    );
    try {
      await navigator.clipboard.writeText(plainText);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <SectionFrame id="contact">
      <SectionHeader
        index="05"
        eyebrow="Contact"
        title="Let’s build something reliable together."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Direct Channels */}
        <SlideIn direction="left" className="lg:col-span-5 space-y-4">
          <SpotlightCard
            delay={0.02}
            direction="left"
            className="rounded-2xl border border-white/[0.08] bg-obsidian-900/50 p-6 sm:p-7 transition-colors hover:border-signal/30"
          >
              <div className="font-mono text-[11px] uppercase tracking-widestMono text-ivory-500 mb-3">
                Direct Email
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="editorial-link inline-block break-all font-display text-xl font-bold text-ivory-50 transition-colors hover:text-signal sm:text-2xl"
              >
                {profile.email}
              </a>

              <div className="mt-5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-950 px-3.5 py-2 font-mono text-xs text-ivory-200 transition-colors hover:border-signal hover:text-ivory-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-signal" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </motion.button>
              </div>
            </SpotlightCard>

            <motion.a
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="flex items-center justify-between gap-3.5 rounded-2xl border border-white/[0.08] bg-obsidian-900/40 p-5 transition-colors hover:border-signal/40"
            >
              <div className="flex items-center gap-3.5">
                <Phone className="h-4 w-4 text-cobalt-ice" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widestMono text-ivory-500">
                    Phone
                  </div>
                  <div className="text-sm font-medium text-ivory-100 mt-0.5">
                    {profile.phone}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-ivory-500" />
            </motion.a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.a
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-obsidian-900/40 p-4 text-ivory-100 transition-colors hover:border-cobalt-ice/50 hover:text-cobalt-ice"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium">LinkedIn</div>
                    <div className="truncate font-mono text-[10px] text-ivory-500">
                      /in/varshinidellirajan
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ivory-500 group-hover:text-cobalt-ice" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-obsidian-900/40 p-4 text-ivory-100 transition-colors hover:border-signal/50 hover:text-signal"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium">GitHub</div>
                    <div className="truncate font-mono text-[10px] text-ivory-500">
                      @{profile.githubUsername}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ivory-500 group-hover:text-signal" />
              </motion.a>
            </div>
          </SlideIn>

          {/* Right Message Composer */}
          <SpotlightCard
            delay={0.08}
            direction="right"
            hoverLift={false}
            className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-obsidian-900/45 p-6 sm:p-8"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widestMono text-ivory-300">
                  <Mail className="h-3.5 w-3.5 text-signal" />
                  <span>Send a Message</span>
                </div>
                <span className="font-mono text-[10px] text-ivory-500">
                  {profile.formEndpoint ? 'Direct API' : 'Smart Mail Composer'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ivory-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Recruiter or Engineer Name"
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-700 transition-colors focus:border-signal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ivory-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-700 transition-colors focus:border-signal focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-ivory-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Share role details, project scope, or interview availability..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-700 transition-colors focus:border-signal focus:outline-none"
                />
              </div>

              <AnimatePresence>
                {status.type !== 'idle' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    role="status"
                    className={`rounded-xl border p-4 text-xs sm:text-sm ${
                      status.type === 'error'
                        ? 'border-red-500/40 bg-red-500/10 text-red-200'
                        : 'border-signal/40 bg-signal/10 text-ivory-100'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {status.type === 'error' ? (
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-300" />
                      ) : (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                      )}
                      <span>{status.message}</span>
                    </div>

                    {status.gmailUrl && (
                      <div className="mt-3 flex flex-wrap gap-2 pl-6">
                        <a
                          href={status.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-signal/50 bg-obsidian-950 px-3 py-1.5 font-mono text-[11px] text-signal transition-colors hover:bg-signal/15"
                        >
                          <span>Compose in Gmail</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-950 px-3 py-1.5 font-mono text-[11px] text-ivory-200 transition-colors hover:border-white/30"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3 w-3 text-signal" />
                              <span>Draft Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-ivory-50 px-6 py-3.5 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-signal disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </motion.button>
            </form>
          </SpotlightCard>
        </div>
    </SectionFrame>
  );
}
