# Fetchy

[![Verify](https://github.com/zhusupekova/fetchy-delivery/actions/workflows/verify.yml/badge.svg)](https://github.com/zhusupekova/fetchy-delivery/actions/workflows/verify.yml)

[Engineering notes · Courier fees and bundle size](docs/engineering.md) · [Tests](tests/dispatch.test.mjs)

Delivery prototype with a customer checkout, courier dashboard and order tracking.

[Live demo](https://zhusupekova.github.io/Fetchy/) · [Portfolio](https://zhusupekova.github.io/) · [Browser test](tests/preview.test.mjs)

![Fetchy desktop preview](docs/preview.jpg)

## Walkthrough

Switch between the customer storefront and courier views to see the same delivery from both sides. Open the dashboard to inspect the active order and delivery status.

## Code guide

- [Shared application state and role switching](src/App.tsx)
- [Cart and order screens](src/components/OrderAndCartScreens.tsx)
- [Desktop courier queue and status controls](src/components/CourierDashboard.tsx)
- [Mobile courier workflow](src/components/CourierMobileApp.tsx)

## Run the full demo

```sh
docker compose up --build
```

Open [localhost on port 4313](http://127.0.0.1:4313/). Use sample data only. Stop with `docker compose down`.

Open two tabs in the same browser profile. Complete a delivery in the courier dashboard and watch the pending count change in the other tab. This uses browser storage events. It does not sync different devices or resolve simultaneous writes.

![Workflow](docs/diagrams/workflow.png)

[Editable diagram](docs/diagrams/workflow.drawio) · [Build and coverage reports](https://github.com/zhusupekova/fetchy-delivery/actions/workflows/verify.yml)

CI checks the production build, runs tests and starts the Docker stack. The Node coverage report covers modules loaded by Node tests. Chrome behavior is checked separately. A successful main build produces a Pages release artifact.

## Run locally

Use Node.js 24.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by the development server.

The prototype uses sample accounts and orders. No dispatch service or payment account is required.

## Verification

The browser test starts a local preview of the production build and checks a user interaction in Chrome. Install Google Chrome before running it.

```sh
npm run lint
npm run build
npm test
```

The same steps run in [GitHub Actions](.github/workflows/verify.yml).
