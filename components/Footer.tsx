import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import { locations, navigation, siteConfig, whatsappUrl } from "@/lib/siteConfig";
import { TrackedLink } from "./TrackedLink";
import { CookieSettingsButton } from "./CookieSettingsButton";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__ornament" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link
            href="/"
            className="brand brand--footer"
            aria-label="’t Gouden Wiegje, kraamzorg door Vania, naar homepage"
          >
            <Image
              src="/images/logo-gouden-wiegje.png"
              alt=""
              width={72}
              height={78}
            />
            <span className="brand__text">
              <strong>’t Gouden Wiegje</strong>
              <span>Kraamzorg door Vania</span>
            </span>
          </Link>

          <p className="footer-brand__intro">
            Een vertrouwd gezicht, persoonlijke aandacht en deskundige zorg.
            Met rust en warmte begeleid ik jullie tijdens een bijzondere
            eerste periode samen.
          </p>

          <div className="footer-brand__signature">
            <span className="footer-brand__signature-line" />
            <span>Met liefdevolle aandacht, Vania</span>
          </div>

          <p className="footer-kvk">Kraamzorg ’t Gouden Wiegje <span>·</span> KVK {siteConfig.kvk}</p>
        </div>

        <nav className="footer-column" aria-label="Footer navigatie">
          <p className="footer-column__eyebrow">Ontdek</p>
          <h2>Op deze website</h2>
          {navigation.slice(1).map((item) => (
            <Link key={item.href} href={item.href}>
              <span>{item.label}</span>
              <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          ))}
        </nav>

        <nav className="footer-column" aria-label="Werkgebied">
          <p className="footer-column__eyebrow">In de regio</p>
          <h2>Waar ik zorg bied</h2>
          {locations.map((location) => (
            <Link key={location.href} href={location.href}>
              <span>{location.name}</span>
              <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          ))}
        </nav>

        <div className="footer-column footer-contact">
          <p className="footer-column__eyebrow">Ik sta voor je klaar</p>
          <h2>Persoonlijk contact</h2>
          <p className="footer-contact__intro">
            Een vraag of alvast kennismaken? Je mag altijd vrijblijvend contact
            opnemen.
          </p>
          <TrackedLink
            href={`tel:${siteConfig.phoneInternational}`}
            event="phone_click"
            eventLabel="Footer"
            className="footer-contact__method"
          >
            <span className="footer-contact__icon"><Phone aria-hidden="true" size={17} /></span>
            <span><small>Bel of stuur een bericht</small>{siteConfig.phoneDisplay}</span>
          </TrackedLink>
          <a className="footer-contact__method" href={`mailto:${siteConfig.email}`}>
            <span className="footer-contact__icon"><Mail aria-hidden="true" size={17} /></span>
            <span><small>E-mail</small>{siteConfig.email}</span>
          </a>
          <TrackedLink
            href={whatsappUrl}
            event="whatsapp_click"
            eventLabel="Footer"
            external
            className="footer-whatsapp"
          >
            Neem contact op via WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
          </TrackedLink>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Kraamzorg ’t Gouden Wiegje. Alle rechten voorbehouden.</p>
        <div className="footer-bottom__links">
          <Link href="/privacy">Privacy & cookies</Link>
          <a
            href="/docs/Privacyverklaring-Kraamzorg-t-Gouden-Wiegje.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText aria-hidden="true" size={14} />
            Privacyverklaring (PDF)
          </a>
          <a href="/docs/Algemene-voorwaarden.docx">Algemene voorwaarden</a>
          <CookieSettingsButton />
          <a
            href="https://www.webboostpartner.nl/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Webdesign door Webboostpartner <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
