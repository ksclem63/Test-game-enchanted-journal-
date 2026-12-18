// Add new entries here. Each entry automatically gets a regular and an enchanted sticker.
window.STICKER_CATEGORIES = [
  {
    id: "plants",
    name: "Flowers & Plants",
    description: "Blooms, mushrooms, herbs, and magical seeds.",
    icon: "flower",
    items: [
      { id: "pink-rose", name: "Pink Rose", art: "flower", rarity: "Common", description: "A velvety rose from a sunny garden." },
      { id: "bellflower", name: "Bellflower", art: "flower", rarity: "Common", description: "A tiny bell-shaped bloom." },
      { id: "lavender", name: "Lavender", art: "flower", rarity: "Common", description: "A fragrant sprig in soft purple." },
      { id: "daisy", name: "Daisy", art: "flower", rarity: "Common", description: "A cheerful flower with a golden heart." },
      { id: "tulip", name: "Tulip", art: "flower", rarity: "Common", description: "A bright spring flower." },
      { id: "forget-me-not", name: "Forget-me-not", art: "flower", rarity: "Uncommon", description: "A little blue flower to remember." },
      { id: "bluebell", name: "Bluebell", art: "flower", rarity: "Common", description: "A blue bloom hidden in the grass." },
      { id: "sunflower", name: "Sunflower", art: "flower", rarity: "Uncommon", description: "A golden flower that follows the sun." },
      { id: "clover", name: "Clover", art: "plant", rarity: "Common", description: "A lucky little patch of green." },
      { id: "poppy", name: "Poppy", art: "flower", rarity: "Uncommon", description: "A bright poppy swaying in the breeze." },
      { id: "fairy-mushroom", name: "Fairy Mushroom", art: "mushroom", rarity: "Rare", description: "A spotted mushroom from a fairy ring." },
      { id: "glow-mushroom", name: "Glow Mushroom", art: "mushroom", rarity: "Rare", description: "A mushroom with a gentle midnight glow." },
      { id: "potted-plant", name: "Tiny Potted Plant", art: "plant", rarity: "Common", description: "A sprout growing in a little pot." },
      { id: "magic-seed", name: "Magical Seed", art: "plant", rarity: "Very rare", description: "A seed that hums with possibility." }
    ]
  },
  {
    id: "critters",
    name: "Little Critters",
    description: "Woodland animals and tiny winged friends.",
    icon: "bunny",
    items: [
      { id: "bunny", name: "Bunny", art: "bunny", rarity: "Common", description: "A soft-eared friend from the meadow." },
      { id: "bee", name: "Bee", art: "bee", rarity: "Common", description: "A busy bee collecting spring pollen." },
      { id: "butterfly", name: "Butterfly", art: "butterfly", rarity: "Uncommon", description: "A colorful visitor with fluttery wings." },
      { id: "ladybug", name: "Ladybug", art: "ladybug", rarity: "Common", description: "A lucky little garden helper." },
      { id: "hedgehog", name: "Hedgehog", art: "hedgehog", rarity: "Uncommon", description: "A shy friend with a prickly coat." },
      { id: "fox", name: "Fox", art: "fox", rarity: "Rare", description: "A clever fox from the russet woods." },
      { id: "deer", name: "Deer", art: "deer", rarity: "Uncommon", description: "A gentle visitor from the forest." },
      { id: "frog", name: "Frog", art: "frog", rarity: "Common", description: "A cheerful frog beside the pond." },
      { id: "mouse", name: "Mouse", art: "mouse", rarity: "Common", description: "A tiny mouse with bright curious eyes." },
      { id: "squirrel", name: "Squirrel", art: "squirrel", rarity: "Common", description: "A nimble squirrel with an acorn stash." },
      { id: "snail", name: "Snail", art: "snail", rarity: "Common", description: "A slow-and-steady garden explorer." },
      { id: "bird", name: "Songbird", art: "bird", rarity: "Common", description: "A little bird with a happy song." },
      { id: "raccoon", name: "Raccoon", art: "raccoon", rarity: "Rare", description: "A masked night wanderer." },
      { id: "bear", name: "Little Bear", art: "bear", rarity: "Rare", description: "A friendly bear from a quiet den." },
      { id: "moth", name: "Moth", art: "moth", rarity: "Uncommon", description: "A moonlit moth with velvet wings." }
    ]
  },
  {
    id: "accessories",
    name: "Clothing & Accessories",
    description: "Pretty clothes, ribbons, and keepsakes to wear.",
    icon: "bow",
    items: [
      { id: "hair-bow", name: "Hair Bow", art: "bow", rarity: "Common", description: "A soft bow tied with a little ribbon." },
      { id: "flower-crown", name: "Flower Crown", art: "crown", rarity: "Uncommon", description: "A crown woven from tiny blossoms." },
      { id: "pretty-dress", name: "Pretty Dress", art: "dress", rarity: "Uncommon", description: "A twirly dress for a garden party." },
      { id: "cardigan", name: "Cardigan", art: "dress", rarity: "Common", description: "A cozy cardigan for cool evenings." },
      { id: "bonnet", name: "Bonnet", art: "hat", rarity: "Common", description: "A sweet bonnet with a ribbon tie." },
      { id: "little-shoes", name: "Little Shoes", art: "shoes", rarity: "Common", description: "A pair of tiny polished shoes." },
      { id: "handbag", name: "Handbag", art: "handbag", rarity: "Uncommon", description: "A little bag for treasured finds." },
      { id: "ribbon", name: "Ribbon", art: "bow", rarity: "Common", description: "A flowing ribbon in a lovely color." },
      { id: "necklace", name: "Necklace", art: "jewelry", rarity: "Uncommon", description: "A delicate necklace with a tiny charm." },
      { id: "earrings", name: "Earrings", art: "jewelry", rarity: "Uncommon", description: "A matching pair of sparkling earrings." },
      { id: "pocket-watch", name: "Pocket Watch", art: "watch", rarity: "Rare", description: "A little watch that keeps woodland time." },
      { id: "tiny-clock", name: "Tiny Clock", art: "watch", rarity: "Rare", description: "A miniature clock with golden hands." },
      { id: "key", name: "Old Key", art: "key", rarity: "Rare", description: "An old key that might open a secret door." },
      { id: "locket", name: "Locket", art: "jewelry", rarity: "Rare", description: "A locket for a very special memory." },
      { id: "friendship-bracelet", name: "Friendship Bracelet", art: "jewelry", rarity: "Uncommon", description: "A woven bracelet from a kind friend." }
    ]
  },
  {
    id: "treasures",
    name: "Treasures & Curiosities",
    description: "Shiny stones, curious objects, and little keepsakes.",
    icon: "crystal",
    items: [
      { id: "crystal", name: "Crystal", art: "crystal", rarity: "Uncommon", description: "A clear crystal with a rosy shimmer." },
      { id: "gemstone", name: "Gemstone", art: "gem", rarity: "Rare", description: "A polished gem found beneath the roots." },
      { id: "pearl", name: "Pearl", art: "pearl", rarity: "Rare", description: "A moon-bright pearl from the pond." },
      { id: "seashell", name: "Seashell", art: "shell", rarity: "Common", description: "A little shell carried from far away." },
      { id: "feather", name: "Feather", art: "feather", rarity: "Common", description: "A soft feather from a passing bird." },
      { id: "acorn", name: "Acorn", art: "acorn", rarity: "Common", description: "A tiny treasure from an old oak." },
      { id: "tiny-bottle", name: "Tiny Bottle", art: "bottle", rarity: "Uncommon", description: "A little glass bottle with a cork stopper." },
      { id: "glass-marble", name: "Glass Marble", art: "pearl", rarity: "Common", description: "A smooth marble that catches the light." },
      { id: "little-bell", name: "Little Bell", art: "bell", rarity: "Uncommon", description: "A tiny bell with a bright, clear ring." },
      { id: "star-charm", name: "Star Charm", art: "star", rarity: "Rare", description: "A star-shaped charm for a lucky day." },
      { id: "fairy-dust-jar", name: "Fairy Dust Jar", art: "bottle", rarity: "Very rare", description: "A sealed jar of sparkling fairy dust." },
      { id: "pressed-flower", name: "Pressed Flower", art: "flower", rarity: "Uncommon", description: "A bloom carefully saved between pages." },
      { id: "antique-key", name: "Antique Key", art: "key", rarity: "Rare", description: "A curious old key with an ornate bow." }
    ]
  },
  {
    id: "scenery",
    name: "Backgrounds & Scenery",
    description: "Lovely places to make your journal feel like home.",
    icon: "scenery",
    items: [
      { id: "lavender-meadow", name: "Lavender Meadow", art: "scenery", rarity: "Uncommon", description: "A quiet meadow washed in lavender." },
      { id: "mushroom-forest", name: "Mushroom Forest", art: "scenery", rarity: "Rare", description: "A shady forest of towering mushrooms." },
      { id: "butterfly-garden", name: "Butterfly Garden", art: "scenery", rarity: "Uncommon", description: "A sunny garden full of fluttering wings." },
      { id: "moonlit-pond", name: "Moonlit Pond", art: "scenery", rarity: "Rare", description: "A silver pond beneath the evening sky." },
      { id: "flower-cottage", name: "Flower Cottage", art: "scenery", rarity: "Rare", description: "A cozy cottage tucked among the blooms." },
      { id: "enchanted-greenhouse", name: "Enchanted Greenhouse", art: "scenery", rarity: "Very rare", description: "A glasshouse where magical plants grow." },
      { id: "cherry-grove", name: "Cherry Blossom Grove", art: "scenery", rarity: "Uncommon", description: "A grove beneath a shower of blossoms." },
      { id: "fairy-village", name: "Secret Fairy Village", art: "scenery", rarity: "Very rare", description: "A hidden village in the heart of the woods." },
      { id: "crystal-cave", name: "Crystal Cave", art: "scenery", rarity: "Very rare", description: "A quiet cave filled with glowing crystals." },
      { id: "autumn-woodland", name: "Autumn Woodland", art: "scenery", rarity: "Uncommon", description: "A woodland carpeted with copper leaves." },
      { id: "snowy-garden", name: "Snowy Garden", art: "scenery", rarity: "Rare", description: "A peaceful garden under soft snow." },
      { id: "starry-garden", name: "Starry Night Garden", art: "scenery", rarity: "Very rare", description: "A secret garden beneath a sky of stars." }
    ]
  }
];
