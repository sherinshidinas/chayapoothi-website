# Stock photographs

These are **temporary** photographs from Pexels (free Pexels Licence: commercial use allowed, no attribution required). The site labels every one "Stock image" and never presents it as Chayapoothi's own food, stall or people. Replace each one with Chayapoothi's own photograph when it is ready.

## How they were prepared

All of them share one look so they sit together on the page:

- Cropped to 4:5 (portrait) at 1600 × 2000 px, focused on the dish.
- Graded the same way: slightly warmer, slightly less saturated, a little more contrast and a soft dark vignette, to match the low-key, warm, dark-background look of the site.
- Saved as WebP, quality 84. Astro makes smaller sizes from these at build time.

## Credits

| File | Shows | Used for | Photographer | Source |
|---|---|---|---|---|
| samosa.webp | Thin-pastry triangular samosas | Creamy Chicken Samosa | Evan Mahmud Shuvo | https://www.pexels.com/photo/delicious-samosas-on-a-wooden-plate-36170557/ |
| munthiri-kattan.webp | A glass of deep ruby tea | Munthiri Kattan | Doğu Tuncer | https://www.pexels.com/photo/glass-of-turkish-tea-16401751/ |
| kattan-kappi.webp | A small glass of black coffee | Wayanadan Kattan Kappi | Olha Ruskykh | https://www.pexels.com/photo/coffee-in-a-glass-6166818/ |
| milk-tea.webp | A glass of milk tea | Milk Tea | vishranthanadka7 | https://www.pexels.com/photo/authentic-indian-masala-chai-glass-close-up-37186989/ |

## Honest placeholders

No stock photograph accurately shows these, so they show a designed "Our photograph is coming" card instead: **Kalmas**, **Irani Pola** and **Mutta Nirachath**.

## Replacing a photo

1. Put your photograph in `src/assets/menu/` (food) or `src/assets/stall/` (people and the stall).
2. In `src/data/menu.ts` (or `src/data/content.ts`), point `src` at it and delete `stock` and `credit`.
3. Delete the stock file here.
