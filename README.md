# Pura Perla – Clean Skin Ritual Advisor

A small web app for [puraperla.mk](https://puraperla.mk/), a natural cosmetics brand from Skopje.
The customer answers up to 16 questions about their skin and gets a routine made of real
Pura Perla products, with links to the shop. Made for phones, in Macedonian.

**Live site:** _add the Netlify link here_

## How to open it
Open `app.html` in the browser. There is nothing to install.

## How the routine logic works
1. Every answer is kept in one object, `answers`. It is never saved or sent.
2. If the skin type is normal, the questions stop and the customer gets the Basic routine.
3. `getFlags(answers)` turns the answers into 15 true/false flags, for example `oily` or `under14`.
4. `getRoutine(answers)` takes the first set in `ROUTINE_SETS` where all `needs` flags are true
   and no `mustNot` flag is true. The order matters: set 6 is checked before set 5.
5. If no set fits, the customer gets the Basic routine.

## How to test it
Open the browser console on the page and type `runTests(getRoutine)`.
It should print `14 of 14 tests passed`.

## Files
| File | What it is |
|---|---|
| `app.html` | The page |
| `styles.css` | The design |
| `app.js` | Our code: screens, `getFlags`, `getRoutine`, result |
| `products.js`, `questions.js`, `rules.js` | Client data, not edited |
| `test-cases.js` | 14 test cases for `getRoutine` |
| `data.js` | Sample weather for an optional extra, not used now |
| `images/` | The Pura Perla logo |
| `_redirects` | Tells Netlify to open `app.html` at the main address |
| `plan.md`, `SPEC.md` | The project plan and the specification |

## Good to know
- Prices were copied from puraperla.mk on 2026-12-15 and can be outdated. The app shows them as
  an orientation price ("Ориентациона цена"). The shop page is always right.
- The logo and product photos belong to Pura Perla and are used with the client's permission.
- The font is Open Sans, from Google Fonts.
- The advisor gives general care suggestions, not medical advice.
