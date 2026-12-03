import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FaBehance, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { contactData, personalInfo, socialLinks } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const socialIconMap = {
  LinkedIn: FaLinkedinIn,
  Behance: FaBehance,
  GitHub: FaGithub,
  Portfolio: Globe,
};

/**
 * Section 12 - Moxa-style Sharp-Bordered Contact Section
 * with validated contact form, honest unconfigured backend handling,
 * and live LinkedIn, Behance, Portfolio, and GitHub profile cards.
 */
export default function Contact({ onNavigate }) {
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
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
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
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    if (!contactData.formEndpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Direct form delivery is not connected to a backend service yet. Use the button below to open your email app with your message prefilled.',
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch(contactData.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to deliver message');
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been delivered.',
      });
      setFormData({ fullName: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Could not submit the form right now. Please send an email directly to mohanasundars909@gmail.com.',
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
      className="py-20 sm:py-28 bg-[#F5F3EE] border-t border-[#171717]/15"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={contactData.label}
          heading={contactData.heading}
          description={contactData.description}
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Contact Information & Social Profiles */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-start gap-4 border border-[#171717] bg-[#FFFFFF] p-4 sm:p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#171717] text-[#FF5A36]">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#686868]">
                    Location
                  </p>
                  <p className="font-heading text-base font-bold text-[#171717]">
                    {personalInfo.fullName} · {personalInfo.location}
                  </p>
                </div>
              </div>

              <a
                href={personalInfo.phoneHref}
                className="flex items-start gap-4 border border-[#171717] bg-[#FFFFFF] p-4 sm:p-5 transition-colors hover:bg-[#171717] hover:text-[#F5F3EE] group"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#171717] text-[#FF5A36] group-hover:bg-[#FF5A36] group-hover:text-white">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#686868] group-hover:text-[#F5F3EE]/60">
                    Phone
                  </p>
                  <p className="font-heading text-base font-bold">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>

              <a
                href={personalInfo.emailHref}
                className="flex items-start gap-4 border border-[#171717] bg-[#FFFFFF] p-4 sm:p-5 transition-colors hover:bg-[#171717] hover:text-[#F5F3EE] group"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#171717] text-[#FF5A36] group-hover:bg-[#FF5A36] group-hover:text-white">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#686868] group-hover:text-[#F5F3EE]/60">
                    Email
                  </p>
                  <p className="font-heading text-base font-bold break-all">
                    {personalInfo.email}
                  </p>
                </div>
              </a>
            </div>

            {/* Social Profiles Grid */}
            <div className="border border-[#171717] bg-[#FFFFFF] p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#686868] mb-3.5">
                Profiles &amp; Portfolio
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {socialLinks.map((item) => {
                  const Icon = socialIconMap[item.name] || Globe;
                  if (item.url && item.url.startsWith('#')) {
                    return (
                      <a
                        key={item.name}
                        href={item.url}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.(item.url);
                        }}
                        className="group flex items-center justify-between border border-[#171717] bg-[#F5F3EE] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F3EE]"
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="w-3.5 h-3.5 text-[#FF5A36]" />
                          {item.name}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                      </a>
                    );
                  }

                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border border-[#171717] bg-[#F5F3EE] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F3EE]"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 text-[#FF5A36]" />
                        {item.name}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#171717] bg-[#FFFFFF] p-6 sm:p-9 shadow-[6px_6px_0px_#171717]"
            >
              <div className="mb-7 flex items-center justify-between gap-4 border-b border-[#171717]/15 pb-4">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171717]">
                    Send a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-[#686868] mt-1">
                    UI/UX projects, analytics consulting, or training workshops.
                  </p>
                </div>
                <span className="hidden sm:inline-block text-[11px] font-mono text-[#686868]">
                  * Required
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full border bg-[#F5F3EE] px-4 py-3 text-sm text-[#171717] placeholder:text-[#686868]/60 focus:outline-none ${
                      errors.fullName
                        ? 'border-[#FF5A36]'
                        : 'border-[#171717] focus:bg-[#FFFFFF]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#FF5A36]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full border bg-[#F5F3EE] px-4 py-3 text-sm text-[#171717] placeholder:text-[#686868]/60 focus:outline-none ${
                      errors.email
                        ? 'border-[#FF5A36]'
                        : 'border-[#171717] focus:bg-[#FFFFFF]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#FF5A36]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, role opportunity, or training workshop"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full border bg-[#F5F3EE] px-4 py-3 text-sm text-[#171717] placeholder:text-[#686868]/60 focus:outline-none ${
                    errors.subject
                      ? 'border-[#FF5A36]'
                      : 'border-[#171717] focus:bg-[#FFFFFF]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[#FF5A36]">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your goals, timeline, or how we can collaborate..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full border bg-[#F5F3EE] px-4 py-3 text-sm text-[#171717] placeholder:text-[#686868]/60 focus:outline-none resize-y ${
                    errors.message
                      ? 'border-[#FF5A36]'
                      : 'border-[#171717] focus:bg-[#FFFFFF]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#FF5A36]">{errors.message}</p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-5 border p-4 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                      : status.type === 'unconfigured'
                      ? 'border-[#171717] bg-[#F5F3EE] text-[#171717]'
                      : 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#171717]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0 text-[#FF5A36] mt-0.5" />
                    )}
                    <div className="space-y-2.5">
                      <p>{status.message}</p>
                      {status.type === 'unconfigured' && (
                        <a
                          href={mailtoPrefilledHref}
                          className="inline-flex items-center gap-2 bg-[#FF5A36] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#171717]"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open in Email App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center gap-2.5 bg-[#171717] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors duration-200 hover:bg-[#FF5A36] disabled:opacity-60 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>

                <span className="text-xs text-[#686868]">
                  Direct:{' '}
                  <a
                    href={personalInfo.emailHref}
                    className="font-semibold text-[#171717] underline decoration-[#FF5A36] underline-offset-4"
                  >
                    {personalInfo.email}
                  </a>
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
