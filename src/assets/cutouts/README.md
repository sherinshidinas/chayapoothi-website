# Snack cut-outs

Single snacks cut out of the menu photographs, on a transparent background, for the
homepage menu (the plate that follows the row under the pointer) and the tea room. Made with the open-source background remover `rembg` (SAM and
ISNet models), then trimmed and saved as WebP.

| File | Cut from | Source |
|---|---|---|
| samosa.webp | `src/assets/stock/samosa.webp` | Stock photograph (see `src/assets/stock/README.md`) |
| chicken-roll.webp | `src/assets/menu/single/chicken-roll.webp` (turned to a diagonal) | Our own photograph |
| cutlet.webp | `src/assets/menu/single/cutlet.webp` | Our own photograph |
| milk-tea.webp | `src/assets/stock/milk-tea.webp` | Stock photograph |
| munthiri-kattan.webp | `src/assets/stock/munthiri-kattan.webp` | Stock photograph |
| kattan-kappi.webp | `src/assets/stock/kattan-kappi.webp` | Stock photograph |
| kallumakkaya.webp | `src/assets/menu/kallumakkaya-pan.webp` | Our own photograph |
| irachi-pathil.webp | `src/assets/menu/single/irachi-pathil.webp` (one slice) | Our own photograph |
| unnakkaya.webp | `src/assets/menu/single/unnakkaya.webp` (turned to a diagonal) | Our own photograph |
| chicken-ada.webp | `src/assets/menu/single/chicken-ada.webp` (the front piece of the pile) | Our own photograph |
| chemmeen-unda.webp | `src/assets/menu/single/chemmeen-unda.webp` | Our own photograph |

Stock-made cut-outs carry a small "Stock image" note on the plate. When there is a good photograph of our own snack, cut it out
the same way, replace the file, and set `stock: false` for it in `home.menu.cutouts`
(`src/data/content.ts`).
