import type { Metadata } from "next";
import { Download } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/siteConfig";
import { webPageSchema } from "@/lib/structuredData";
import { StructuredData } from "@/components/StructuredData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export const metadata: Metadata = createMetadata({
  title: "Privacy en cookies | Kraamzorg ’t Gouden Wiegje",
  description:
    "Lees hoe Kraamzorg ’t Gouden Wiegje omgaat met persoonsgegevens, het contactformulier, e-mailverwerking, cookies en jouw privacyrechten.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          ...webPageSchema(
            "Privacy en cookies",
            "Informatie over persoonsgegevens, e-mailverwerking en cookies.",
            "/privacy",
          ),
        }}
      />

      <Breadcrumbs items={[{ name: "Privacy", path: "/privacy" }]} />

      <PageHero
        compact
        eyebrow="Jouw gegevens verdienen zorg"
        title="Privacy en cookies"
        text="Bij kraamzorg werk ik met persoonlijke en gevoelige informatie. Hier lees je waar je op kunt letten en waar je de volledige privacyverklaring vindt."
      />

      <section className="section section--white">
        <div className="container content-grid">
          <div className="content-grid__sticky">
            <p className="eyebrow">Documenten en instellingen</p>
            <h2>Transparant en persoonlijk</h2>

            <a
              className="button"
              style={{ marginTop: 28 }}
              href="/docs/Privacyverklaring-Kraamzorg-t-Gouden-Wiegje.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <Download aria-hidden="true" size={18} />
              Volledige privacyverklaring
            </a>
          </div>

          <div className="prose">
            <h2 style={{ marginTop: 0 }}>Contactformulier</h2>

            <p>
              De persoonsgegevens die je via het contactformulier verstrekt,
              worden gebruikt om je vraag te beantwoorden of contact met je op
              te nemen over een mogelijke kraamzorgaanvraag. Je gegevens worden
              via onze eigen website naar onze beveiligde server verzonden en
              vervolgens per e-mail verwerkt met behulp van Resend als
              e-maildienstverlener.
            </p>

            <p>
              De website gebruikt daarnaast Upstash Redis voor technische
              spam- en misbruikbeveiliging. Hiervoor wordt een gehashte
              netwerkidentificatie gebruikt om het aantal formulierverzoeken
              tijdelijk te beperken. De volledige formulierinhoud wordt niet
              in deze Redis-beveiligingsregistratie opgeslagen.
            </p>

            <p>
              De website heeft geen eigen database waarin de volledige
              inzendingen van het contactformulier worden opgeslagen. De
              verwerking door externe dienstverleners vindt plaats volgens de
              toepasselijke afspraken en voorwaarden.
            </p>

            <p>
              Verstuur geen medische details die niet nodig zijn voor een
              eerste contact. Na je aanvraag bespreken we welke informatie
              voor de zorgverlening noodzakelijk is.
            </p>

            <h2>Analyse en cookies</h2>

            <p>
              Google Tag Manager en Google Analytics 4 worden pas geladen nadat
              je toestemming hebt gegeven voor analytische cookies. Als je
              kiest voor “Alleen noodzakelijk”, worden deze analysescripts
              niet door de website geladen.
            </p>

            <p>
              Je cookievoorkeur wordt in je eigen browser bewaard. Je kunt je
              keuze via onderstaande instellingen opnieuw bekijken en
              aanpassen.
            </p>

            <CookieSettingsButton />

            <h2>Persoonsgegevens voor kraamzorg</h2>

            <p>
              Voor de zorgverlening kunnen contactgegevens, medische gegevens,
              gezinsgegevens en gegevens van je zorgverzekeraar noodzakelijk
              zijn. Deze gegevens worden uitsluitend verwerkt voor zover dat
              nodig is voor de zorgverlening, de bijbehorende administratie en
              wettelijke verplichtingen.
            </p>

            <p>
              Gezondheidsgegevens zijn bijzondere persoonsgegevens. Hiervoor
              gelden aanvullende wettelijke eisen. In de volledige
              privacyverklaring lees je meer over de doeleinden, grondslagen,
              bewaartermijnen, beveiliging en jouw rechten.
            </p>

            <h2>Externe dienstverleners</h2>

            <p>
              Voor het functioneren en beveiligen van de website en het
              contactformulier worden externe dienstverleners gebruikt,
              waaronder Resend voor e-mailverwerking, Upstash voor technische
              spambeveiliging en Vercel voor hosting en de technische werking
              van de website. Met deze dienstverleners worden, waar vereist,
              passende afspraken over de verwerking van persoonsgegevens
              gemaakt.
            </p>

            <h2>Vragen of verzoeken</h2>

            <p>
              Voor vragen over privacy of een verzoek om inzage, correctie,
              verwijdering, beperking van verwerking of overdraagbaarheid van
              persoonsgegevens kun je contact opnemen via{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>

            <p>
              Om je verzoek zorgvuldig te behandelen, kan het nodig zijn je
              identiteit op een passende en proportionele manier te
              controleren. Niet alle gegevens kunnen altijd worden verwijderd:
              sommige gegevens moeten op grond van wettelijke verplichtingen
              worden bewaard.
            </p>

            <p>
              In de volledige privacyverklaring vind je meer informatie over
              de behandeling van verzoeken en de mogelijkheid om een klacht
              in te dienen bij de Autoriteit Persoonsgegevens.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
