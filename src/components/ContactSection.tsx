import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

type FormStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string };

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  
const handleSubmit = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  if (status.type === 'submitting') return;

  setStatus({ type: 'submitting' });

  const controller = new AbortController();

  // Allow sufficient time for SMTP delivery.
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    60000
  );

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim()
      }),

      signal: controller.signal
    });

    const payload = (
      await response.json().catch(() => ({}))
    ) as {
      status?: string;
      message?: string;
      error?: string;
    };

    // Handle backend HTTP errors.
    if (!response.ok) {
      setStatus({
        type: 'error',
        message:
          payload.error ||
          'Unable to send your message. Please try direct email.'
      });

      return;
    }

    // Do not treat preview or unexpected responses as success.
    if (payload.status !== 'sent') {
      setStatus({
        type: 'error',
        message:
          'Your message could not be delivered. Please contact me directly via email.'
      });

      return;
    }

    // Display success only when SMTP accepted the message.
    setStatus({
      type: 'success',
      message:
        'Message sent successfully. Thank you for reaching out!'
    });

    // Clear form only after successful submission.
    setName('');
    setEmail('');
    setMessage('');

  } catch (err) {
    const isTimeout =
      err instanceof Error &&
      err.name === 'AbortError';

    setStatus({
      type: 'error',

      message: isTimeout
        ? 'Delivery could not be confirmed. Please contact me directly via email.'
        : 'Network error while sending. Please try direct email.'
    });

  } finally {
    window.clearTimeout(timeoutId);
  }
};

  return (
    <section id="contact" className="py-20 border-t border-[#232329]/70">
      <div className="max-w-[1160px] mx-auto px-6">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-mono text-[#6B94FF] mb-2">Direct Outreach</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F6]">
              Get in Touch
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9A9AA6] max-w-xl">
              Open to Software Engineering, AI/ML Engineering, and full-stack builder opportunities, collaborations, or technical discussions.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Channels */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0C0C0F] border border-[#232329] p-7 sm:p-8">
              <h3 className="font-display text-lg font-bold text-[#F4F4F6] mb-6">
                Contact Channels
              </h3>

              <div className="divide-y divide-[#232329]">
                <div className="pb-5">
                  <p className="text-xs font-mono text-[#9A9AA6] mb-2">Email</p>
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.links.email}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F4F6] hover:text-[#6B94FF] transition-colors truncate"
                    >
                      <Mail className="w-4 h-4 text-[#6B94FF] shrink-0" />
                      <span className="truncate">{PROFILE.links.email}</span>
                    </a>

                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#232329] bg-[#141418] text-xs font-medium text-[#D4D4DC] hover:border-[#6B94FF]/60 transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#6B94FF]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>

                <div className="py-5">
                  <p className="text-xs font-mono text-[#9A9AA6] mb-2">LinkedIn</p>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-sm font-medium text-[#F4F4F6] hover:text-[#6B94FF] transition-colors min-h-[36px]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-[#6B94FF]" />
                      <span>Pavan Kumar Kollipara</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#9A9AA6]" />
                  </a>
                </div>

                <div className="pt-5">
                  <p className="text-xs font-mono text-[#9A9AA6] mb-2">GitHub</p>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-sm font-medium text-[#F4F4F6] hover:text-[#6B94FF] transition-colors min-h-[36px]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="w-4 h-4 text-[#6B94FF]" />
                      <span>github.com/Kpavan2023</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#9A9AA6]" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Validated Contact Form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0C0C0F] border border-[#232329] p-7 sm:p-8">
              <h3 className="font-display text-lg font-bold text-[#F4F4F6] mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono text-[#9A9AA6] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg bg-[#050505] border border-[#232329] text-sm text-[#F4F4F6] placeholder-[#6E6E7A] focus:border-[#6B94FF] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono text-[#9A9AA6] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={200}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#050505] border border-[#232329] text-sm text-[#F4F4F6] placeholder-[#6E6E7A] focus:border-[#6B94FF] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-[#9A9AA6] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    maxLength={3000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about a role, collaboration, or project..."
                    className="w-full px-4 py-3 rounded-lg bg-[#050505] border border-[#232329] text-sm text-[#F4F4F6] placeholder-[#6E6E7A] focus:border-[#6B94FF] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {status.type === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    className="p-4 rounded-lg border border-emerald-500/40 bg-emerald-950/30 text-sm text-emerald-200"
                  >
                    {status.message}
                  </motion.div>
                )}

                {status.type === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="p-4 rounded-lg border border-rose-500/40 bg-rose-950/30 text-sm text-rose-200"
                  >
                    {status.message}
                  </motion.div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <motion.button
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    disabled={status.type === 'submitting'}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2E5CE6] text-white text-sm font-semibold hover:bg-[#3D6BF2] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                  </motion.button>

                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="text-xs font-mono text-[#9A9AA6] hover:text-[#F4F4F6] transition-colors"
                  >
                    Prefer your mail client? Email directly
                  </a>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
