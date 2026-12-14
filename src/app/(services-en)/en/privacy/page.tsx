import type { Metadata } from "next";
import styles from "../../../_services/services.module.css";
import { LangToggle } from "../../../_services/LangToggle";

// English privacy notice. Text from drafts/tietosuoja.html (English part).
// Finnish version (default): /tietosuoja/.
export const metadata: Metadata = {
  title: "Privacy notice | Anton Bogatchenko",
  metadataBase: new URL("https://antonbogatchenko.com"),
  alternates: {
    canonical: "/en/privacy/",
    languages: { fi: "/tietosuoja/", en: "/en/privacy/" },
  },
};

const EMAIL = "anton@antonbogatchenko.com";

export default function PrivacyPage() {
  return (
    <div className={styles.wrap}>
      <LangToggle current="en" fiHref="/tietosuoja/" enHref="/en/privacy/" />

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
        send offers and manage client relationships. I also contact restaurant
        owners and managers to offer my services.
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
        sources such as company websites and job ads, and from my professional
        network.
      </p>

      <h2>6. Who receives the data</h2>
      <p>
        The data is not sold or shared. The form and register are kept in
        Google Workspace (Google Forms and Sheets), which Google processes on my
        behalf as a data processor.
      </p>

      <h2>7. How long I keep it</h2>
      <p>
        If we don&apos;t start working together, I delete the data within 12
        months of the last contact. Client data is kept for the contract and
        afterwards as long as the Accounting Act requires, where it forms part
        of the accounting records.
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
    </div>
  );
}
