# Project plan – Clean Skin Ritual Advisor

## The customer
Customers of Pura Perla (puraperla.mk), mostly women aged 30–65 who like natural, clean cosmetics.
They often ask: "Which products are right for my skin?"
They open the advisor on a phone, so the text is large, the buttons are big and the steps are clear.

## Must-haves
- [x] 16 questions, one at a time, with "Прашање 3 од 16" and a Back button
- [x] A clear message if nothing is picked
- [x] Several answers allowed for the question about skin problems
- [x] Normal skin stops early and gets the Basic routine
- [x] `getFlags()` and `getRoutine()` follow `rules.js` and pass all 14 test cases
- [x] Result cards: photo, name, collection, orientation price, out-of-stock label, link to the shop
- [x] The disclaimer and a "Почни одново" button
- [x] Works at 360 px wide
- [ ] Live on Netlify, linked from the portfolio

## Optional extra
None for now. First the must-haves.

## Design
- Clean and minimalistic, made for the phone first.
- Font: Open Sans. The shop loads it too, and it has Macedonian letters (Poppins does not).
- Colours from the shop: white, dark grey `#232323`, teal `#04626c`, a little gold `#f0a945`.
- Logo and product photos from puraperla.mk, used with the client's permission.

## Wireframe
```
 1. WELCOME               2. QUESTION (x16)         3. RESULT
┌────────────────────┐   ┌────────────────────┐   ┌────────────────────┐
│     PURA PERLA     │   │     PURA PERLA     │   │     PURA PERLA     │
│                    │   │ ━━━━────────────── │   │ Вашата рутина      │
│ Најдете ја         │   │ Прашање 3 од 16    │   │ ┌────────────────┐ │
│ вистинската нега   │   │ Question text?     │   │ │ photo          │ │
│ за вашата кожа     │   │ ┌────────────────┐ │   │ │ name           │ │
│                    │   │ │ answer 1       │ │   │ │ collection     │ │
│ one sentence       │   │ │ answer 2     ✓ │ │   │ │ price, link    │ │
│                    │   │ │ answer 3       │ │   │ └────────────────┘ │
│ [     Започни    ] │   │ └────────────────┘ │   │ (more cards)       │
│                    │   │ Назад   [Продолжи] │   │ disclaimer         │
│                    │   │                    │   │ [  Почни одново  ] │
└────────────────────┘   └────────────────────┘   └────────────────────┘
```
Normal skin goes from question 3 straight to the result.

## Steps
1. Skeleton and welcome screen
2. Question screens
3. `getFlags()`
4. `getRoutine()` and the 14 tests
5. Result screen
6. Polish, README and Netlify
