# FORMA — Ecommerce Training Website

A responsive, fictional ecommerce website for **Digital Measurement & Tracking with Google Tag Manager** (Ibn Sina course). It is deliberately a **tracking-free baseline** so GTM, GA4, ecommerce data-layer events, marketing tags, and Consent Mode can be implemented **during the lessons**, not before them.

**Status:** Working training-store implementation; automated functional checks passed. Final instructor visual sign-off and live browser testing are still required.

## 1. Quick start

No dependencies, paid services, databases, accounts, or build commands are required. Use Python's built-in web server from the unzipped folder:

```sh
cd forma-training-store
python -m http.server 8000
```

Open `http://localhost:8000/index.html` in Chrome. On Windows, `py -m http.server 8000` may be used if `python` is not in `PATH`.

You can also open `index.html` directly, but a local HTTP server is recommended for consistent browser storage behavior and later GTM preview/testing. Upload the folder to any simple static host when a public URL is needed. No hosting account or fee is necessary to run the store locally.

## 2. What works

- Home page with hero promotion, curated product collections, product cards, featured picks, and editorial modules.
- Category landing pages, category-specific listings and a full product listing with filters and sorting.
- Product detail pages with a gallery, stock state, quantity controls, related products, and wishlist actions.
- Search, cart quantity updates, removal, coupon codes and totals.
- Checkout stages on separate URLs: start checkout, shipping details, payment method, review, confirmation.
- Local signup, login, guest checkout, demo learner login, account page and order history.
- Simulated refund, shipping policy, contact form, newsletter, blog article, video, outbound link, and downloadable checklist.
- Local demo data reset control on Privacy and in the footer.
- Accessible responsive layout, based on the course's **navy / teal / white** palette and **Calibri / Aptos**-style typography.

### Main page URLs

| Journey | URL |
|---|---|
| Home | `index.html` |
| All categories | `categories.html` |
| Category / category-specific PLP | `category.html?id=tech` |
| Storewide PLP | `shop.html` |
| PDP | `product.html?id=AUD-101` |
| Search | `search.html?q=headphones` |
| Wishlist | `wishlist.html` |
| Cart | `cart.html` |
| Begin checkout | `checkout.html` |
| Shipping information | `shipping.html` |
| Payment information | `payment.html` |
| Review & submit order | `review.html` |
| Order confirmation | `confirmation.html?id=<generated-order-id>` |
| Signup / Login / Account | `signup.html` / `login.html` / `account.html` |
| Order history / refund | `orders.html` |
| Blog / article | `blog.html` / `article.html?id=slow-living` |
| Contact / lead form | `contact.html` |
| Shipping & returns | `shipping-returns.html` |
| Privacy and demo reset | `privacy.html` |
| Brand story | `about.html` |

### Sample data and testing flows

- **16 products** across four categories, each with a stable SKU (`AUD-101`, `BAG-301`, etc.). One item is intentionally out of stock.
- Coupon **`WELCOME10`** gives 10% off (capped at $40). **`SAVE20`** gives 20% off orders with subtotal at least $150.
- Standard shipping: $8, free when discounted subtotal is at least $120. Express: $16. Demo tax: 8%.
- Demo login button uses fictional user `learner@example.test`. Signup accounts use **browser-local demo-only information**; never enter a real password or real personal details.
- No real credit card numbers are requested. Choose *Demo Card*, *Demo Wallet*, or *Cash on Delivery (simulated)*.
- Click **Place simulated order** on the review page to receive a unique order number. Visit **My Orders** to try a refund.
- Test contact form with fictional details and at least ten characters in the message.

## 3. Tracking-free guarantee (important)

The supplied code **does not include**:

- Google Tag Manager container snippets or install instructions embedded in the site.
- Google tags, GA4 scripts, Ads or Meta pixels.
- `dataLayer` initialization or any `dataLayer.push()` calls.
- Preconfigured ecommerce events (`view_item_list`, `add_to_cart`, `purchase`, etc.).
- Tracking-specific global objects or debug-event capture.
- Consent Mode configuration, consent signaling or a consent banner.

The store **does** expose realistic business behavior and data in its own application logic. The instructor can teach students to add tracking deliberately, beginning with GTM installation and a measurement plan. Implement consent controls and privacy-compliant behavior during the relevant lessons, before enabling optional tags on any public deployment.

### Where to edit later (instructor reference only)

- `app.js`: product catalog, state management, marketing promotion display and storefront actions.
- `styles.css`: responsive design and visual components.
- `*.html`: one HTML entry point per page, ideal for a demonstrable GTM snippet added later.
- `assets/`: local brand favicon, graceful image fallback and downloadable text checklist.
- `tests/verify-store.js`: functional regression checks.

Examples of business actions available **for future** student-developed measurement: `renderHome`, `listPage`, `renderProduct`, `addCart`, `removeCart`, `renderCart`, `renderCheckout`, `renderShipping`, `renderPayment`, `createOrder`, `renderConfirmation`, `doRefund`, `renderContact`, and `renderArticle`.

## 4. Photography and video

The product, hero, collection, and editorial photography links point to real images hosted by **Unsplash**. Photos are loaded from Unsplash dynamically and **require internet access**; the site displays a local branded fallback if one fails to load. Before final course distribution, review all imagery in an internet-connected browser and replace any mismatched product photo or dead link. See https://unsplash.com/license for the terms applicable to Unsplash photos. The blog's short flower clip is served from MDN's public CC0 sample video endpoint.

This package contains source code and an SVG fallback, not copies of the Unsplash photos or video. Actual external image/video availability could not be tested in the restricted production environment.

## 5. Testing and known limitations

Run:

```sh
node tests/verify-store.js
```

The test suite checks page rendering, cart/coupon handling, the four-stage checkout, order creation, refund, contact confirmation, and absence of preinstalled tracking. A full interactive browser test on a network-connected local host remains recommended before instructor approval; automated screenshot capture in this production environment was restricted from accessing local webpages and external imagery.

**Technical boundaries:** This is a static-site training simulation, not a production ecommerce backend. Local Storage is browser-specific and can be reset; fictional accounts are not secure authentication; no emails are sent; no payments are taken; stock is illustrative, not server-enforced; no real orders or deliveries exist. Do not use real customer information, personal passwords, card numbers, or production measurement credentials in this demonstration.

## 6. Course alignment

The website supports the approved ecommerce exercises, plus content-publisher and lead-generation actions without creating separate paid training environments. Students can inspect the DOM and JavaScript, draft a measurement plan, install GTM from scratch, construct an ecommerce data layer, implement ecommerce/marketing events, and debug their results. The initial code intentionally contains none of those measurement integrations.
