# The Enchanted Journal

A small, browser-based sticker collecting game. Open the journal, explore for
stickers, and fill the matching category pages. Progress is saved in this
browser's local storage.

## Updating the sticker catalog

Edit [`collection-data.js`](./collection-data.js) to add or change categories
and stickers. Each base sticker automatically gets two unique entries:
the normal sticker and its magical version. Add each collectible only once;
the game prevents a sticker from being collected more than once.

Each sticker needs a unique `id` and `name`, an `art` ID from
[`sticker-art.js`](./sticker-art.js), a `rarity` (`Common`, `Uncommon`, `Rare`,
or `Very rare`), and both a normal `description` and a `magicalDescription`.
For a new illustration, add a matching drawing entry to `sticker-art.js` and
use its ID in the sticker's `art` field. Keep IDs unique across all categories.

```js
{ id: "bluebell", name: "Bluebells", art: "flower", rarity: "Common",
  description: "A small bunch of drooping blue flowers.",
  magicalDescription: "Glowing bluebells with tiny star-shaped sparkles." }
```

The normal and magical stickers have separate collection slots. Each can be
found once. Daily discoveries are limited to one per local calendar day.
Collection progress belongs to the current browser and is not synced between
devices.