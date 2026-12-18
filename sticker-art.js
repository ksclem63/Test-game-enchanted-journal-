
/* ==========================================
   THE ENCHANTED JOURNAL
   INDIVIDUAL STICKER ART RENDERER
   ========================================== */

window.StickerArt = (() => {
  const drawings = {
    // FLOWERS & PLANTS
    "pink-rose": ["rose", "#e98baf", "#54845b"],
    "bellflower": ["bell", "#a88bd5", "#66845e"],
    "lavender": ["lavender", "#a68bc9", "#66845e"],
    "daisy": ["daisy", "#fff0cf", "#e9bf60"],
    "tulip": ["tulip", "#ed9bb5", "#66845e"],
    "forget-me-not": ["cluster", "#85b8e8", "#66845e"],
    "bluebell": ["bell", "#86a9dc", "#66845e"],
    "sunflower": ["sunflower", "#f3bd54", "#66845e"],
    "clover": ["clover", "#83b87b", "#4f8056"],
    "poppy": ["poppy", "#e77d83", "#66845e"],
    "fairy-mushroom": ["mushroom", "#ed9bb5", "#f4e5ca"],
    "glow-mushroom": ["mushroom", "#8e91d7", "#e5d8bd"],
    "potted-plant": ["pot", "#d99a9f", "#66845e"],
    "magic-seed": ["seed", "#c49b70", "#8caa72"],

    // LITTLE CRITTERS
    "bunny": ["bunny", "#e8c9b5", "#dba9a0"],
    "bee": ["bee", "#f0c45d", "#655044"],
    "butterfly": ["butterfly", "#dba2d5", "#88b8c9"],
    "ladybug": ["ladybug", "#db7375", "#453c40"],
    "hedgehog": ["hedgehog", "#b98b68", "#e8c9a9"],
    "fox": ["fox", "#df965b", "#f4dfc0"],
    "deer": ["deer", "#b98b68", "#e8c9a9"],
    "frog": ["frog", "#8dbb78", "#527d59"],
    "mouse": ["mouse", "#aaa0ad", "#e8c9c9"],
    "squirrel": ["squirrel", "#b77b52", "#e7b77d"],
    "snail": ["snail", "#d6a1a6", "#8dbb91"],
    "bird": ["bird", "#91b8d1", "#e9d4a1"],
    "raccoon": ["raccoon", "#96929b", "#514b59"],
    "bear": ["bear", "#b98b68", "#e8c9a9"],
    "moth": ["moth", "#b4a0cf", "#e8d9ae"],

    // ACCESSORIES
    "hair-bow": ["bow", "#e99bb5", "#f6d8df"],
    "flower-crown": ["crown", "#91ad77", "#e99bb5"],
    "pretty-dress": ["dress", "#d99bbd", "#f4d9e5"],
    "cardigan": ["cardigan", "#a99ac9", "#e8d9c6"],
    "bonnet": ["bonnet", "#dca9ad", "#f2dfd0"],
    "little-shoes": ["shoes", "#d99bb5", "#f2dfd0"],
    "handbag": ["bag", "#bd91a6", "#e9c99b"],
    "ribbon": ["ribbon", "#e99bb5", "#f6d8df"],
    "necklace": ["necklace", "#d9b66e", "#e9c99b"],
    "earrings": ["earrings", "#d9b66e", "#f4dfb0"],
    "pocket-watch": ["watch", "#d9b66e", "#8b704f"],
    "tiny-clock": ["clock", "#d9b66e", "#8b704f"],
    "key": ["key", "#d9b66e", "#8b704f"],
    "locket": ["locket", "#d9b66e", "#e99bb5"],
    "friendship-bracelet": ["bracelet", "#d99bb5", "#91adcf"],

    // TREASURES
    "crystal": ["crystal", "#a99bd8", "#d9c9f0"],
    "gemstone": ["gem", "#86b9d1", "#d9eced"],
    "pearl": ["pearls", "#e8d9ce", "#fff4e5"],
    "seashell": ["shell", "#e6a6ad", "#f7d9cf"],
    "feather": ["feather", "#9db6cf", "#e4d7ed"],
    "acorn": ["acorn", "#b98b68", "#829a63"],
    "tiny-bottle": ["bottle", "#8dbbc0", "#d9e9e5"],
    "glass-marble": ["marble", "#9db9d9", "#e8d9f0"],
    "little-bell": ["bell-object", "#d9b66e", "#f4dfb0"],
    "star-charm": ["star", "#e6c36d", "#fff0b5"],
    "fairy-dust-jar": ["dust-jar", "#b69ad8", "#e8d9f0"],
    "pressed-flower": ["pressed", "#d99bb5", "#91ad77"],
    "antique-key": ["key", "#a88b62", "#e4cf9d"],

    // SCENERY
    "lavender-meadow": ["meadow", "#a99bd0", "#91ad77"],
    "mushroom-forest": ["forest", "#9b806e", "#d99bb5"],
    "butterfly-garden": ["garden", "#91ad77", "#d99bb5"],
    "moonlit-pond": ["pond", "#829bc4", "#e7d9f0"],
    "flower-cottage": ["cottage", "#d9a6a5", "#91ad77"],
    "enchanted-greenhouse": ["greenhouse", "#9bb8a0", "#d9e9e5"],
    "cherry-grove": ["grove", "#d99bb5", "#91ad77"],
    "fairy-village": ["village", "#a99bd0", "#e9c99b"],
    "crystal-cave": ["cave", "#8e91c9", "#b9a4df"],
    "autumn-woodland": ["autumn", "#bd9065", "#d8b77a"],
    "snowy-garden": ["snow", "#b9cbdc", "#f4eee5"],
    "starry-garden": ["night", "#62658f", "#e7d9a6"]
  };

  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function pixel(ctx, x, y, color, size = 4) {
    rect(ctx, x, y, size, size, color);
  }

  function drawFlower(ctx, type, color, leaf) {
    const centers = {
      rose: [[32, 24], [24, 28], [40, 28], [32, 32]],
      bell: [[22, 27], [34, 22], [46, 27]],
      lavender: [[22, 19], [34, 15], [46, 19]],
      daisy: [[32, 25]],
      tulip: [[32, 22]],
      cluster: [[22, 25], [34, 18], [46, 26]],
      sunflower: [[32, 24]],
      clover: [[24, 24], [40, 24], [32, 14], [32, 34]],
      poppy: [[32, 24]]
    };

    const points = centers[type] || centers.daisy;

    rect(ctx, 30, 34, 4, 23, leaf);
    rect(ctx, 18, 44, 14, 5, leaf);
    rect(ctx, 34, 39, 12, 5, leaf);

    points.forEach(([x, y]) => {
      if (type === "bell") {
        rect(ctx, x - 5, y, 10, 9, color);
        rect(ctx, x - 3, y + 8, 6, 4, color);
      } else if (type === "clover") {
        rect(ctx, x - 5, y - 4, 10, 10, color);
      } else {
        rect(ctx, x - 5, y - 5, 10, 10, color);
        rect(ctx, x - 9, y - 1, 8, 8, color);
        rect(ctx, x + 1, y - 1, 8, 8, color);
      }
    });

    rect(ctx, 29, 24, 7, 7, "#e9c36c");
  }

  function drawMushroom(ctx, cap, stem) {
    rect(ctx, 27, 31, 18, 24, stem);
    rect(ctx, 23, 49, 26, 6, stem);
    rect(ctx, 15, 25, 42, 10, cap);
    rect(ctx, 21, 18, 30, 9, cap);
    rect(ctx, 29, 13, 14, 7, cap);
    rect(ctx, 22, 27, 5, 5, "#fff0cf");
    rect(ctx, 39, 21, 5, 5, "#fff0cf");
    rect(ctx, 48, 28, 4, 4, "#fff0cf");
  }

  function drawPottedPlant(ctx, pot, leaf) {
    rect(ctx, 30, 20, 4, 24, leaf);
    rect(ctx, 21, 27, 11, 6, leaf);
    rect(ctx, 34, 24, 12, 7, leaf);
    rect(ctx, 19, 42, 28, 5, "#bd827c");
    rect(ctx, 22, 47, 22, 13, pot);
    rect(ctx, 25, 60, 16, 4, "#a96868");
    rect(ctx, 27, 50, 4, 4, "#f2dfc6");
    rect(ctx, 35, 54, 4, 4, "#f2dfc6");
  }

  function drawSeed(ctx, seed, leaf) {
    rect(ctx, 30, 28, 5, 12, leaf);
    rect(ctx, 23, 24, 10, 5, leaf);
    rect(ctx, 34, 21, 11, 6, leaf);
    rect(ctx, 27, 38, 13, 9, seed);
    rect(ctx, 31, 34, 8, 5, seed);
    rect(ctx, 30, 47, 7, 4, "#927054");
  }

  function drawAnimal(ctx, type, color, detail) {
    const bodies = {
      bunny: [22, 30, 22, 20],
      bee: [22, 27, 20, 15],
      butterfly: [15, 24, 15, 15],
      ladybug: [22, 29, 22, 18],
      hedgehog: [17, 30, 30, 17],
      fox: [19, 28, 27, 20],
      deer: [22, 29, 20, 19],
      frog: [20, 31, 24, 15],
      mouse: [22, 30, 20, 17],
      squirrel: [20, 30, 22, 18],
      snail: [24, 34, 19, 13],
      bird: [22, 27, 20, 16],
      raccoon: [20, 29, 24, 19],
      bear: [20, 29, 24, 20],
      moth: [15, 23, 15, 17]
    };

    const [x, y, w, h] = bodies[type] || bodies.bear;

    if (type === "bunny") {
      rect(ctx, 23, 10, 7, 23, color);
      rect(ctx, 35, 8, 7, 25, color);
      rect(ctx, 25, 15, 3, 13, detail);
      rect(ctx, 37, 13, 3, 15, detail);
    }

    if (type === "butterfly" || type === "moth") {
      rect(ctx, 8, 20, 18, 17, color);
      rect(ctx, 38, 20, 18, 17, color);
      rect(ctx, 26, 22, 12, 24, detail);
    } else if (type === "bee") {
      rect(ctx, 24, 15, 8, 10, "#f5e6d7");
      rect(ctx, 38, 15, 8, 10, "#f5e6d7");
      rect(ctx, 28, 28, 10, 15, detail);
      rect(ctx, 38, 28, 6, 15, detail);
    } else {
      rect(ctx, x, y, w, h, color);
    }

    if (type === "fox") {
      rect(ctx, 42, 39, 13, 7, detail);
      rect(ctx, 49, 33, 8, 10, detail);
      rect(ctx, 17, 21, 8, 12, color);
      rect(ctx, 39, 21, 8, 12, color);
    }

    if (type === "deer") {
      rect(ctx, 25, 12, 4, 14, detail);
      rect(ctx, 38, 12, 4, 14, detail);
      rect(ctx, 21, 8, 4, 9, detail);
      rect(ctx, 42, 8, 4, 9, detail);
    }

    if (type === "hedgehog") {
      for (let i = 0; i < 6; i++) {
        rect(ctx, 17 + i * 5, 22 - (i % 2) * 4, 5, 9, detail);
      }
    }

    if (type === "squirrel") {
      rect(ctx, 42, 19, 13, 13, color);
      rect(ctx, 48, 13, 9, 10, color);
    }

    if (type === "snail") {
      rect(ctx, 28, 19, 18, 18, detail);
      rect(ctx, 31, 22, 12, 12, color);
      rect(ctx, 44, 17, 3, 12, detail);
    }

    if (type === "raccoon") {
      rect(ctx, 23, 34, 20, 7, detail);
      rect(ctx, 46, 37, 10, 6, color);
    }

    if (type === "bear") {
      rect(ctx, 19, 22, 9, 9, color);
      rect(ctx, 38, 22, 9, 9, color);
      rect(ctx, 28, 36, 9, 7, detail);
    }

    rect(ctx, 25, 34, 4, 4, "#403b43");
    rect(ctx, 39, 34, 4, 4, "#403b43");
    rect(ctx, 31, 42, 7, 4, detail);

    rect(ctx, 25, 47, 6, 7, color);
    rect(ctx, 38, 47, 6, 7, color);
  }

  function drawObject(ctx, type, color, detail) {
    const simpleShapes = {
      bow: [[15, 24, 16, 17], [33, 24, 16, 17], [28, 28, 9, 9]],
      crystal: [[24, 12, 16, 35], [18, 24, 8, 22], [40, 24, 8, 22]],
      gem: [[24, 16, 16, 30]],
      star: [[28, 10, 8, 42], [13, 26, 38, 9]],
      key: [[18, 16, 16, 16], [31, 24, 23, 6], [43, 29, 5, 12]],
      shell: [[19, 27, 26, 22]],
      feather: [[28, 12, 10, 38]],
      acorn: [[23, 25, 18, 24], [21, 19, 22, 8]],
      bottle: [[23, 20, 18, 31], [28, 12, 8, 9]],
      marble: [[18, 18, 28, 28]],
      pearls: [[19, 28, 10, 10], [30, 19, 10, 10], [39, 29, 10, 10]],
      watch: [[19, 19, 26, 26], [28, 10, 8, 9]],
      clock: [[15, 17, 34, 34]],
      bell: [[22, 19, 20, 25], [27, 13, 10, 6]],
      locket: [[20, 20, 24, 25]],
      dress: [[25, 12, 14, 12], [17, 25, 30, 25]],
      shoes: [[13, 36, 20, 12], [37, 36, 18, 12]],
      bag: [[18, 27, 28, 24], [24, 17, 16, 12]],
      crown: [[16, 27, 34, 20]],
      bonnet: [[17, 19, 30, 23]],
      cardigan: [[18, 19, 28, 32]],
      necklace: [[15, 19, 34, 24]],
      earrings: [[20, 22, 7, 15], [37, 22, 7, 15]],
      ribbon: [[13, 26, 20, 14], [35, 26, 18, 14]],
      bracelet: [[17, 20, 30, 25]],
      "dust-jar": [[21, 18, 22, 33]],
      "pressed": [[20, 20, 24, 27]],
      "tiny-bottle": [[23, 20, 18, 31]]
    };

    const shapes = simpleShapes[type] || [[20, 20, 24, 28]];
    shapes.forEach(([x, y, w, h]) => rect(ctx, x, y, w, h, color));

    if (type === "watch" || type === "clock") {
      rect(ctx, 31, 23, 3, 12, detail);
      rect(ctx, 32, 33, 10, 3, detail);
    }

    if (type === "crystal" || type === "gem") {
      rect(ctx, 30, 18, 4, 25, detail);
    }

    if (type === "key") {
      rect(ctx, 23, 21, 6, 6, "#fff0cf");
    }

    if (type === "shell") {
      for (let i = 0; i < 4; i++) {
        rect(ctx, 23 + i * 5, 31, 2, 14, detail);
      }
    }

    if (type === "star") {
      rect(ctx, 28, 18, 8, 25, detail);
    }

    if (type === "dress") {
      rect(ctx, 29, 28, 6, 6, detail);
    }
  }

  function drawScene(ctx, type, color, detail) {
    rect(ctx, 0, 43, 64, 21, detail);

    const sceneShapes = {
      meadow: [[4, 29, 8, 14], [18, 22, 8, 21], [35, 28, 8, 15], [50, 19, 8, 24]],
      forest: [[4, 12, 15, 34], [24, 20, 14, 26], [45, 10, 15, 36]],
      garden: [[5, 34, 54, 8], [12, 20, 7, 20], [42, 17, 7, 23]],
      pond: [[8, 37, 48, 14], [18, 31, 28, 8]],
      cottage: [[14, 24, 36, 23], [10, 19, 44, 8]],
      greenhouse: [[12, 15, 40, 32], [20, 8, 24, 8]],
      grove: [[5, 12, 15, 30], [25, 7, 15, 35], [45, 13, 15, 29]],
      village: [[5, 27, 15, 20], [25, 18, 15, 29], [45, 27, 15, 20]],
      cave: [[5, 12, 54, 35], [17, 24, 9, 18], [39, 19, 9, 23]],
      autumn: [[5, 14, 14, 30], [26, 8, 14, 36], [47, 15, 13, 29]],
      snow: [[5, 36, 54, 11], [14, 22, 9, 15], [42, 20, 9, 17]],
      night: [[6, 35, 52, 12], [12, 27, 8, 12], [44, 25, 8, 14]]
    };

    (sceneShapes[type] || sceneShapes.garden).forEach(
      ([x, y, w, h]) => rect(ctx, x, y, w, h, color)
    );

    if (type === "cottage" || type === "village") {
      rect(ctx, 28, 32, 8, 15, "#80665d");
      rect(ctx, 21, 29, 6, 6, "#e8d9c6");
      rect(ctx, 39, 29, 6, 6, "#e8d9c6");
    }

    if (type === "pond") {
      rect(ctx, 15, 40, 34, 4, "#9bcbd2");
      rect(ctx, 24, 34, 15, 3, "#9bcbd2");
    }

    if (type === "cave") {
      rect(ctx, 20, 32, 8, 15, "#b8a1e5");
      rect(ctx, 36, 25, 8, 22, "#9bcbd2");
    }

    if (type === "night") {
      rect(ctx, 42, 7, 9, 9, "#f5dfa1");
    }
  }

  function drawSticker(artId, magical = false, size = 128) {
    const entry = drawings[artId];
    if (!entry) {
      console.warn("Unknown sticker art:", artId);
      return null;
    }

    const [type, color, detail] = entry;
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    if (type === "mushroom") {
      drawMushroom(ctx, color, detail);
    } else if (type === "pot") {
      drawPottedPlant(ctx, color, detail);
    } else if (type === "seed") {
      drawSeed(ctx, color, detail);
    } else if (type === "rose" || type === "bell" ||
        type === "lavender" || type === "daisy" ||
        type === "tulip" || type === "cluster" ||
        type === "sunflower" || type === "clover" ||
        type === "poppy") {
      drawFlower(ctx, type, color, detail);
    } else if (
      ["bunny", "bee", "butterfly", "ladybug", "hedgehog",
       "fox", "deer", "frog", "mouse", "squirrel",
       "snail", "bird", "raccoon", "bear", "moth"].includes(type)
    ) {
      drawAnimal(ctx, type, color, detail);
    } else if (
      ["meadow", "forest", "garden", "pond", "cottage",
       "greenhouse", "grove", "village", "cave", "autumn",
       "snow", "night"].includes(type)
    ) {
      drawScene(ctx, type, color, detail);
    } else {
      drawObject(ctx, type, color, detail);
    }

    if (magical) {
      ctx.globalAlpha = 0.9;
      pixel(ctx, 9, 12, "#fff3b0", 4);
      pixel(ctx, 50, 11, "#fff3b0", 4);
      pixel(ctx, 47, 47, "#fff3b0", 4);
      pixel(ctx, 12, 48, "#fff3b0", 3);
      pixel(ctx, 32, 5, "#fff3b0", 3);
      ctx.globalAlpha = 1;
    }

    const output = document.createElement("canvas");
    output.width = size;
    output.height = size;
    const outCtx = output.getContext("2d");
    outCtx.imageSmoothingEnabled = false;
    outCtx.drawImage(canvas, 0, 0, size, size);

    return output;
  }

  return {
    draw: drawSticker,
    has: (id) => Boolean(drawings[id]),
    ids: () => Object.keys(drawings)
  };
})();
