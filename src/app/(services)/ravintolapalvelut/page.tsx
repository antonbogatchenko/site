import type { Metadata } from "next";
import styles from "./page.module.css";
import { BookingForm } from "./BookingForm";

// DRAFT, from drafts/ravintolapalvelut.html (v0.1, 14 Dec 2026).
// Keep out of the menu and noindex until launch week, 7–13 Jan 2027.
export const metadata: Metadata = {
  title: "Taloushallinnon apu ravintoloille | Anton Bogatchenko",
  robots: { index: false, follow: false },
};

export default function RavintolapalvelutPage() {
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
            ravintolassasi. Käymme läpi, mitä hallintotöitä teette, kuka ne
            tekee ja paljonko aikaa kuluu. Saat yhden sivun suunnitelman: mitä
            otan hoitaakseni, paljonko aikaa säästyy ja mitä se maksaa.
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
          Olen Anton Bogatchenko. Hoidan vuodesta 2024 kahden helsinkiläisen
          fine dining -ravintolan, Magun ja Lobon, taloutta ja palkka-aineistoa.
          Automatisoin palkka-aineiston valmistelun: työ lyheni 4–8 tunnista
          alle tuntiin kuukaudessa. Olen työskennellyt ravintola-alalla vuodesta
          2017, myös ravintolapäällikkönä, ja valmistuin MBA:ksi (Xamk)
          joulukuussa 2026.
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
      </section>

      {/* ===================== ENGLISH ===================== */}
      <section className={styles.langBlock} id="en" lang="en">
        <h1>Get your manager&apos;s admin evenings back</h1>
        <p className={styles.lead}>
          I take the payroll material, receipts and invoices off your desk and
          get them to your accountant on time, every month.
        </p>

        <h2>What I do</h2>
        <ul>
          <li>
            <strong>Payroll material:</strong> ready for your accountant on an
            agreed date each month, checked against the collective agreement
            (MaRa TES).
          </li>
          <li>
            <strong>Receipts and purchase invoices:</strong> collected, checked
            and sent to your accountant.
          </li>
          <li>
            <strong>Sales invoicing</strong> and other small accounting tasks.
          </li>
          <li>
            <strong>The month&apos;s figures on one page:</strong> sales, staff
            costs and purchases. Facts only, no advice.
          </li>
        </ul>
        <p>
          Your accountant stays. I prepare and check; your accounting firm
          handles payments, official filings and the Income Register.
        </p>

        <h2>How it works</h2>
        <ol>
          <li>
            <strong>Free 30-minute admin walkthrough</strong> at your
            restaurant. We list your admin tasks, who does them and how long
            they take. You get a one-page plan: what I take over, how much time
            it saves and what it costs.
          </li>
          <li>
            <strong>Set-up:</strong> pay rules for your agreements, an
            hour-sheet template and a test run against last month&apos;s
            payroll.
          </li>
          <li>
            <strong>First month at a reduced price</strong>, alongside your
            current process, so you see the result before you commit.
          </li>
          <li>
            <strong>Monthly after that</strong>, at a fixed price.
          </li>
        </ol>

        <h2>Who I am</h2>
        <p>
          I&apos;m Anton Bogatchenko. Since 2024 I&apos;ve handled finance and
          payroll material for two fine dining restaurants in Helsinki, Magu
          and Lobo. I automated their payroll preparation, which cut the work
          from 4–8 hours to under one hour a month. I&apos;ve worked in
          hospitality since 2017, including as a restaurant manager, and
          finished an MBA at Xamk in December 2026.
        </p>

        <h2>Your data</h2>
        <p>
          Payroll material is personal data. I sign a data processing agreement
          with every client, and the material stays in your systems or in
          secure storage.
        </p>

        <h2 id="book">Book a free walkthrough</h2>
        <p>
          Fill in the form and I&apos;ll get back to you within three working
          days.
        </p>
        <BookingForm lang="en" />
      </section>

      <footer className={styles.footer}>
        Anton Bogatchenko ·{" "}
        <a href="mailto:anton@antonbogatchenko.com">
          anton@antonbogatchenko.com
        </a>{" "}
        · <a href="/tietosuoja/">Tietosuojaseloste / Privacy notice</a>
      </footer>
    </div>
  );
}
