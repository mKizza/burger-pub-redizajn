import LegalLayout from "../components/layout/LegalLayout";
import { PUB } from "../lib/pub";

const HEADING = "mb-4 font-oswald text-xl font-semibold text-brand";

function Impressum() {
  return (
    <LegalLayout title="Impressum">
      <section>
        <h2 className={HEADING}>Angaben gemäß § 5 DDG</h2>

        <p className="font-semibold text-white">Burger Pub München</p>

        <p>Inhaber: Josip Medić (Einzelunternehmer)</p>
        <p>Milbertshofener Straße 34</p>
        <p>80807 München, Deutschland</p>

        <div className="mt-4">
          <p>
            Telefon:{" "}
            <a href={PUB.phoneHref} className="text-brand hover:underline">
              {PUB.phone}
            </a>
          </p>

          <p>
            E-Mail:{" "}
            <a
              href={`mailto:${PUB.email}`}
              className="break-words text-brand hover:underline"
            >
              {PUB.email}
            </a>
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 pt-8">
        <h2 className={HEADING}>
          Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG
        </h2>

        <p>DE453882114</p>
      </section>

      <section className="border-t border-white/10 pt-8">
        <h2 className={HEADING}>
          Zuständige Aufsichtsbehörde für die Gaststättenerlaubnis
        </h2>

        <p>Landeshauptstadt München</p>
        <p>Kreisverwaltungsreferat – Bezirksinspektion Nord</p>
        <p>Hanauer Straße 56</p>
        <p>80992 München</p>
      </section>
    </LegalLayout>
  );
}

export default Impressum;
