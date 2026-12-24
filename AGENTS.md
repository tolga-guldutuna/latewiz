# LateWiz fork instructions

- This is a fork of `zernio-dev/latewiz` under the MIT license. Keep the license and the upstream credit. Keep fork-only changes small so that upstream updates merge easily.
- Checks: `npm run lint`, `npx tsc --noEmit`, `npm test` and `npm run build`. The tests need Node.js 22.18 or newer.
- Tests must not call the Zernio API or use a real key. The build does not need a key.
