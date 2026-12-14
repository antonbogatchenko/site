import type { Metadata } from "next";
import styles from "../../_services/services.module.css";
import { BookingForm } from "../../_services/BookingForm";
import { LangToggle } from "../../_services/LangToggle";
import { ServicesFooter } from "../../_services/ServicesFooter";

// Finnish services page. Text from drafts/ravintolapalvelut.html (Finnish part).
// English version: /en/restaurant-services/.
// Keep unlinked from the photography site and noindex until launch week.
export const metadata: Metadata = {
  title: "Taloushallinnon apu ravintoloille | Anton Bogatchenko",
  metadataBase: new URL("https://antonbogatchenko.com"),
  alternates: {
    canonical: "/ravintolapalvelut/",
    languages: { fi: "/ravintolapalvelut/", en: "/en/restaurant-services/" },
  },
};

export default function RavintolapalvelutPage() {
  return (
    <div className={styles.wrap}>
      <LangToggle
        current="fi"
        fiHref="/ravintolapalvelut/"
        enHref="/en/restaurant-services/"
      />

      <h1>Ravintolapäällikön illat takaisin hallintotöistä</h1>
      <p className={styles.lead}>
        Otan palkka-aineiston, kuitit ja laskut hoitaakseni ja toimitan ne
        tilitoimistolle ajallaan joka kuukausi.
      </p>

      <h2>Mitä teen</h2>
      <ul>
        <li>
          <strong>Palkka-aineisto:</strong> tilitoimistolle valmis aineisto
          sovittuna päivänä, tarkistettuna työehtosopimuksen (MaRa TES)
          mukaan.
        </li>
        <li>
          <strong>Kuitit ja ostolaskut:</strong> kerään, tarkistan ja toimitan
          tilitoimistolle.
        </li>
        <li>
          <strong>Myyntilaskutus</strong> ja muut pienet taloushallinnon
          tehtävät.
        </li>
        <li>
          <strong>Kuukauden luvut yhdellä sivulla:</strong> myynti,
          henkilöstökulut ja ostot. Pelkät luvut, ei neuvoja.
        </li>
      </ul>
      <p>
        Tilitoimistosi pysyy ennallaan. Minä valmistelen ja tarkistan;
        tilitoimisto hoitaa maksut, viralliset ilmoitukset ja tulorekisterin.
      </p>

      <h2>Näin se toimii</h2>
      <ol>
        <li>
          <strong>Maksuton 30 minuutin hallintotöiden läpikäynti</strong>{" "}
          ravintolassasi. Käymme läpi, mitä hallintotöitä teette, kuka ne tekee
          ja paljonko aikaa kuluu. Saat yhden sivun suunnitelman: mitä otan
          hoitaakseni, paljonko aikaa säästyy ja mitä se maksaa.
        </li>
        <li>
          <strong>Käyttöönotto:</strong> palkkasäännöt teidän sopimustenne
          mukaan, tuntilistapohja ja koeajo edellisen kuukauden palkoilla.
        </li>
        <li>
          <strong>Ensimmäinen kuukausi alennettuun hintaan</strong> nykyisen
          tavan rinnalla, jotta näet tuloksen ennen sitoutumista.
        </li>
        <li>
          <strong>Sen jälkeen kuukausittain</strong> kiinteään hintaan.
        </li>
      </ol>

      <h2>Kuka olen</h2>
      <p>
        Olen Anton Bogatchenko. Hoidan vuodesta 2024 kahden helsinkiläisen fine
        dining -ravintolan, Magun ja Lobon, taloutta ja palkka-aineistoa.
        Automatisoin palkka-aineiston valmistelun: työ lyheni 4–8 tunnista alle
        tuntiin kuukaudessa. Olen työskennellyt ravintola-alalla vuodesta 2017,
        myös ravintolapäällikkönä, ja valmistuin MBA:ksi (Xamk) joulukuussa
        2026.
      </p>

      <h2>Tietosuoja</h2>
      <p>
        Palkka-aineisto on henkilötietoa. Teen jokaisen asiakkaan kanssa
        henkilötietojen käsittelysopimuksen, ja aineisto pysyy teidän
        järjestelmissänne tai suojatussa tallennustilassa.
      </p>

      <h2 id="varaa">Varaa maksuton läpikäynti</h2>
      <p>Täytä lomake, niin otan yhteyttä kolmen arkipäivän kuluessa.</p>
      <BookingForm lang="fi" />

      <ServicesFooter lang="fi" />
    </div>
  );
}
