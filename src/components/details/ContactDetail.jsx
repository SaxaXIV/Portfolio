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
    <div className="space-y-8 text-[#030303]">
      {/* Headline & Intro */}
      <div className="border border-black/15 bg-[#F7F6F2] p-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
          Direct Channels
        </p>
        <h3 className="mt-1 font-serif text-3xl font-normal tracking-tight text-[#030303] sm:text-4xl">
          {contact.headline}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
          {contact.description}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct Contact Information */}
        <div className="space-y-4 lg:col-span-5">
          {/* Email with Click-to-Copy */}
          <div className="border border-black/15 bg-[#FFFFFF] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B4E00]">
              Email
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#030303] hover:text-[#8A6800] sm:text-sm"
              >
                <Mail className="h-4 w-4 text-[#8A6800]" />
                {contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-black/15 bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#030303] transition hover:border-[#030303]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#8A6800]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            {copied && (
              <p role="status" className="mt-2 font-mono text-[11px] text-[#8A6800]">
                Email address copied to clipboard.
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="border border-black/15 bg-[#FFFFFF] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B4E00]">
              Phone
            </p>
            <a
              href={contact.phoneHref}
              className="mt-1.5 inline-flex items-center gap-2 font-mono text-sm text-[#030303] hover:text-[#8A6800]"
            >
              <Phone className="h-4 w-4 text-[#8A6800]" />
              {contact.phoneDisplay}
            </a>
          </div>

          {/* Location */}
          <div className="border border-black/15 bg-[#FFFFFF] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B4E00]">
              Location
            </p>
            <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#030303]">
              <MapPin className="h-4 w-4 text-[#8A6800]" />
              {contact.location}
            </p>
          </div>

          {/* Social Links */}
          <div className="border border-black/15 bg-[#FFFFFF] p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B4E00]">
              Profiles
            </p>
            <div className="space-y-2">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-black/10 bg-[#F7F6F2] px-3 py-2 text-xs text-[#030303] transition hover:border-[#030303]"
                >
                  <span>
                    <strong className="font-sans font-semibold">{social.label}</strong>{' '}
                    <span className="font-mono text-[#666666]">{social.handle}</span>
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
          className="space-y-4 border border-black/15 bg-[#F7F6F2] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-3">
            <h4 className="font-serif text-xl text-[#030303]">Send a Message</h4>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
              {endpoint ? 'Direct API Connected' : 'Email-Client Fallback Mode'}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-fullName"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#333333]"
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
                className="w-full border border-black/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#030303] placeholder-[#9A9A9A] focus:border-[#030303] focus:outline-none"
              />
              {errors.fullName && (
                <p id="err-fullName" role="alert" className="mt-1 text-xs text-[#90211D]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#333333]"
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
                className="w-full border border-black/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#030303] placeholder-[#9A9A9A] focus:border-[#030303] focus:outline-none"
              />
              {errors.email && (
                <p id="err-email" role="alert" className="mt-1 text-xs text-[#90211D]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#333333]"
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
              className="w-full border border-black/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#030303] placeholder-[#9A9A9A] focus:border-[#030303] focus:outline-none"
            />
            {errors.subject && (
              <p id="err-subject" role="alert" className="mt-1 text-xs text-[#90211D]">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#333333]"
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
              className="w-full border border-black/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#030303] placeholder-[#9A9A9A] focus:border-[#030303] focus:outline-none"
            />
            {errors.message && (
              <p id="err-message" role="alert" className="mt-1 text-xs text-[#90211D]">
                {errors.message}
              </p>
            )}
          </div>

          {/* Feedback banner */}
          {status !== 'idle' && status !== 'submitting' && statusMessage && (
            <div
              role="status"
              className={`space-y-2 border p-3 text-xs ${
                status === 'success'
                  ? 'border-[#2B5164] bg-[#EFEEEB] text-[#030303]'
                  : status === 'fallback'
                  ? 'border-[#C99A00] bg-[#FFFDF5] text-[#6B4E00]'
                  : 'border-[#90211D] bg-[#F2EBDE] text-[#90211D]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
              {status === 'fallback' && (
                <div className="flex flex-wrap gap-2 pl-6 pt-1">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 border border-[#030303] bg-[#030303] px-3 py-1 font-mono text-[11px] font-semibold text-[#FFFFFF] hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#030303]"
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
              className="inline-flex items-center gap-2 border border-[#030303] bg-[#030303] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#030303] disabled:opacity-60"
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

            <p className="font-mono text-[11px] text-[#666666]">
              {!endpoint && 'No form backend configured — uses mailto: fallback.'}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
