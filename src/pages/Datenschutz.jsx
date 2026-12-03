import LegalLayout from "../components/layout/LegalLayout";

const SECTIONS = [
  {
    title: "1. Verantwortlicher",
    paragraphs: [
      `Josip Medić, Burger Pub München
Milbertshofener Straße 34, 80807 München, Deutschland
Telefon: +49 89 32795957
E-Mail: burgerpubmunchen@gmail.com`,
    ],
  },
  {
    title: "2. Website- und Server-Hosting",
    paragraphs: [
      `Die öffentlich sichtbare Website wird über Vercel bereitgestellt. Unsere Serveranwendung läuft auf einem Shared-Hosting-Server von Namecheap, Inc. im Rechenzentrum RadiusDC in Phoenix, Arizona, USA. Wenn Sie ein Kontakt- oder Reservierungsformular absenden, werden die Angaben aus dem Formular dort zur Bearbeitung der Anfrage verarbeitet. Beim Abruf der Website und bei Anfragen an die Serveranwendung werden die IP-Adresse und technisch erforderliche Verbindungsdaten verarbeitet. Zugriffsprotokolle können etwa Zeitpunkt, angeforderte Adresse, HTTP-Status und Browserinformationen enthalten.`,

      `Im eingesetzten Vercel-Hobby-Tarif sind Laufzeitprotokolle (Runtime Logs) für eine Stunde verfügbar. Die Zugriffsprotokolle bei Namecheap werden alle 24 Stunden verarbeitet und archiviert. Am Ende jedes Kalendermonats werden die archivierten Zugriffsprotokolle des Vormonats automatisch gelöscht.`,

      `Wir verarbeiten diese Daten zur Bereitstellung der Website, zur Fehlerbehebung und zur Missbrauchsprävention. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren und zuverlässigen Betrieb der Website. Die Kommunikation zwischen Ihrem Browser und unseren Servern ist per TLS (HTTPS) verschlüsselt.`,

      `Weitere Informationen finden Sie in den Datenschutzhinweisen von Vercel und Namecheap.`,
    ],
  },
  {
    title: "3. Tischreservierungen",
    paragraphs: [
      `Wenn Sie das Reservierungsformular nutzen, verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, Ihre Telefonnummer, das gewünschte Datum, die Uhrzeit und die Personenzahl. Wenn Sie das optionale Nachrichtenfeld ausfüllen, verarbeiten wir auch den Inhalt Ihrer Nachricht, etwa Wünsche zu Ihrer Reservierung.`,

      `Wir verwenden diese Angaben, um Ihre Anfrage zu bearbeiten, bei Bedarf Rückfragen zu stellen und Ihnen per E-Mail oder telefonisch mitzuteilen, ob wir die Reservierung bestätigen können. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Ohne die im Formular als erforderlich festgelegten Angaben können wir Ihre Anfrage über das Formular nicht bearbeiten. Das Ausfüllen des Nachrichtenfelds ist freiwillig.`,

      `Die Serveranwendung sendet Ihre Anfrage direkt als E-Mail an unser Restaurantpostfach. Für den Versand verwendet sie die Bibliothek Nodemailer und den SMTP-Dienst von Google Gmail. Die technische Absender- und die Empfängeradresse der über das Formular erzeugten E-Mail lauten jeweils burgerpubmunchen@gmail.com. Google verarbeitet für Versand und Postfachbetrieb die E-Mail-Adressen, die für die Zustellung erforderlichen Daten und den Nachrichteninhalt. Weitere Informationen finden Sie in den Datenschutzhinweisen von Google.`,
    ],
    subtitle: "Vorbereitung von Antworten mit ChatGPT",
    additionalParagraphs: [
      `Für Reservierungsanfragen über unsere Website nutzen wir einen geplanten ChatGPT-Auftrag mit Zugriff auf unser Gmail-Postfach. Der Auftrag liest die betreffenden Anfragen und prüft zur Vermeidung doppelter Antworten auch zugehörige E-Mails und Entwürfe. Für einen Antwortentwurf verwendet er insbesondere Ihren Vornamen, Ihre E-Mail-Adresse, das gewünschte Datum, die Uhrzeit und die Personenzahl. Die abgerufenen Nachrichten können weitere von Ihnen mitgeteilte Angaben enthalten.`,

      `Der Auftrag legt einen ungesendeten Entwurf in Gmail ab. Unser Team prüft die Verfügbarkeit, entscheidet über die Reservierung und verschickt die Antwort selbst. Rechtsgrundlage für diese Unterstützung ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt darin, Reservierungsanfragen zeitnah zu bearbeiten und doppelte Antworten zu vermeiden. Wenn Sie dieser Verarbeitung widersprechen möchten, können Sie uns über die Kontaktdaten in Abschnitt 1 erreichen.`,
    ],
  },
  {
    title: "4. Kontakt per Formular, E-Mail oder Telefon",
    paragraphs: [
      `Wenn Sie uns über das Kontaktformular, per E-Mail oder telefonisch kontaktieren, verarbeiten wir die von Ihnen mitgeteilten Kontaktdaten und den Inhalt Ihrer Anfrage. Wir verwenden die Angaben, um Ihr Anliegen zu bearbeiten und Ihnen zu antworten. Bei Anfragen zu einer Reservierung oder einem anderen Vertrag ist Art. 6 Abs. 1 lit. b DSGVO die Rechtsgrundlage. Bei sonstigen Anfragen stützen wir die Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist die Bearbeitung Ihrer Anfrage.`,

      `Kontaktformulare werden über denselben Gmail-SMTP-Dienst direkt an unser Restaurantpostfach gesendet. Kontakt- und Reservierungsanfragen werden nicht in MongoDB Atlas gespeichert.`,
    ],
  },
  {
    title: "5. Anzeige von Bildern über ImageKit",
    paragraphs: [
      `Wir verwenden ImageKit (ImageKit Private Limited) zur Speicherung, Optimierung und Auslieferung von Bildern. Wenn Ihr Browser ein Bild direkt bei ImageKit oder dessen Auslieferungsnetzwerk abruft, wird dafür insbesondere Ihre IP-Adresse verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse besteht darin, Bilder zuverlässig und mit kurzen Ladezeiten bereitzustellen. Weitere Informationen finden Sie in den Datenschutzhinweisen von ImageKit.`,
    ],
  },
  {
    title: "6. Routenplanung über Google Maps",
    paragraphs: [
      `Für die Anfahrt zu Burger Pub München bieten wir einen externen Link zu Google Maps an. Erst wenn Sie den Link öffnen, ruft Ihr Browser Google Maps auf. Google erhält dabei insbesondere Ihre IP-Adresse und technische Verbindungsdaten. Informationen zur Datenverarbeitung und zu Cookies auf den Seiten von Google finden Sie in den Datenschutzhinweisen von Google.`,
    ],
  },
  {
    title: "7. Empfänger und Verarbeitung außerhalb des EWR",
    paragraphs: [
      `Personenbezogene Daten erhalten die zuständigen Mitarbeiter von Burger Pub und, soweit für den jeweiligen Zweck erforderlich, die genannten Anbieter für Hosting, Datenbank, Bildauslieferung, E-Mail und die Vorbereitung von Reservierungsantworten.`,

      `Für die Serveranwendung nutzen wir MongoDB Atlas. Die Datenbank wird auf AWS-Infrastruktur in Frankfurt am Main, Deutschland (Region eu-central-1), betrieben.`,

      `Namecheap verarbeitet personenbezogene Daten beim Betrieb unserer Serveranwendung in den USA in unserem Auftrag. Die Vereinbarung zur Auftragsverarbeitung (Data Processing Addendum) ist Bestandteil der Vertragsbedingungen. Für diese Übermittlung sieht die Vereinbarung die EU-Standardvertragsklauseln (Modul 2: Verantwortlicher an Auftragsverarbeiter) gemäß Art. 46 Abs. 2 lit. c DSGVO und dem Durchführungsbeschluss (EU) 2021/914 vor. Die Klauseln finden Sie im Data Processing Addendum von Namecheap.`,

      `Je nach Dienst können personenbezogene Daten auch außerhalb des EWR verarbeitet werden. Google beschreibt für weltweite Verarbeitungen unter anderem den EU-US-Datenschutzrahmen und Standardvertragsklauseln in seinen Hinweisen zu Datenübermittlungen. MongoDB beschreibt den EU-US-Datenschutzrahmen und Standardvertragsklauseln in seiner Datenverarbeitungsvereinbarung. Der EU-US-Datenschutzrahmen beruht auf einem Angemessenheitsbeschluss nach Art. 45 DSGVO und gilt für Übermittlungen an teilnehmende US-Empfänger im jeweiligen Zertifizierungsumfang.`,

      `Empfänger für die in Abschnitt 3 beschriebene ChatGPT-Funktion ist OpenAI Ireland Limited, Dublin, Irland. Laut der europäischen Datenschutzerklärung von OpenAI können Daten auch in den USA und anderen Ländern verarbeitet werden. Für Übermittlungen außerhalb des EWR nennt OpenAI je nach Zielland Angemessenheitsbeschlüsse nach Art. 45 DSGVO oder EU-Standardvertragsklauseln nach Art. 46 Abs. 2 lit. c DSGVO. Informationen und Kopien der Garantien können bei privacy@openai.com angefragt werden. OpenAI erläutert den Zugriff auf Gmail in seinen Hinweisen zu verbundenen Google-Diensten.`,

      `Die Datenverarbeitungsbedingungen von Vercel und ImageKit sehen für die jeweils erfassten Drittlandübermittlungen EU-Standardvertragsklauseln als Garantien nach Art. 46 DSGVO vor. Informationen zu den für unsere Verarbeitung einschlägigen Garantien sowie eine Kopie können Sie über die in Abschnitt 1 genannte E-Mail-Adresse anfragen.`,
    ],
  },
  {
    title: "8. Speicherdauer",
    paragraphs: [
      `Kontakt- und Reservierungsanfragen, die per E-Mail eingehen oder aus den Formularen an unser Postfach gesendet werden, löschen wir manuell in Gmail. Beim Löschen verschiebt Gmail die Nachrichten in den Papierkorb und entfernt sie nach 30 Tagen automatisch, sofern sie dort verbleiben. Maßgeblich für die Aufbewahrung ist, wie lange die Nachricht zur Bearbeitung des Anliegens und, bei einer Reservierung, zur Abwicklung der Reservierung benötigt wird. Soweit gesetzliche Aufbewahrungspflichten bestehen, bewahren wir die davon erfassten Daten für die vorgeschriebene Dauer auf. Rechtsgrundlage dafür ist Art. 6 Abs. 1 lit. c DSGVO. Die verfügbaren Laufzeitprotokolle bei Vercel und die Löschregel für archivierte Zugriffsprotokolle bei Namecheap sind in Abschnitt 2 beschrieben.`,

      `Die Dauer der Verarbeitung bei ChatGPT hängt nach Angaben von OpenAI unter anderem von der Art der Daten, dem Verarbeitungszweck und den Einstellungen des Dienstes ab. Weitere Informationen finden Sie im Abschnitt zur Aufbewahrung der europäischen Datenschutzerklärung von OpenAI.`,
    ],
  },
  {
    title: "9. Cookies, lokaler Speicher und Anmeldung",
    paragraphs: [
      `Bei der technischen Prüfung der Website wurden keine eigenen Cookies und keine Analyse- oder Marketing-Tracking-Tools wie Google Analytics, Google Tag Manager, Vercel Analytics oder Facebook Pixel festgestellt. Informationen zum externen Routenlink finden Sie in Abschnitt 6.`,

      `Bei der Anmeldung zum Administrationsbereich verarbeiten wir Anmeldedaten zur Absicherung des Zugangs. Die Anwendung nutzt den lokalen Speicher des Browsers (LocalStorage) ausschließlich für den JWT-Anmeldetoken angemeldeter Administratoren. Die Speicherung des für die angeforderte Anmeldung erforderlichen Tokens stützt sich auf § 25 Abs. 2 Nr. 2 TDDDG. Rechtsgrundlage für die Verarbeitung der Anmeldedaten ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im Schutz des Administrationsbereichs vor unbefugtem Zugriff.`,
    ],
  },
  {
    title: "10. Ihre Rechte",
    paragraphs: [
      `Unter den gesetzlichen Voraussetzungen haben Sie das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15–18 und 20 DSGVO). Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, Widerspruch einlegen (Art. 21 DSGVO). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Die Verarbeitung bis zum Widerruf bleibt rechtmäßig.`,

      `Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO), etwa beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA).`,
    ],
  },
];

function Datenschutz() {
  return (
    <LegalLayout title="Datenschutzerklärung">
      <p className="text-sm text-white/60">
        burgerpubmunchen.de · Stand 1. Dezember 2026
      </p>

      {SECTIONS.map(({ title, paragraphs, subtitle, additionalParagraphs }) => (
        <section
          key={title}
          className="flex flex-col gap-4 border-t border-white/10 pt-8"
        >
          <h2 className="font-oswald text-xl font-semibold text-brand sm:text-2xl">
            {title}
          </h2>

          {paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line break-words">
              {paragraph}
            </p>
          ))}

          {subtitle && (
            <h3 className="mt-4 font-oswald text-lg font-semibold text-white">
              {subtitle}
            </h3>
          )}

          {additionalParagraphs?.map((paragraph, index) => (
            <p key={index} className="break-words">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </LegalLayout>
  );
}

export default Datenschutz;
