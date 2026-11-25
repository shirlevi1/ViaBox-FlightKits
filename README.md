# ViaBox — Travel-Inspired E-Commerce Platform

ViaBox is a full-stack storefront for destination-themed flight kits. The concept brings a trip home through a box inspired by the flavors, sounds, and culture of a destination.

## Screenshots

Select any screenshot to view it at full size.

| Destination gallery | Flight-kit catalog |
| :---: | :---: |
| [![ViaBox homepage with nine destination photos labeled in Hebrew](docs/Screenshot%202026-11-25%20180506.png)](docs/Screenshot%202026-11-25%20180506.png)<br>Responsive gallery with Hebrew destination labels. | [![Flight-kit catalog showing a region filter, sample prices, and product cards](docs/Screenshot%202026-11-25%20180522.png)](docs/Screenshot%202026-11-25%20180522.png)<br>Browse kits by region and compare sample prices. |
| **Product details** | **Shopping cart** |
| [![Japan flight-kit dialog with a product image, description, sample price, and Add to Cart button](docs/Screenshot%202026-11-25%20180541.png)](docs/Screenshot%202026-11-25%20180541.png)<br>Japan kit details and the Add to Cart action. | [![Right-side shopping cart drawer showing quantity controls and a subtotal](docs/Screenshot%202026-11-25%20180532.png)](docs/Screenshot%202026-11-25%20180532.png)<br>Right-side cart drawer with quantity controls and a subtotal. |

## Overview

I built the React storefront and Express API to demonstrate the path from discovering a destination to building a cart. Visitors browse the gallery, filter the catalog by region, open a kit’s details, and adjust their cart in a Hebrew right-to-left interface. The local portfolio demo ships with nine sample kits and starts without a database.

## Features

- Responsive destination gallery and flight-kit catalog with region filtering in demo mode.
- Product detail dialogs with images, descriptions, sample prices in ILS, and shareable demo links such as `/?kit=demo-japan`.
- RTL shopping cart with quantity editing, item removal, item counts, line totals, and a running subtotal.
- Keyboard-operable product and cart dialogs with Escape-to-close and focus restoration.
- Explicit demo mode with sample inventory and disabled checkout.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router 7, JavaScript, CSS, and Create React App (`react-scripts`) |
| Backend | Node.js, Express 4, and a JSON REST API |
| Original persistence | MongoDB with Mongoose 8 |
| Icons | Phosphor React and React Icons |

## Architecture

The original data flow was **React → Express REST API → MongoDB**. In the database-backed path, Mongoose reads items and persists orders when `MONGODB_URI` is configured.

The local demo uses the same frontend and Express server. With `DEMO_MODE=true`, the server skips the MongoDB connection and serves records from [the bundled demo catalog](data/demoCatalog.js). The React development server proxies API requests to Express. The frontend reads the API’s `X-ViaBox-Demo` header to label the storefront and disable checkout.

| Endpoint | Demo behavior |
| --- | --- |
| `GET /items` | Returns all nine sample kits. |
| `GET /items/:id` | Returns a matching kit or HTTP `404` for an unknown ID. |
| `POST /orders` | Rejects order creation with HTTP `403`. |

## Local Setup

Use Node.js and npm. This setup was verified with Node.js 24 and npm 11. Both apps use the root [package.json](package.json), so install dependencies once from the repository root.

```powershell
npm.cmd ci
```

**Terminal 1 — Express API**

From the repository root, enable demo mode and start the API on port `5001`.

```powershell
$env:DEMO_MODE = 'true'
npm.cmd run start:api
```

**Terminal 2 — React frontend**

From the same directory, start the frontend on port `3001`.

```powershell
$env:HOST = '127.0.0.1'
$env:PORT = '3001'
$env:DANGEROUSLY_DISABLE_HOST_CHECK = 'true'
npm.cmd start
```

Keep `HOST` set to `127.0.0.1` when using this Create React App workaround for the development proxy. In Bash or Zsh, set the same environment variables with `export` and use `npm` in place of `npm.cmd`.

Open the [local storefront](http://127.0.0.1:3001) or check the [local catalog API](http://127.0.0.1:5001/items). To compile an optimized frontend build, run `npm.cmd run build` from the repository root.

## Demo Limitations

- The nine products and their prices are portfolio samples. The historical catalog is unavailable in the demo.
- Checkout, payment processing, and order creation are disabled in demo mode.
- Demo cart state is kept in memory and resets on a full page reload.
- The demo runs without a MongoDB instance, hosted connection, or database credentials.

## Engineering Highlights

- Separated the storefront into a shared React layout, catalog, product dialog, and cart drawer. Both the card and detail view update the same cart state.
- Used responsive RTL layouts and native HTML dialogs for keyboard focus and modal behavior.
- Kept catalog responses compatible across the demo and database-backed paths, with an explicit environment switch and an API-side guard against demo orders.
