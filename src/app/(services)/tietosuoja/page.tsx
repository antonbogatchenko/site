import type { Metadata } from "next";
import styles from "./page.module.css";

// DRAFT, from drafts/tietosuoja.html (v0.1, 14 Dec 2026; business ID added).
// The Google Forms privacy line links here: keep the address /tietosuoja/.
// Keep out of the menu and noindex until launch week, 7–13 Jan 2027.
// One item is still to confirm (Google Workspace transfers, section 6): keep it visible.
export const metadata: Metadata = {
  title: "Tietosuojaseloste / Privacy notice | Anton Bogatchenko",
  robots: { index: false, follow: false },
};

const EMAIL = "anton@antonbogatchenko.com";

export default function TietosuojaPage() {
  return (
    <div className={styles.wrap}>
      <nav className={styles.langNav} aria-label="Kieli / Language">
        <a href="#fi" lang="fi">
          Suomeksi
        </a>
        <a href="#en" lang="en">
          In English
        </a>
      </nav>

      {/* ===================== SUOMI ===================== */}
      <section className={styles.langBlock} id="fi" lang="fi">
        <h1>Tietosuojaseloste: asiakas- ja yhteydenottorekisteri</h1>
        <p className={styles.lead}>
          Laadittu 14.12.2026. Tämä seloste kertoo, miten käsittelen
          henkilötietoja EU:n yleisen tietosuoja-asetuksen (EU 2016/679) 13 ja
          14 artiklan mukaisesti.
        </p>

        <h2>1. Rekisterinpitäjä</h2>
        <p>
          Anton Bogatchenko (toiminimi), Y-tunnus 3455987-3
          <br />
          Sähköposti: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>

        <h2>2. Mihin tietoja käytetään</h2>
        <p>
          Vastaan yhteydenottoihin ja varauksiin, sovin maksuttomasta
          hallintotöiden läpikäynnistä, teen tarjouksia ja hoidan
          asiakassuhdetta. Otan myös itse yhteyttä ravintoloiden omistajiin ja
          päälliköihin tarjotakseni palveluitani.
        </p>

        <h2>3. Käsittelyn oikeusperuste</h2>
        <ul>
          <li>
            Toimenpiteet ennen sopimusta tai sopimuksen täyttäminen
            rekisteröidyn pyynnöstä (6 artiklan 1 kohdan b alakohta), kun
            täytät lomakkeen tai olet asiakkaani.
          </li>
          <li>
            Oikeutettu etu (6 artiklan 1 kohdan f alakohta), kun otan yhteyttä
            yrityksen edustajaan liiketoimintani markkinoimiseksi.
          </li>
        </ul>

        <h2>4. Mitä tietoja käsittelen</h2>
        <p>
          Nimi, ravintola tai yritys, rooli, sähköposti, puhelinnumero,
          tuntityöntekijöiden määrä (suuruusluokka), kiinnostuksen kohteet ja
          viestin sisältö sekä yhteydenottojen ja tapaamisten muistiinpanot.
        </p>

        <h2>5. Mistä tiedot saadaan</h2>
        <p>
          Sinulta itseltäsi (lomake, sähköposti, puhelu, tapaaminen).
          Yhteydenottoja varten myös julkisista lähteistä, kuten yritysten
          verkkosivuilta ja työpaikkailmoituksista, sekä ammatillisesta
          verkostostani.
        </p>

        <h2>6. Kenelle tietoja luovutetaan</h2>
        <p>
          Tietoja ei myydä eikä luovuteta muille. Lomake ja rekisteri ovat
          Google Workspace -palvelussa (Google Forms ja Sheets), jota Google
          käsittelee puolestani henkilötietojen käsittelijänä.{" "}
          {/* TO CONFIRM: keep visible until Anton fills it in. */}
          <mark className={styles.todo}>
            [Tarkista Google Workspacen sopimusehdoista, missä tietoja
            käsitellään ja millä suojatoimilla, jos niitä siirretään EU:n tai
            ETA:n ulkopuolelle.]
          </mark>
        </p>

        <h2>7. Säilytysaika</h2>
        <p>
          Jos asiakassuhdetta ei synny, poistan tiedot viimeistään 12 kuukauden
          kuluttua viimeisestä yhteydenotosta. Asiakkaiden tiedot säilytetään
          sopimuksen ajan ja sen jälkeen kirjanpitolain edellyttämän ajan, kun
          tieto on osa kirjanpitoaineistoa.
        </p>

        <h2>8. Oikeutesi</h2>
        <p>
          Voit pyytää pääsyä tietoihisi, niiden oikaisemista tai poistamista ja
          käsittelyn rajoittamista, vastustaa käsittelyä (myös
          suoramarkkinointia) ja pyytää tiedot siirrettäviksi. Lähetä pyyntö
          sähköpostilla yllä olevaan osoitteeseen.
        </p>

        <h2>9. Valitus valvontaviranomaiselle</h2>
        <p>
          Voit tehdä valituksen tietosuojavaltuutetulle, jos katsot, että
          tietojesi käsittely rikkoo tietosuojasääntöjä:{" "}
          <a href="https://www.tietosuoja.fi">www.tietosuoja.fi</a>.
        </p>

        <h2>10. Muuta</h2>
        <p>
          Tietojen antaminen on vapaaehtoista, mutta ilman yhteystietoja en voi
          vastata yhteydenottoosi. En tee automaattisia päätöksiä enkä
          profilointia.
        </p>
      </section>

      {/* ===================== ENGLISH ===================== */}
      <section className={styles.langBlock} id="en" lang="en">
        <h1>Privacy notice: client and contact register</h1>
        <p className={styles.lead}>
          Written 14 Dec 2026. This notice explains how I handle personal data
          under Articles 13 and 14 of the EU General Data Protection Regulation
          (EU 2016/679).
        </p>

        <h2>1. Controller</h2>
        <p>
          Anton Bogatchenko (sole trader), business ID 3455987-3
          <br />
          Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>

        <h2>2. Purpose</h2>
        <p>
          To answer enquiries and bookings, arrange the free admin walkthrough,
          send offers and manage client relationships. I also contact
          restaurant owners and managers to offer my services.
        </p>

        <h2>3. Legal basis</h2>
        <ul>
          <li>
            Steps before a contract, or a contract, at your request (Article
            6(1)(b)), when you fill in the form or are a client.
          </li>
          <li>
            Legitimate interest (Article 6(1)(f)), when I contact a company
            representative to market my business.
          </li>
        </ul>

        <h2>4. Data I process</h2>
        <p>
          Name, restaurant or company, role, email, phone number, number of
          hourly staff (range), what you are interested in, your message, and
          notes from contacts and meetings.
        </p>

        <h2>5. Where the data comes from</h2>
        <p>
          From you (form, email, call, meeting). For outreach, also from public
          sources such as company websites and job ads, and from my
          professional network.
        </p>

        <h2>6. Who receives the data</h2>
        <p>
          The data is not sold or shared. The form and register are kept in
          Google Workspace (Google Forms and Sheets), which Google processes on
          my behalf as a data processor.{" "}
          {/* TO CONFIRM: keep visible until Anton fills it in. */}
          <mark className={styles.todo}>
            [Check the Google Workspace terms for where data is processed and
            which safeguards apply to any transfer outside the EU/EEA.]
          </mark>
        </p>

        <h2>7. How long I keep it</h2>
        <p>
          If we don&apos;t start working together, I delete the data within 12
          months of the last contact. Client data is kept for the contract and
          afterwards as long as the Accounting Act requires, where it forms
          part of the accounting records.
        </p>

        <h2>8. Your rights</h2>
        <p>
          You can ask for access to your data, to correct or delete it, or to
          restrict its use; you can object to processing (including direct
          marketing) and ask for your data in a portable form. Send requests to
          the email above.
        </p>

        <h2>9. Complaints</h2>
        <p>
          You can complain to the Data Protection Ombudsman if you think your
          data is handled against the rules:{" "}
          <a href="https://www.tietosuoja.fi">www.tietosuoja.fi</a>.
        </p>

        <h2>10. Other</h2>
        <p>
          Giving data is voluntary, but without contact details I can&apos;t
          reply. I don&apos;t use automated decision-making or profiling.
        </p>
      </section>
    </div>
  );
}
