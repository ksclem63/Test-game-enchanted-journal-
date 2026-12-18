# The Enchanted Journal

A small, browser-based sticker collecting game. Open the journal, explore for
stickers, and fill the matching category pages. Progress is saved in this
browser's local storage.

## Updating the sticker catalog

Edit [`collection-data.js`](./collection-data.js) to add or change categories
and stickers. Each base sticker automatically gets two unique entries:
the regular sticker and its enchanted version. Add each collectible only once;
the game prevents a sticker from being collected more than once.

Each sticker needs a unique `id` and `name`, an `art` symbol from
[`assets/stickers.svg`](./assets/stickers.svg), a `rarity` (`Common`,
`Uncommon`, `Rare`, or `Very rare`), and a short `description`. For a new
illustration, add a matching SVG `<symbol>` to `assets/stickers.svg` and use its
ID in the sticker's `art` field. Keep IDs unique across all categories.

```js
{ id: "bluebell", name: "Bluebell", art: "flower", rarity: "Common",
  description: "A blue bloom hidden in the grass." }
```

The regular and enchanted stickers have separate collection slots. Each can be
found once. Daily discoveries are limited to one per local calendar day.
Collection progress belongs to the current browser and is not synced between
devices.