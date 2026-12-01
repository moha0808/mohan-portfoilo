import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUp, CheckCircle2, ChevronRight, Mail } from 'lucide-react';
import { FaBehance, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { contactSection, personalInfo, socialLinks } from '../data/portfolioData';

const socialIconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  behance: FaBehance,
};

/**
 * Section 05 & 06 - "LET'S WORK TOGETHER" + Dark Glass Contact Form + Minimal Footer
 * matching the ending sequence at 1:52–2:03 in the reference video.
 */
export default function ContactFooter({ onNavigate, onOpenResume }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    if (!contactSection.formEndpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Direct form submission is not connected to a backend service yet. Use the button below to send via your email client.',
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch(contactSection.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send');
      }

      setStatus({
        type: 'success',
        message: 'Message delivered successfully!',
      });
      setFormData({ fullName: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message: `Could not deliver automatically. Please email ${personalInfo.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoPrefilledHref = `${personalInfo.emailHref}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Mohanasundar,\n\nName: ${formData.fullName}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      data-slot={contactSection.assetId}
      className="relative z-20 pt-20 sm:pt-28 pb-8 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Oversized Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.96] tracking-tight">
            <span className="block">{contactSection.superHeadingLine1}</span>
            <span className="block">{contactSection.superHeadingLine2}</span>
          </h2>
        </motion.div>

        {/* Left Contact Card + Right Open 3D Keyboard Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <h3 className="font-heading text-2xl sm:text-3xl font-bold">
                {contactSection.cardTitle}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-400">
                {contactSection.subtitlePrefix}{' '}
                <a
                  href={personalInfo.emailHref}
                  className="font-semibold underline decoration-sky-400 underline-offset-4 hover:text-sky-300"
                >
                  {personalInfo.email}
                </a>{' '}
                {contactSection.subtitleSuffix}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {personalInfo.location} · {personalInfo.phone}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your Name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Subject (Optional)
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Design project, analytics role, or training session"
                  className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project,"
                  aria-invalid={Boolean(errors.message)}
                  className="w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-sm placeholder:text-slate-500 focus:border-sky-400 focus:outline-none resize-y"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <p className="mt-3 text-[11px] text-slate-400">
                {contactSection.privacyNote}
              </p>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border p-3.5 text-xs sm:text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-sky-400/30 bg-sky-400/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 text-sky-400 mt-0.5" />
                    )}
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {status.type === 'unconfigured' && (
                        <a
                          href={mailtoPrefilledHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-[#07090F] hover:bg-slate-200"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open in Email App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#07090F] transition-colors hover:bg-slate-200 disabled:opacity-60 cursor-pointer"
              >
                <span>{isSubmitting ? 'Sending...' : contactSection.submitLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

          {/* Right Spacer for 3D Keyboard Landing */}
          <div className="hidden lg:block lg:col-span-6 h-[360px]" aria-hidden="true" />
        </div>

        {/* Minimal Nocturnal Footer matching Reference Video */}
        <footer className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{contactSection.footerCopyright}</p>

          <div className="flex items-center gap-4">
            {socialLinks.map((item) => {
              const Icon = socialIconMap[item.id];
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] hover:border-white/35 hover:text-white transition-colors"
                >
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : item.short}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('#home')}
              className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
