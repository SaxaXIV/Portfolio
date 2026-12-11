import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactDetail() {
  const { contact } = PROFILE;
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '';

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | fallback | error
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[SAXA XIV Inquiry] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `From: ${form.fullName.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      setStatusMessage('Please correct the highlighted fields before sending.');
      return;
    }

    // If no backend endpoint is configured, never fake a server submission.
    if (!endpoint) {
      setStatus('fallback');
      setStatusMessage(
        'No backend form endpoint is configured in this build. Use the email-client link below (pre-filled with your message) or copy the draft directly.'
      );
      return;
    }

    try {
      setStatus('submitting');
      setStatusMessage('');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with HTTP ${response.status}`);
      }

      setStatus('success');
      setStatusMessage('Thank you! Your message was sent successfully.');
      setForm({ fullName: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        `Could not reach the configured contact endpoint (${err.message}). Please use the email-client link or copy ${contact.email} directly.`
      );
    }
  };

  return (
    <div className="space-y-8">
      {/* Headline & Intro */}
      <div className="rounded-xl border border-[#303030] bg-[#111111] p-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          Direct Channels
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
          {contact.headline}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
          {contact.description}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct Contact Information */}
        <div className="space-y-4 lg:col-span-5">
          {/* Email with Click-to-Copy */}
          <div className="rounded-lg border border-[#303030] bg-[#111111] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B89A55]">
              Email
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#F5F5F5] hover:text-[#F5C400] sm:text-sm"
              >
                <Mail className="h-4 w-4 text-[#F5C400]" />
                {contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded border border-[#303030] bg-[#191919] px-2.5 py-1 font-mono text-[11px] text-[#FFE082] transition hover:border-[#F5C400]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#F5C400]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            {copied && (
              <p role="status" className="mt-2 font-mono text-[11px] text-[#F5C400]">
                Email address copied to clipboard.
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="rounded-lg border border-[#303030] bg-[#111111] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B89A55]">
              Phone
            </p>
            <a
              href={contact.phoneHref}
              className="mt-1.5 inline-flex items-center gap-2 font-mono text-sm text-[#F5F5F5] hover:text-[#F5C400]"
            >
              <Phone className="h-4 w-4 text-[#F5C400]" />
              {contact.phoneDisplay}
            </a>
          </div>

          {/* Location */}
          <div className="rounded-lg border border-[#303030] bg-[#111111] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B89A55]">
              Location
            </p>
            <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#F5F5F5]">
              <MapPin className="h-4 w-4 text-[#F5C400]" />
              {contact.location}
            </p>
          </div>

          {/* Social Links */}
          <div className="rounded-lg border border-[#303030] bg-[#111111] p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B89A55]">
              Profiles
            </p>
            <div className="space-y-2">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-[#262626] bg-[#161616] px-3 py-2 text-xs text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
                >
                  <span>
                    <strong className="font-display">{social.label}</strong>{' '}
                    <span className="font-mono text-[#A0A0A0]">{social.handle}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-xl border border-[#303030] bg-[#111111] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303030] pb-3">
            <h4 className="font-display text-lg font-bold text-[#F5F5F5]">Send a Message</h4>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
              {endpoint ? 'Direct API Connected' : 'Email-Client Fallback Mode'}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-fullName"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#D4D4D4]"
              >
                Full Name
              </label>
              <input
                id="contact-fullName"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                placeholder="Jane Recruiter"
                className="w-full rounded border border-[#303030] bg-[#080808] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#606060] focus:border-[#F5C400] focus:outline-none"
              />
              {errors.fullName && (
                <p id="err-fullName" role="alert" className="mt-1 text-xs text-[#FFE082]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#D4D4D4]"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-email' : undefined}
                placeholder="jane@company.com"
                className="w-full rounded border border-[#303030] bg-[#080808] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#606060] focus:border-[#F5C400] focus:outline-none"
              />
              {errors.email && (
                <p id="err-email" role="alert" className="mt-1 text-xs text-[#FFE082]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#D4D4D4]"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'err-subject' : undefined}
              placeholder="Web Development / QA Opportunity"
              className="w-full rounded border border-[#303030] bg-[#080808] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#606060] focus:border-[#F5C400] focus:outline-none"
            />
            {errors.subject && (
              <p id="err-subject" role="alert" className="mt-1 text-xs text-[#FFE082]">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#D4D4D4]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'err-message' : undefined}
              placeholder="Tell me about your team, timeline, or project..."
              className="w-full rounded border border-[#303030] bg-[#080808] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#606060] focus:border-[#F5C400] focus:outline-none"
            />
            {errors.message && (
              <p id="err-message" role="alert" className="mt-1 text-xs text-[#FFE082]">
                {errors.message}
              </p>
            )}
          </div>

          {/* Feedback banner */}
          {status !== 'idle' && status !== 'submitting' && statusMessage && (
            <div
              role="status"
              className={`space-y-2 rounded border p-3 text-xs ${
                status === 'success'
                  ? 'border-[#F5C400] bg-[#F5C400]/10 text-[#FFE082]'
                  : status === 'fallback'
                  ? 'border-[#B89A55] bg-[#1B160B] text-[#FFE082]'
                  : 'border-[#B89A55] bg-[#1F1212] text-[#F5F5F5]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C400]" />
                <span>{statusMessage}</span>
              </div>
              {status === 'fallback' && (
                <div className="flex flex-wrap gap-2 pl-6 pt-1">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 rounded border border-[#F5C400] bg-[#F5C400] px-3 py-1 font-mono text-[11px] font-semibold text-[#080808]"
                  >
                    <Mail className="h-3 w-3" />
                    Open Email Client
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={status === 'submitting' || status === 'loading'}
              className="inline-flex items-center gap-2 rounded border border-[#F5C400] bg-[#F5C400] px-5 py-2.5 font-display text-sm font-semibold text-[#080808] transition hover:bg-[#FFE082] disabled:opacity-60"
            >
              {status === 'submitting' || status === 'loading' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span>
                {status === 'submitting'
                  ? 'Sending...'
                  : endpoint
                  ? 'Send Message'
                  : 'Compose in Email Client'}
              </span>
            </button>

            <p className="font-mono text-[11px] text-[#A0A0A0]">
              {!endpoint && 'No form backend configured — uses mailto: fallback.'}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
