import { useState, useRef, FormEvent } from 'react';
import { Mail, Instagram, Linkedin, ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback if clipboard permission is blocked
      window.location.href = `mailto:${PERSONAL_INFO.contact.email}`;
    }
  };

  const handleLetsConnectClick = () => {
    nameInputRef.current?.focus();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormStatus('error');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim()}${organization.trim() ? ` (${organization.trim()})` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Frisda,\n\nName: ${senderName.trim()}\nOrganization: ${organization.trim() || '-'}\nReply Email: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );

    window.location.href = `mailto:${PERSONAL_INFO.contact.email}?subject=${subject}&body=${body}`;
    setFormStatus('sent');
  };

  return (
    <section
      id="contact"
      className="border-t border-[#14243A]/10 bg-[#EFEAE0] py-20 sm:py-28 text-[#292D32]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Panel: Editorial Invitation & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between bg-[#EADEC7] p-8 sm:p-10 text-[#14243A] lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#14243A]/70">
                04 — Get In Touch
              </p>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-tight text-[#14243A]">
                {PERSONAL_INFO.contact.headline}
              </h2>
              <p className="mt-4 max-w-md text-[15px] sm:text-base leading-relaxed text-[#14243A]/85">
                {PERSONAL_INFO.contact.subheadline}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleLetsConnectClick}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-[#14243A] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors duration-200 hover:bg-[#1e3452] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C5A46D]" />
                </button>
              </div>
            </div>

            {/* Direct Platform Links */}
            <div className="mt-10 divide-y divide-[#14243A]/15 border-t border-b border-[#14243A]/15">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${PERSONAL_INFO.contact.email}`}
                  className="group flex min-w-0 items-center gap-3.5 text-sm sm:text-base font-medium text-[#14243A] transition-colors hover:text-[#7c5f2f] focus-visible:outline-2 focus-visible:outline-[#14243A]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#14243A]/20 bg-[#F7F5F0]/70 transition-colors group-hover:bg-[#14243A] group-hover:text-[#C5A46D]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#14243A]/60">
                      Email
                    </span>
                    <span className="block truncate">{PERSONAL_INFO.contact.email}</span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#14243A]/20 px-3 py-1.5 text-xs font-semibold text-[#14243A] transition-colors hover:bg-[#14243A] hover:text-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-[#14243A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Instagram Row */}
              <a
                href={PERSONAL_INFO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-4 text-sm sm:text-base font-medium text-[#14243A] transition-colors hover:text-[#7c5f2f] focus-visible:outline-2 focus-visible:outline-[#14243A]"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#14243A]/20 bg-[#F7F5F0]/70 transition-colors group-hover:bg-[#14243A] group-hover:text-[#C5A46D]">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#14243A]/60">
                      Instagram
                    </span>
                    <span className="block truncate">{PERSONAL_INFO.contact.instagramHandle}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* LinkedIn Row */}
              <a
                href={PERSONAL_INFO.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-4 text-sm sm:text-base font-medium text-[#14243A] transition-colors hover:text-[#7c5f2f] focus-visible:outline-2 focus-visible:outline-[#14243A]"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#14243A]/20 bg-[#F7F5F0]/70 transition-colors group-hover:bg-[#14243A] group-hover:text-[#C5A46D]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#14243A]/60">
                      LinkedIn
                    </span>
                    <span className="block truncate">{PERSONAL_INFO.contact.linkedinLabel}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Panel: Deep Navy Direct Note Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#14243A] p-8 sm:p-10 text-[#F7F5F0] lg:col-span-6"
          >
            <div className="border-b border-[#F7F5F0]/12 pb-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A46D]">
                Direct Inquiry
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#F7F5F0]">
                Start a Conversation
              </h3>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-wide uppercase text-[#F7F5F0]/75"
                  >
                    Your Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formStatus === 'error') setFormStatus('idle');
                    }}
                    placeholder="Jane Doe"
                    className="mt-2 w-full rounded-sm border border-[#F7F5F0]/20 bg-[#101D30] px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-medium tracking-wide uppercase text-[#F7F5F0]/75"
                  >
                    Organization / Event
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Agency, Brand, or Committee"
                    className="mt-2 w-full rounded-sm border border-[#F7F5F0]/20 bg-[#101D30] px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium tracking-wide uppercase text-[#F7F5F0]/75"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    if (formStatus === 'error') setFormStatus('idle');
                  }}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-sm border border-[#F7F5F0]/20 bg-[#101D30] px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:border-[#C5A46D] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-wide uppercase text-[#F7F5F0]/75"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formStatus === 'error') setFormStatus('idle');
                  }}
                  placeholder="Share details about your event, role opportunity, or collaboration..."
                  className="mt-2 w-full resize-none rounded-sm border border-[#F7F5F0]/20 bg-[#101D30] px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:border-[#C5A46D] focus:outline-none"
                />
              </div>

              {formStatus === 'error' && (
                <p role="alert" className="text-xs font-medium text-[#E8B4A0]">
                  Please complete your name, email address, and message before sending.
                </p>
              )}

              {formStatus === 'sent' && (
                <p role="status" className="text-xs font-medium text-[#C5A46D]">
                  Your email client has been opened with your drafted message to {PERSONAL_INFO.contact.email}.
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#C5A46D] px-6 py-3 text-sm font-semibold text-[#14243A] transition-colors duration-200 hover:bg-[#d3b582] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] cursor-pointer"
                >
                  <span>Compose Email</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
