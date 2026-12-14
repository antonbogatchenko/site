import type { Metadata } from "next";
import styles from "../../_services/services.module.css";
import { LangToggle } from "../../_services/LangToggle";

// Finnish privacy notice. Text from drafts/tietosuoja.html (Finnish part).
// The Google Form's privacy line links here: keep the address /tietosuoja/.
// English version: /en/privacy/.
export const metadata: Metadata = {
  title: "Tietosuojaseloste | Anton Bogatchenko",
  metadataBase: new URL("https://antonbogatchenko.com"),
  alternates: {
    canonical: "/tietosuoja/",
    languages: { fi: "/tietosuoja/", en: "/en/privacy/" },
  },
};

const EMAIL = "anton@antonbogatchenko.com";

export default function TietosuojaPage() {
  return (
    <div className={styles.wrap}>
      <LangToggle current="fi" fiHref="/tietosuoja/" enHref="/en/privacy/" />

      <h1>Tietosuojaseloste: asiakas- ja yhteydenottorekisteri</h1>
      <p className={styles.lead}>
        Laadittu 14.12.2026. Tämä seloste kertoo, miten käsittelen
        henkilötietoja EU:n yleisen tietosuoja-asetuksen (EU 2016/679) 13 ja 14
        artiklan mukaisesti.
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
          Toimenpiteet ennen sopimusta tai sopimuksen täyttäminen rekisteröidyn
          pyynnöstä (6 artiklan 1 kohdan b alakohta), kun täytät lomakkeen tai
          olet asiakkaani.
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
        Tietoja ei myydä eikä luovuteta muille. Lomake ja rekisteri ovat Google
        Workspace -palvelussa (Google Forms ja Sheets), jota Google käsittelee
        puolestani henkilötietojen käsittelijänä.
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
    </div>
  );
}
