# Fetchy · One fee across two courier interfaces

The active order included the vehicle multiplier. The order list used a flat percentage. A courier could see different amounts for the same delivery.

## One pricing decision

[The dispatch module](../src/components/courier/dispatch.ts) selects the active order and calculates its fee. Both the queue and the active card apply 8% of the basket, adjust for the vehicle, round to whole som and enforce a 150 som minimum.

| Basket | Walking | Bicycle | Car |
| --- | ---: | ---: | ---: |
| 100 som | 150 | 150 | 150 |
| 5,000 som | 360 | 400 | 460 |

A missing basket means a simulated offer. A zero-value basket is a real input and follows the minimum rule.

## Smaller entry point

[The app](../src/App.tsx) loads each courier workspace on demand. The [ten views](../src/components/courier) separate navigation, shift activity, order history, income, maps and support from the parent controllers. Both layouts use the same browser storage keys.

In two local Vite production builds with the same dependencies, the main JavaScript file went from 634.07 to 539.41 kB before compression (176.42 to 156.39 kB gzip). Courier code still transfers when that workspace opens. This measures initial bundle size, not page load time.

## Reproduce it

```sh
npm ci
npm run build
npm test
```

[Rule tests](../tests/dispatch.test.mjs) check fees, queue selection and payout eligibility. [The Chrome test](../tests/preview.test.mjs) completes the seeded delivery, accepts and completes a second offer, reloads and checks both layouts for the same 1,992 som total.

This is a browser prototype. Local state demonstrates continuity on one device. A second tab receives order updates via storage events. It cannot settle real payouts or synchronize across devices.
