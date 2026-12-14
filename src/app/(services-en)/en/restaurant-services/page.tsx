import type { Metadata } from "next";
import styles from "../../../_services/services.module.css";
import { BookingForm } from "../../../_services/BookingForm";
import { LangToggle } from "../../../_services/LangToggle";
import { ServicesFooter } from "../../../_services/ServicesFooter";

// English services page. Text from drafts/ravintolapalvelut.html (English part).
// Finnish version (default): /ravintolapalvelut/.
// Keep unlinked from the photography site and noindex until launch week.
export const metadata: Metadata = {
  title: "Back-office help for restaurants | Anton Bogatchenko",
  metadataBase: new URL("https://antonbogatchenko.com"),
  alternates: {
    canonical: "/en/restaurant-services/",
    languages: { fi: "/ravintolapalvelut/", en: "/en/restaurant-services/" },
  },
};

export default function RestaurantServicesPage() {
  return (
    <div className={styles.wrap}>
      <LangToggle
        current="en"
        fiHref="/ravintolapalvelut/"
        enHref="/en/restaurant-services/"
      />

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
          <strong>Free 30-minute admin walkthrough</strong> at your restaurant.
          We list your admin tasks, who does them and how long they take. You
          get a one-page plan: what I take over, how much time it saves and
          what it costs.
        </li>
        <li>
          <strong>Set-up:</strong> pay rules for your agreements, an hour-sheet
          template and a test run against last month&apos;s payroll.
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
        payroll material for two fine dining restaurants in Helsinki, Magu and
        Lobo. I automated their payroll preparation, which cut the work from
        4–8 hours to under one hour a month. I&apos;ve worked in hospitality
        since 2017, including as a restaurant manager, and finished an MBA at
        Xamk in December 2026.
      </p>

      <h2>Your data</h2>
      <p>
        Payroll material is personal data. I sign a data processing agreement
        with every client, and the material stays in your systems or in secure
        storage.
      </p>

      <h2 id="book">Book a free walkthrough</h2>
      <p>
        Fill in the form and I&apos;ll get back to you within three working
        days.
      </p>
      <BookingForm lang="en" />

      <ServicesFooter lang="en" />
    </div>
  );
}
