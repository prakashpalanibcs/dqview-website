import type { ReactElement } from "react";
import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import AiAssistantLinks from "@/components/footer/AiAssistantLinks";
import { COMPANY_SITE, CONTACT_EMAIL, FOOTER_SECTIONS, SOCIAL_LINKS } from "@/lib/footer-links";

const LINK_STYLE =
  "rounded-sm text-sm text-gray-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light";

function FooterExplore(): ReactElement {
  const t = useTranslations("footer");
  return (
    <div className="col-span-2 md:col-span-4 lg:col-span-1">
      <Link href="/" className="mb-5 inline-block">
        <img src="/logo-horizontal.svg" alt="deKorvai home" className="h-9 w-auto" />
      </Link>
      <p className="mb-6 text-3xl font-semibold leading-tight tracking-tight text-white">
        {t("headline1")} <span className="gradient-text block">{t("headline2")}</span>
      </p>

      <p id="footer-explore-label" className="mb-3 text-sm font-semibold text-gray-400">
        {t("exploreOn")}
      </p>
      <AiAssistantLinks labelId="footer-explore-label" />

      <p id="footer-follow-label" className="mt-7 mb-3 text-sm font-semibold text-gray-400">
        {t("follow")}
      </p>
      <ul aria-labelledby="footer-follow-label" className="space-y-3 border-l border-white/10 pl-4">
        {SOCIAL_LINKS.map((social) => (
          <li key={social.href}>
            <a href={social.href} target="_blank" rel="noopener noreferrer" className={LINK_STYLE}>
              {social.label}
            </a>
          </li>
        ))}
      </ul>

      <a href={`mailto:${CONTACT_EMAIL}`} className={`mt-6 inline-flex items-center gap-2 ${LINK_STYLE}`}>
        <Mail className="h-4 w-4" aria-hidden="true" />
        {CONTACT_EMAIL}
      </a>
    </div>
  );
}

export default function Footer(): ReactElement {
  const t = useTranslations("footer");

  return (
    <footer id="contact" className="relative border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-[minmax(280px,340px)_repeat(4,1fr)] lg:gap-10">
          <FooterExplore />
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.titleKey}>
              <h4 className="mb-4 text-sm font-semibold text-white">{t(section.titleKey)}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK_STYLE}>
                      {t(`${section.labelsKey}.${link.labelKey}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center text-xs text-gray-400 md:flex-row md:text-left">
          <p>
            {t("copyright", { year: new Date().getFullYear() })} {t("productOf")}{" "}
            <a
              href={COMPANY_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              Business Core Solutions
            </a>
            .
          </p>
          <div className="flex items-center gap-6">
            <span>{t("privacyPolicy")}</span>
            <span>{t("termsOfService")}</span>
            <span>{t("cookiePolicy")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
