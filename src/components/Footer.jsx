import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { FaBehance, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { MoxaStarburst } from '../assets/icons/BrandMark';
import { navLinks, personalInfo, socialLinks } from '../data/portfolioData';

const footerSocialIcons = {
  LinkedIn: FaLinkedinIn,
  Behance: FaBehance,
  GitHub: FaGithub,
};

/**
 * Section 13 - Moxa-inspired Pre-Footer Strip + Dark Editorial Footer
 * with orange starburst mark, navigation links, and circular bordered social icons.
 */
export default function Footer({ onNavigate }) {
  const footerSocials = socialLinks.filter((s) => s.showInFooter);

  const handleBackToTop = () => {
    if (onNavigate) {
      onNavigate('#home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#171717] text-[#F5F3EE]">
      {/* Moxa Light Pre-Footer Strip */}
      <div className="bg-[#EAE8E1] text-[#171717] border-t border-[#171717]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-heading text-lg sm:text-xl font-bold">
            Ready to build intuitive products or unlock insights from data?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.emailHref}
              className="border border-[#171717] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#171717]"
            >
              {personalInfo.email}
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#contact');
              }}
              className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F3EE] transition-colors hover:bg-[#FF5A36]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 pt-14 pb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#F5F3EE]/15">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleBackToTop();
              }}
              className="inline-flex items-center gap-2.5 font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#F5F3EE]"
            >
              <MoxaStarburst className="w-5 h-5 text-[#FF5A36]" />
              <span>MOHANASUNDAR</span>
              <span className="text-[#FF5A36]">®</span>
            </a>
            <p className="mt-2.5 max-w-md text-xs sm:text-sm text-[#F5F3EE]/65">
              Designing meaningful experiences and transforming ideas into impact.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.(item.href);
                  }}
                  className="text-[#F5F3EE]/75 hover:text-[#FF5A36] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-xs text-[#F5F3EE]/55 text-center sm:text-left">
            <p>© 2026 Mohanasundar S. All Rights Reserved.</p>
          </div>

          <div className="flex items-center gap-3">
            {footerSocials.map((item) => {
              const Icon = footerSocialIcons[item.name];
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/30 text-[#F5F3EE] transition-colors hover:border-[#FF5A36] hover:bg-[#FF5A36] hover:text-white"
                >
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : item.name}
                </a>
              );
            })}

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 border border-[#F5F3EE]/25 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#F5F3EE] transition-colors hover:border-[#FF5A36] hover:bg-[#FF5A36] cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
