import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0A0A0A] pt-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Row: Brand, Tagline, 3 Navigation Columns & Back to Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 border border-[#D49B4B]/60 bg-[#111111] flex items-center justify-center font-mono text-xs font-semibold text-[#D49B4B]">
                {portfolioData.profile.monogram}
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F4F0]">
                {portfolioData.profile.name}
              </span>
            </div>

            <p className="text-sm leading-[1.7] text-[#A3A3A3] max-w-sm">
              {portfolioData.profile.tagline}
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 border border-white/15 bg-[#111111] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4F0] transition-all duration-150 ease-out hover:border-[#D49B4B] hover:text-[#D49B4B] active:scale-[0.97] cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* SECTIONS */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D49B4B]">
              SECTIONS
            </h4>
            <ul className="space-y-2.5">
              {portfolioData.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-[0.1em] text-[#A3A3A3] hover:text-[#F4F4F0] transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* EXPERTISE */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D49B4B]">
              EXPERTISE
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-[#A3A3A3]">
              <li>Regulatory Compliance</li>
              <li>Legal Drafting &amp; Review</li>
              <li>SOP Evaluation</li>
              <li>HR Operations</li>
              <li>Litigation Support</li>
            </ul>
          </div>

          {/* CONNECT */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D49B4B]">
              CONNECT
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#A3A3A3] hover:text-[#F4F4F0] transition-colors duration-150"
                >
                  <span>Email</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#A3A3A3] hover:text-[#F4F4F0] transition-colors duration-150"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#A3A3A3] hover:text-[#F4F4F0] transition-colors duration-150"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.profile.cvDownloadPath}
                  download={portfolioData.profile.cvFilename}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#D49B4B] hover:underline"
                >
                  <span>Download CV</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Monumental Typography Row */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-8 md:py-12 select-none">
        <p className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(1.35rem,6.3vw,5.4rem)] whitespace-nowrap text-center">
          <span className="text-[#3A3A3A]">&copy; 2026 </span>
          <span className="text-[#F4F4F0]">ILHAM PURWANTO</span>
        </p>
      </div>

      {/* Bottom Solid Gold Accent Bar */}
      <div className="bg-[#D49B4B] text-[#0A0A0A]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span>&copy; 2026 ILHAM PURWANTO, S.H. ALL RIGHTS RESERVED.</span>
          <span>CORPORATE LEGAL • COMPLIANCE • HR OPERATIONS</span>
        </div>
      </div>
    </footer>
  )
}
