# Sticketa

Front end of Sticketa, a shop for custom stickers and labels: choose a shape, size and quantity and see the price straight away, then go through the cart, checkout and customer profile.

**Live shop:** https://sticketa.cz (runs on a separate .NET back end built on the HTML templates from this repository)
**Nuxt version:** https://sticketa.netlify.app

![Sticketa homepage](docs/preview.webp)

## Repository

| Path | Contents |
| --- | --- |
| `sticketa-html/` | Static HTML, CSS and JavaScript templates of every page, used by the production shop. |
| `sticketa-vue/` | The same front end as a Nuxt app. |
| `netlify.toml` | Builds the Nuxt app and publishes it together with the HTML templates (under `/html`). |

## Stack

HTML, CSS and JavaScript templates; Nuxt 4 (Vue 3, TypeScript, SCSS). Deployed on Netlify.

## What's inside

- Quantity picker with tiered prices and discounts, a custom amount with validation and a limit for online orders (`sticketa-vue/app/components/Quantity.vue`).
- Product detail, cart, checkout, order confirmation, order detail and customer profile pages in both versions.
- In the Nuxt version the cart starts with sample items (`sticketa-vue/app/composables/useCart.ts`). There is no back end in this repository.

## Run locally

```bash
cd sticketa-vue
yarn install
yarn dev        # development server on http://localhost:3000
yarn generate   # static build
```

The HTML templates open directly in a browser (`sticketa-html/homepage.html`).

---

© Dominik Hruška. All rights reserved. The Sticketa brand, copy and images belong to their owners.
