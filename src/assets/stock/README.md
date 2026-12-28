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
| unnakkaya.webp | Unnakkaya on a banana leaf | Not used (replaced by our own photo) | Saveurs Secretes | https://www.pexels.com/photo/food-on-plate-with-banana-leaf-7394818/ |
| chicken-roll.webp | Crumbed fried rolls, one cut open | Not used (replaced by our own photo) | Tuti Isnawati | https://www.pexels.com/photo/crispy-fried-spring-rolls-on-wooden-plate-41551901/ |
| cutlet.webp | Round crumbed cutlets | Not used (replaced by our own photo) | Saveurs Secretes | https://www.pexels.com/photo/9557673/ |
| samosa.webp | Thin-pastry triangular samosas | Creamy Chicken Samosa | Evan Mahmud Shuvo | https://www.pexels.com/photo/delicious-samosas-on-a-wooden-plate-36170557/ |
| chicken-ada.webp | Crimped half-moon fried pastries | Not used (replaced by our own photo) | Saveurs Secretes | https://www.pexels.com/photo/curry-puff-on-ceramic-plate-7751646/ |
| chemmeen-unda.webp | Crumbed fried prawn balls | Not used (replaced by our own photo) | Shameel Mukkath | https://www.pexels.com/photo/a-plate-with-some-fried-fish-and-vegetables-17598325/ |
| munthiri-kattan.webp | A glass of deep ruby tea | Munthiri Kattan | Doğu Tuncer | https://www.pexels.com/photo/glass-of-turkish-tea-16401751/ |
| kattan-kappi.webp | A small glass of black coffee | Wayanadan Kattan Kappi | Olha Ruskykh | https://www.pexels.com/photo/coffee-in-a-glass-6166818/ |
| milk-tea.webp | A glass of milk tea | Milk Tea | vishranthanadka7 | https://www.pexels.com/photo/authentic-indian-masala-chai-glass-close-up-37186989/ |
| chai-pour.webp | Tea pulled between cups over a stove | Homepage hero (mood) | Preyansh Patel | https://www.pexels.com/photo/street-vendor-preparing-traditional-chai-tea-37867755/ |
| tea-time-spread.webp | A plate of Kerala tea-time snacks | Not used (shows snacks we do not sell; the empty order page is now an empty plate) | Saveurs Secretes | https://www.pexels.com/photo/cooked-food-on-stainless-bowl-13220344/ |
| ../places/kochi.webp | Chinese fishing nets, Kochi | About page, "Based in" | Sruthik Koneti | https://www.pexels.com/photo/chinese-fishing-nets-at-sunset-in-kochi-india-40063712/ |
| ../places/wayanad.webp | Misty ridges in Wayanad | About page, "Rooted in" | Muhammed Shasal A V | https://www.pexels.com/photo/sun-setting-on-horizon-in-mountains-landscape-16725257/ |

## Honest placeholders

No stock photograph accurately shows these, so they show a designed "Our photograph is coming" card instead: **Kalmas**, **Irani Pola** and **Mutta Nirachath**.

## Replacing a photo

1. Put your photograph in `src/assets/menu/` (food) or `src/assets/stall/` (people and the stall).
2. In `src/data/menu.ts` (or `src/data/content.ts`), point `src` at it and delete `stock` and `credit`.
3. Delete the stock file here.
