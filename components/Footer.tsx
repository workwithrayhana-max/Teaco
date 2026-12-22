import { Mail, MapPin } from "lucide-react";
import BrandLogo from "./BrandLogo";
import WhatsAppIcon from "./WhatsAppIcon";
import {
  NAV_LINKS,
  SITE_CONFIG,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/lib/config";

export default function Footer() {
  const whatsappHref = getWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <footer className="bg-[#481619] text-[#F8F0E5] border-t border-[#D9A34A]/20">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Fico Tea Home">
              <BrandLogo variant="light" size="md" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F0E5]/80">
              Traditional Samovar Black Tea Powder for businesses that value the
              tea experience.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A34A]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F0E5]/85 transition-colors hover:text-[#D9A34A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Markets */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A34A]">
              Markets
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F0E5]/85">
              {SITE_CONFIG.markets.map((market) => (
                <li key={market} className="flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#D9A34A]"
                    aria-hidden="true"
                  />
                  <span>{market}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A34A]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#F8F0E5]/90 transition-colors hover:text-[#D9A34A]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#D9A34A]" />
                  <span>WhatsApp Business Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2.5 text-[#F8F0E5]/90 transition-colors hover:text-[#D9A34A]"
                >
                  <Mail className="h-4 w-4 text-[#D9A34A]" aria-hidden="true" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="rounded-full border border-[#F8F0E5]/20 px-3.5 py-1.5 text-xs font-medium text-[#F8F0E5]/85 transition-colors hover:border-[#D9A34A] hover:text-[#D9A34A]"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F8F0E5]/12 pt-8 text-xs text-[#F8F0E5]/70 sm:flex-row">
          <p>&copy; 2026 Fico Tea. All Rights Reserved.</p>
          <p>Traditional Samovar Black Tea Powder</p>
        </div>
      </div>
    </footer>
  );
}
