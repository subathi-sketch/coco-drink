import PalmBanner from "./palm-banner";
import CocoShop from "./coco-shop";
import { options, rupees } from "./coco-products";

const sections = [
  { href: "#about", label: "About" },
  { href: "#product", label: "Product details" },
  { href: "#offers", label: "Offers" },
  { href: "#faq", label: "FAQ" },
];

export default function Page() {
  const [, medium, large] = options;
  const saving = 2 * medium.price - large.price;
  const contactEmail = process.env.COCO_CONTACT_EMAIL?.trim();
  const contactPhone = process.env.COCO_CONTACT_PHONE?.trim();

  return (
    <>
      <header className="ghee-header">
        <a href="#top" className="ghee-brand ghee-header-brand">
          <span className="ghee-header-mark" aria-hidden="true" />
          Coco Drink
        </a>
        <nav className="coco-header-nav" aria-label="Main navigation">
          {sections.filter(({ href }) => href !== "#offers").map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          <a className="coco-nav-contact" href="/ghee/contact">Contact us</a>
        </nav>
        <a href="#packaging" className="ghee-header-action">
          See the packaging <span aria-hidden="true">↓</span>
        </a>
      </header>
      <main>
        <PalmBanner />
        <section id="about" className="coco-info coco-about" aria-labelledby="coco-about-title">
          <div className="coco-about-photo coco-section-reveal" role="img" aria-label="Three green coconuts, one cut open, on a wooden bench in a palm grove" />
          <div className="coco-about-copy coco-section-reveal">
            <h2 id="coco-about-title">From palm to bottle</h2>
            <p>Follow a green coconut from the grove to a sealed bottle of Coco Drink.</p>
            <ol className="coco-about-steps">
              <li><strong>Open the coconut</strong><span>Cut through the green husk to reach the water.</span></li>
              <li><strong>Pour into glass</strong><span>Watch the bottle fill before the cap goes on.</span></li>
              <li><strong>Pack the bottle</strong><span>The label wraps around the glass, then the carton closes.</span></li>
            </ol>
            <a className="coco-section-action" href="#story">Watch the coconut story <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section id="product" className="coco-info coco-product" aria-labelledby="coco-product-title">
          <div className="coco-product-intro">
            <div>
              <h2 id="coco-product-title">Three bottle sizes</h2>
              <p>Pick a size for a quick drink, lunch, or sharing at the table.</p>
            </div>
            <a className="coco-section-action" href="#shop">Shop sizes and prices <span aria-hidden="true">↓</span></a>
          </div>
          <dl className="coco-product-details">
            {options.map(({ volume, description }) => (
              <div className="coco-product-card coco-section-reveal" key={volume} data-volume={volume}>
                <dt>{volume === 1000 ? "1 L" : `${volume} mL`}</dt>
                <dd className="coco-product-bottle" aria-hidden="true">
                  <div className="coco-preview-bottle"><span>Coco Drink</span></div>
                </dd>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="offers" className="coco-info coco-offer" aria-labelledby="coco-offer-title">
          <div className="coco-section-reveal">
          <h2 id="coco-offer-title">More to share</h2>
          <div className="coco-offer-ticket">
            <div className="coco-offer-value">
              <span>Save</span>
              <strong>{rupees.format(saving)}</strong>
            </div>
            <div className="coco-offer-details">
              <h3>1 L for {rupees.format(large.price)}</h3>
              <p>Two 500 mL bottles cost {rupees.format(2 * medium.price)} at sample prices. The savings are built into the 1 L price.</p>
              <a className="coco-section-action" href="#shop">Shop bottle sizes</a>
            </div>
          </div>
          </div>
          <div className="coco-offer-photo coco-section-reveal" aria-hidden="true" />
        </section>
        <CocoShop />
        <section id="faq" className="coco-info coco-faq" aria-labelledby="coco-faq-title">
          <div className="coco-faq-intro coco-section-reveal">
            <h2 id="coco-faq-title">Frequently asked questions</h2>
            <p>Find the right bottle size, check how sample savings work, and see what’s available in the cart.</p>
            <div className="coco-faq-photo" role="img" aria-label="Two cartoon children drinking from one coconut through two straws" />
          </div>
          <div className="coco-faq-list coco-section-reveal">
          <details>
            <summary>What sizes can I choose?</summary>
            <p>The shop preview includes 250 mL, 500 mL, and 1 L. Select a size to see the bottle preview and sample price.</p>
          </details>
          <details>
            <summary>Do I need a code for the 1 L offer?</summary>
            <p>The {rupees.format(large.price)} sample price already includes the savings compared with two 500 mL bottles.</p>
          </details>
          <details>
            <summary>How do I add a bottle to my cart?</summary>
            <p>Choose a size in the <a href="#shop">shop</a> and select Add to cart. Use the plus and minus controls in <a href="#cart">your cart</a> to adjust quantities.</p>
          </details>
          <details>
            <summary>Can I place an order now?</summary>
            <p>You can review your items and subtotal in the cart. The shop uses sample prices and live checkout is unavailable.</p>
          </details>
          </div>
        </section>
      </main>
      <footer className="ghee-footer coco-site-footer" id="contact">
        <div className="coco-footer-brand">
          <a className="ghee-brand ghee-header-brand" href="#top">
            <span className="ghee-header-mark" aria-hidden="true" />
            Coco Drink
          </a>
          <p>Coconut water in 250 mL, 500 mL, and 1 L glass bottles.</p>
        </div>
        <div className="coco-footer-links">
          <h2>Explore</h2>
          <nav aria-label="Footer navigation">
            {sections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
            <a href="#shop">Shop</a>
            <a href="#cart">Cart</a>
          </nav>
        </div>
        <div className="coco-footer-contact">
          <h2>Contact us</h2>
          {contactEmail || contactPhone ? (
            <address>
              {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
              {contactPhone && <a href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`}>{contactPhone}</a>}
            </address>
          ) : <p>Business email and phone details are coming soon.</p>}
          <a className="coco-footer-help" href="/ghee/contact">Contact form</a>
        </div>
        <a className="coco-footer-top" href="#top" aria-label="Back to top"><span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}
