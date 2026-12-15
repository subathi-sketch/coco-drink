import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact us | Coco Drink",
};

export default function ContactPage() {
  const email = process.env.COCO_CONTACT_EMAIL?.trim();
  const phone = process.env.COCO_CONTACT_PHONE?.trim();

  return (
    <>
      <header className="ghee-header">
        <a className="ghee-brand ghee-header-brand" href="/ghee">
          <span className="ghee-header-mark" aria-hidden="true" />
          Coco Drink
        </a>
        <a className="ghee-header-action" href="/ghee#shop">Shop bottle sizes</a>
      </header>
      <main className="coco-contact-page">
        <div className="coco-contact-intro">
          <h1>Contact us</h1>
          <p>Have a question about Coco Drink, bottle sizes, or ordering?</p>
          <section className="coco-contact-details" aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">Contact details</h2>
            {email || phone ? (
              <address>
                {email && <div><strong>Email</strong><a href={`mailto:${email}`}>{email}</a></div>}
                {phone && <div><strong>Phone</strong><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></div>}
              </address>
            ) : <p>Business email and phone details are coming soon.</p>}
            <a href="/ghee#faq">Read the product and order FAQs</a>
          </section>
        </div>
        <ContactForm email={email} />
      </main>
    </>
  );
}
