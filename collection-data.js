// Add each original design once. The game creates its normal and magical versions.
window.STICKER_CATEGORIES = [
  {
    id: "plants",
    name: "Flowers & Plants",
    description: "Blooms, mushrooms, herbs, and magical seeds.",
    icon: "pink-rose",
    items: [
      { id: "pink-rose", name: "Pink roses", art: "pink-rose", rarity: "Common", description: "A tiny pink rose with soft green leaves.", magicalDescription: "A glowing pink rose with golden sparkles around its petals." },
      { id: "bellflower", name: "Bellflowers", art: "bellflower", rarity: "Common", description: "A little cluster of purple bell-shaped flowers.", magicalDescription: "Shimmering purple bells with tiny floating stars." },
      { id: "lavender", name: "Lavender", art: "lavender", rarity: "Common", description: "A small bundle of lavender with green stems.", magicalDescription: "Glowing lavender sprigs with soft purple glitter." },
      { id: "daisy", name: "Daisies", art: "daisy", rarity: "Common", description: "A white daisy with a sunny yellow center.", magicalDescription: "A sparkling daisy with a glowing golden center." },
      { id: "tulip", name: "Tulips", art: "tulip", rarity: "Common", description: "A simple pastel tulip with two leaves.", magicalDescription: "A shiny tulip with a gentle magical glow." },
      { id: "forget-me-not", name: "Forget-me-nots", art: "forget-me-not", rarity: "Uncommon", description: "Tiny blue flowers grouped together.", magicalDescription: "Little blue flowers surrounded by twinkling lights." },
      { id: "bluebell", name: "Bluebells", art: "bluebell", rarity: "Common", description: "A small bunch of drooping blue flowers.", magicalDescription: "Glowing bluebells with tiny star-shaped sparkles." },
      { id: "sunflower", name: "Sunflowers", art: "sunflower", rarity: "Uncommon", description: "A cheerful yellow sunflower with green leaves.", magicalDescription: "A golden sunflower with a bright, sunny shimmer." },
      { id: "clover", name: "Clover", art: "clover", rarity: "Common", description: "A little green four-leaf clover.", magicalDescription: "A lucky clover with glowing edges and golden sparkles." },
      { id: "poppy", name: "Poppies", art: "poppy", rarity: "Uncommon", description: "A small red poppy with a dark center.", magicalDescription: "A bright red poppy with shimmering petals." },
      { id: "fairy-mushroom", name: "Fairy mushrooms", art: "fairy-mushroom", rarity: "Rare", description: "A tiny mushroom with a pastel spotted cap.", magicalDescription: "A magical mushroom with glowing spots and sparkles." },
      { id: "glow-mushroom", name: "Glow mushrooms", art: "glow-mushroom", rarity: "Rare", description: "A little mushroom with a softly colored cap.", magicalDescription: "A mushroom shining with a dreamy blue-purple glow." },
      { id: "potted-plant", name: "Tiny potted plants", art: "potted-plant", rarity: "Common", description: "A little leafy plant in a cute flowerpot.", magicalDescription: "A glowing potted plant with tiny magical leaves." },
      { id: "magic-seed", name: "Moonflower seeds", art: "magic-seed", rarity: "Very rare", description: "A small moonflower seed with a little sprout.", magicalDescription: "An enchanted moonflower seed with a glowing golden aura." }
    ]
  },
  {
    id: "critters",
    name: "Little Critters",
    description: "Woodland animals and tiny winged friends.",
    icon: "bunny",
    items: [
      { id: "bunny", name: "Bunnies", art: "bunny", rarity: "Common", description: "A tiny pastel bunny sitting with its ears up.", magicalDescription: "A dreamy bunny with glowing ears and little stars." },
      { id: "bee", name: "Bees", art: "bee", rarity: "Common", description: "A small yellow-and-black bee with little wings.", magicalDescription: "A shiny bee with golden wings and a sparkling trail." },
      { id: "butterfly", name: "Butterflies", art: "butterfly", rarity: "Uncommon", description: "A little butterfly with colorful pastel wings.", magicalDescription: "A glowing butterfly with glittering, colorful wings." },
      { id: "ladybug", name: "Ladybugs", art: "ladybug", rarity: "Common", description: "A round red ladybug with tiny black spots.", magicalDescription: "A shiny ladybug with sparkling spots and glowing wings." },
      { id: "hedgehog", name: "Hedgehogs", art: "hedgehog", rarity: "Uncommon", description: "A tiny brown hedgehog curled up.", magicalDescription: "A magical hedgehog with shimmering little spines." },
      { id: "fox", name: "Foxes", art: "fox", rarity: "Rare", description: "A small orange fox sitting with its fluffy tail.", magicalDescription: "A glowing fox with a sparkling tail and bright eyes." },
      { id: "deer", name: "Deer", art: "deer", rarity: "Uncommon", description: "A little brown deer with tiny antlers.", magicalDescription: "A graceful deer with glowing antlers and starry spots." },
      { id: "frog", name: "Frogs", art: "frog", rarity: "Common", description: "A cute little green frog sitting down.", magicalDescription: "A shiny frog with glowing spots and a magical shimmer." },
      { id: "mouse", name: "Mice", art: "mouse", rarity: "Common", description: "A tiny gray mouse with round ears and a long tail.", magicalDescription: "A sparkling mouse with a tiny glowing nose." },
      { id: "squirrel", name: "Squirrels", art: "squirrel", rarity: "Common", description: "A little brown squirrel holding an acorn.", magicalDescription: "A magical squirrel with a shimmering fluffy tail." },
      { id: "snail", name: "Snails", art: "snail", rarity: "Common", description: "A tiny snail with a colorful shell.", magicalDescription: "A glowing snail with a sparkling spiral shell." },
      { id: "bird", name: "Birds", art: "bird", rarity: "Common", description: "A little pastel bird perched on its feet.", magicalDescription: "A shimmering bird with glowing feathers." },
      { id: "raccoon", name: "Raccoons", art: "raccoon", rarity: "Rare", description: "A small gray raccoon with a striped tail.", magicalDescription: "A magical raccoon with sparkling eyes and a shiny tail." },
      { id: "bear", name: "Little bears", art: "bear", rarity: "Rare", description: "A tiny round bear sitting happily.", magicalDescription: "A glowing little bear with a magical shimmer." },
      { id: "moth", name: "Moths", art: "moth", rarity: "Uncommon", description: "A small moth with soft, rounded wings.", magicalDescription: "A moonlit moth with glowing wings and tiny stars." }
    ]
  },
  {
    id: "accessories",
    name: "Pretty Things & Accessories",
    description: "Pretty clothes, ribbons, and keepsakes to wear.",
    icon: "hair-bow",
    items: [
      { id: "hair-bow", name: "Hair bows", art: "hair-bow", rarity: "Common", description: "A little pastel bow with rounded loops.", magicalDescription: "A shiny bow with a glowing center and sparkles." },
      { id: "flower-crown", name: "Flower crowns", art: "flower-crown", rarity: "Uncommon", description: "A tiny crown made of little flowers.", magicalDescription: "A glowing flower crown with shimmering petals." },
      { id: "pretty-dress", name: "Pretty dresses", art: "pretty-dress", rarity: "Uncommon", description: "A cute pastel dress with a simple skirt.", magicalDescription: "A sparkling dress with a magical shimmering hem." },
      { id: "cardigan", name: "Cardigans", art: "cardigan", rarity: "Common", description: "A tiny knitted cardigan with little buttons.", magicalDescription: "A soft glowing cardigan with shiny buttons." },
      { id: "bonnet", name: "Bonnets", art: "bonnet", rarity: "Common", description: "A little bonnet with a ribbon tied underneath.", magicalDescription: "A shimmering bonnet with a sparkling ribbon." },
      { id: "little-shoes", name: "Little shoes", art: "little-shoes", rarity: "Common", description: "A pair of tiny pastel shoes.", magicalDescription: "A shiny pair of shoes with magical sparkles." },
      { id: "handbag", name: "Handbags", art: "handbag", rarity: "Uncommon", description: "A small handbag with a simple clasp.", magicalDescription: "A glowing handbag with a sparkling clasp." },
      { id: "ribbon", name: "Ribbons", art: "ribbon", rarity: "Common", description: "A little curled ribbon in a pastel color.", magicalDescription: "A shiny ribbon with a magical glittering trail." },
      { id: "necklace", name: "Necklaces", art: "necklace", rarity: "Uncommon", description: "A delicate necklace with a tiny pendant.", magicalDescription: "A glowing necklace with a sparkling pendant." },
      { id: "earrings", name: "Earrings", art: "earrings", rarity: "Uncommon", description: "A little matching pair of earrings.", magicalDescription: "A shiny pair of earrings with twinkling highlights." },
      { id: "pocket-watch", name: "Pocket watches", art: "pocket-watch", rarity: "Rare", description: "A tiny golden pocket watch with a chain.", magicalDescription: "A glowing pocket watch with a shimmering clock face." },
      { id: "tiny-clock", name: "Tiny clocks", art: "tiny-clock", rarity: "Rare", description: "A small decorative clock with simple hands.", magicalDescription: "A magical clock with glowing numbers and sparkles." },
      { id: "key", name: "Keys", art: "key", rarity: "Rare", description: "A little old-fashioned key.", magicalDescription: "A shining golden key with a magical glow." },
      { id: "locket", name: "Lockets", art: "locket", rarity: "Rare", description: "A tiny heart-shaped locket.", magicalDescription: "A glowing locket with a sparkling heart detail." },
      { id: "friendship-bracelet", name: "Friendship bracelets", art: "friendship-bracelet", rarity: "Uncommon", description: "A little woven bracelet with colorful beads.", magicalDescription: "A shimmering bracelet with glowing beads." }
    ]
  },
  {
    id: "treasures",
    name: "Treasures & Curiosities",
    description: "Shiny stones, curious objects, and little keepsakes.",
    icon: "crystal",
    items: [
      { id: "crystal", name: "Crystals", art: "crystal", rarity: "Uncommon", description: "A small pastel crystal cluster.", magicalDescription: "A glowing crystal cluster with sparkling points." },
      { id: "gemstone", name: "Gemstones", art: "gemstone", rarity: "Rare", description: "A single polished gemstone in a soft color.", magicalDescription: "A brilliant gemstone with a magical inner glow." },
      { id: "pearl", name: "Pearls", art: "pearl", rarity: "Rare", description: "A tiny cluster of round white pearls.", magicalDescription: "Shimmering pearls with soft rainbow highlights." },
      { id: "seashell", name: "Seashells", art: "seashell", rarity: "Common", description: "A little pink seashell with curved lines.", magicalDescription: "A pearly seashell with a sparkling shimmer." },
      { id: "feather", name: "Feathers", art: "feather", rarity: "Common", description: "A small pastel feather with a simple shape.", magicalDescription: "A glowing feather with tiny floating sparkles." },
      { id: "acorn", name: "Acorns", art: "acorn", rarity: "Common", description: "A little brown acorn with a leafy cap.", magicalDescription: "A shiny golden acorn with a glowing leaf." },
      { id: "tiny-bottle", name: "Tiny bottles", art: "tiny-bottle", rarity: "Uncommon", description: "A small glass bottle with a cork stopper.", magicalDescription: "A glowing bottle filled with shimmering liquid." },
      { id: "glass-marble", name: "Glass marbles", art: "glass-marble", rarity: "Common", description: "A little round glass marble in a pastel color.", magicalDescription: "A shiny marble with swirling magical colors inside." },
      { id: "little-bell", name: "Little bells", art: "little-bell", rarity: "Uncommon", description: "A tiny golden bell with a little handle.", magicalDescription: "A glowing bell surrounded by tiny starbursts." },
      { id: "star-charm", name: "Star charms", art: "star-charm", rarity: "Rare", description: "A small five-pointed star charm.", magicalDescription: "A sparkling star charm with a bright golden glow." },
      { id: "fairy-dust-jar", name: "Fairy dust jars", art: "fairy-dust-jar", rarity: "Very rare", description: "A tiny jar filled with pastel-colored dust.", magicalDescription: "A glowing jar filled with sparkling fairy dust." },
      { id: "pressed-flower", name: "Pressed flowers", art: "pressed-flower", rarity: "Uncommon", description: "A little flower carefully preserved flat.", magicalDescription: "A shimmering pressed flower with glowing petals." },
      { id: "antique-key", name: "Antique keys", art: "antique-key", rarity: "Rare", description: "An old-fashioned key with a decorative handle.", magicalDescription: "An enchanted key with glowing patterns." }
    ]
  },
  {
    id: "scenery",
    name: "Backgrounds & Scenery",
    description: "Lovely places to make your journal feel like home.",
    icon: "lavender-meadow",
    items: [
      { id: "lavender-meadow", name: "Lavender meadow", art: "lavender-meadow", rarity: "Uncommon", description: "A tiny scene of purple flowers across a grassy field.", magicalDescription: "A glowing lavender meadow beneath a sparkling sky." },
      { id: "mushroom-forest", name: "Mushroom forest", art: "mushroom-forest", rarity: "Rare", description: "A little woodland filled with colorful mushrooms.", magicalDescription: "An enchanted mushroom forest with glowing caps." },
      { id: "butterfly-garden", name: "Butterfly garden", art: "butterfly-garden", rarity: "Uncommon", description: "A small garden filled with flowers and butterflies.", magicalDescription: "A sparkling garden with glowing butterflies fluttering around." },
      { id: "moonlit-pond", name: "Moonlit pond", art: "moonlit-pond", rarity: "Rare", description: "A quiet pond beneath a pale moon.", magicalDescription: "A shimmering pond reflecting a glowing magical moon." },
      { id: "flower-cottage", name: "Flower cottage", art: "flower-cottage", rarity: "Rare", description: "A tiny cottage surrounded by blooming flowers.", magicalDescription: "A glowing cottage with sparkling flowers around its windows." },
      { id: "enchanted-greenhouse", name: "Enchanted greenhouse", art: "enchanted-greenhouse", rarity: "Very rare", description: "A little glass greenhouse filled with plants.", magicalDescription: "A glowing greenhouse filled with magical plants and lights." },
      { id: "cherry-grove", name: "Cherry blossom grove", art: "cherry-grove", rarity: "Uncommon", description: "A small grove of pink flowering trees.", magicalDescription: "A dreamy grove with glowing blossoms drifting through the air." },
      { id: "fairy-village", name: "Secret fairy village", art: "fairy-village", rarity: "Very rare", description: "A tiny village of little woodland homes.", magicalDescription: "A sparkling fairy village with glowing windows and stars." },
      { id: "crystal-cave", name: "Crystal cave", art: "crystal-cave", rarity: "Very rare", description: "A little cave with colorful crystals growing inside.", magicalDescription: "A glowing crystal cave filled with shimmering light." },
      { id: "autumn-woodland", name: "Autumn woodland", art: "autumn-woodland", rarity: "Uncommon", description: "A cozy woodland with orange and golden leaves.", magicalDescription: "A magical autumn woodland with glowing golden leaves." },
      { id: "snowy-garden", name: "Snowy garden", art: "snowy-garden", rarity: "Rare", description: "A little garden covered in soft white snow.", magicalDescription: "A sparkling snowy garden with glowing snowflakes." },
      { id: "starry-garden", name: "Starry night garden", art: "starry-garden", rarity: "Very rare", description: "A quiet garden beneath a dark starry sky.", magicalDescription: "A magical garden beneath a glowing sky full of shimmering stars." }
    ]
  }
];
