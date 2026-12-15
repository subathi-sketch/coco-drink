"use client";

import { useEffect, useState } from "react";

import { options, rupees } from "./coco-products";

const cartKey = "coco-drink-cart";

export default function CocoShop() {
  const [selectedSize, setSelectedSize] = useState(options[0]);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState("");
  const [reviewing, setReviewing] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(cartKey) ?? "{}");
      const restored: Record<number, number> = {};
      for (const { volume } of options) {
        const quantity = saved?.[volume];
        if (Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
          restored[volume] = quantity;
        }
      }
      setCart(restored);
    } catch {
      // The cart still works when browser storage is unavailable.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch {
      // Changes remain available for this visit when browser storage is unavailable.
    }
  }, [cart, loaded]);

  const items = options.filter(({ volume }) => cart[volume] > 0);
  const count = items.reduce((sum, { volume }) => sum + cart[volume], 0);
  const totalVolume = items.reduce((sum, { volume }) => sum + volume * cart[volume], 0);
  const total = items.reduce((sum, { volume, price }) => sum + price * cart[volume], 0);

  const changeQuantity = (volume: number, change: number) => {
    setCart((current) => ({
      ...current,
      [volume]: Math.max(0, Math.min(99, (current[volume] ?? 0) + change)),
    }));
    setReviewing(false);
    setNotice(change > 0 ? `Added a ${volume} mL bottle.` : `Removed a ${volume} mL bottle.`);
  };

  return (
    <div className="coco-store">
    <section className="coco-shop" id="shop" aria-labelledby="coco-shop-title">
      <div>
        <h2 id="coco-shop-title">Shop Coco Drink</h2>
        <p>Choose a bottle size, add it to your cart, then review your order.</p>
        <p className="coco-shop-note">Sample sizes and prices. Checkout is a preview.</p>
        <ul className="coco-shop-options">
          {options.map((size) => {
            const { volume, price } = size;
            return (
            <li key={volume}>
              <h3><button className="coco-size-option" type="button" aria-pressed={selectedSize.volume === volume} aria-controls="coco-size-preview" onClick={() => setSelectedSize(size)}>
                {volume === 1000 ? "1,000 mL (1 L)" : `${volume} mL`}
              </button></h3>
              <span>{rupees.format(price)} per bottle</span>
              <button type="button" disabled={cart[volume] >= 99} aria-label={`Add ${volume} mL bottle to cart`} onClick={() => changeQuantity(volume, 1)}>
                Add to cart
              </button>
            </li>
            );
          })}
        </ul>
        <p className="coco-shop-notice" role="status">{notice}</p>
        <a className="coco-view-cart" href="#cart">View cart ({count}) ↓</a>
      </div>
        <div className="coco-size-preview" id="coco-size-preview" data-volume={selectedSize.volume}>
          <div className="coco-preview-stage" aria-hidden="true">
            <div className="coco-preview-bottle"><span>Coco Drink</span></div>
          </div>
          <div className="coco-preview-details">
            <div aria-live="polite">
              <h3>{selectedSize.volume === 1000 ? "1,000 mL (1 L)" : `${selectedSize.volume} mL`} bottle</h3>
              <p>{rupees.format(selectedSize.price)} per bottle</p>
              <p className="coco-shop-note">{selectedSize.description}</p>
            </div>
            <button type="button" disabled={cart[selectedSize.volume] >= 99} onClick={() => changeQuantity(selectedSize.volume, 1)}>
              Add selected size
            </button>
          </div>
        </div>
    </section>
    <section className="coco-cart-section" id="cart" aria-labelledby="coco-cart-title">
      <div className="coco-cart-layout">
        <div className="coco-cart">
          <h2 id="coco-cart-title">Your cart</h2>
          <p>Adjust quantities before reviewing your order.</p>
          {items.length ? (
            <ul>
              {items.map(({ volume, price }) => (
                <li key={volume}>
                  <div className="coco-cart-product">
                    <span className="coco-cart-thumbnail" aria-hidden="true" />
                    <div><strong>Coco Drink · {volume.toLocaleString("en-IN")} mL</strong><br /><small>{rupees.format(price)} per bottle</small></div>
                  </div>
                  <div className="coco-cart-quantity">
                    <button type="button" aria-label={`Remove one ${volume} mL bottle`} onClick={() => changeQuantity(volume, -1)}>−</button>
                    <span>{cart[volume]}</span>
                    <button type="button" disabled={cart[volume] >= 99} aria-label={`Add one ${volume} mL bottle`} onClick={() => changeQuantity(volume, 1)}>+</button>
                  </div>
                  <strong>{rupees.format(price * cart[volume])}</strong>
                </li>
              ))}
            </ul>
          ) : <p>Your cart is empty. Choose a bottle size to get started.</p>}
          <a className="coco-view-cart" href="#shop">Continue shopping ↑</a>
        </div>
        <div className="coco-cart-summary">
          <h3>Order summary</h3>
          <dl>
            <div><dt>Bottles</dt><dd>{count}</dd></div>
            <div><dt>Total volume</dt><dd>{totalVolume.toLocaleString("en-IN")} mL</dd></div>
            <div className="coco-cart-total"><dt>Subtotal</dt><dd>{rupees.format(total)}</dd></div>
          </dl>
          <button type="button" disabled={!count} aria-expanded={reviewing && count > 0} onClick={() => setReviewing((current) => !current)}>
            {reviewing ? "Edit cart" : "Review order"}
          </button>
          <p>Sample prices. Live checkout and payment are unavailable.</p>
          {reviewing && count > 0 && <p role="status">Order preview · {count} {count === 1 ? "bottle" : "bottles"} · {rupees.format(total)}</p>}
        </div>
      </div>
    </section>
    </div>
  );
}
