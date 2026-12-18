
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

  const plantIds = new Set([
    "pink-rose", "bellflower", "lavender", "daisy", "tulip",
    "forget-me-not", "bluebell", "sunflower", "clover", "poppy",
    "fairy-mushroom", "glow-mushroom", "potted-plant", "magic-seed"
  ]);
  const critterIds = new Set([
    "bunny", "bee", "butterfly", "ladybug", "hedgehog", "fox",
    "deer", "frog", "mouse", "squirrel", "snail", "bird",
    "raccoon", "bear", "moth"
  ]);
  const accessoryIds = new Set([
    "hair-bow", "flower-crown", "pretty-dress", "cardigan", "bonnet",
    "little-shoes", "handbag", "ribbon", "necklace", "earrings",
    "pocket-watch", "tiny-clock", "key", "locket", "friendship-bracelet"
  ]);
  const treasureIds = new Set([
    "crystal", "gemstone", "pearl", "seashell", "feather", "acorn",
    "tiny-bottle", "glass-marble", "little-bell", "star-charm",
    "fairy-dust-jar", "pressed-flower", "antique-key"
  ]);
  const sceneryIds = new Set([
    "lavender-meadow", "mushroom-forest", "butterfly-garden", "moonlit-pond",
    "flower-cottage", "enchanted-greenhouse", "cherry-grove", "fairy-village",
    "crystal-cave", "autumn-woodland", "snowy-garden", "starry-garden"
  ]);

  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function pixel(ctx, x, y, color, size = 4) {
    rect(ctx, x, y, size, size, color);
  }

  function polishSprite(ctx) {
    const source = ctx.getImageData(0, 0, 64, 64);
    const sourcePixels = source.data;
    const polished = ctx.createImageData(64, 64);
    const result = polished.data;
    const hasPixel = (x, y) => x >= 0 && x < 64 && y >= 0 && y < 64
      && sourcePixels[(y * 64 + x) * 4 + 3] > 0;

    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const index = (y * 64 + x) * 4;
        if (hasPixel(x, y)) {
          const shadowX = x + 1;
          const shadowY = y + 2;
          const shadowIndex = (shadowY * 64 + shadowX) * 4;
          if (shadowX < 64 && shadowY < 64 && !hasPixel(shadowX, shadowY)) {
            result[shadowIndex] = 56;
            result[shadowIndex + 1] = 38;
            result[shadowIndex + 2] = 79;
            result[shadowIndex + 3] = 90;
          }
          continue;
        }

        let touchesSprite = false;
        let topOrLeftEdge = false;
        for (let offsetY = -1; offsetY <= 1; offsetY++) {
          for (let offsetX = -1; offsetX <= 1; offsetX++) {
            if (!offsetX && !offsetY) continue;
            if (!hasPixel(x + offsetX, y + offsetY)) continue;
            touchesSprite = true;
            if (offsetY === 1 || offsetX === 1) topOrLeftEdge = true;
          }
        }

        if (touchesSprite) {
          result[index] = topOrLeftEdge ? 185 : 73;
          result[index + 1] = topOrLeftEdge ? 166 : 55;
          result[index + 2] = topOrLeftEdge ? 221 : 91;
          result[index + 3] = 255;
        }
      }
    }

    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const index = (y * 64 + x) * 4;
        if (!sourcePixels[index + 3]) continue;

        const hasUpperEdge = !hasPixel(x, y - 1);
        const hasLeftEdge = !hasPixel(x - 1, y);
        const brightness = sourcePixels[index] + sourcePixels[index + 1] + sourcePixels[index + 2];
        const highlight = brightness > 235 && (hasUpperEdge || hasLeftEdge) ? 0.14 : 0;
        result[index] = Math.min(255, sourcePixels[index] + (255 - sourcePixels[index]) * highlight);
        result[index + 1] = Math.min(255, sourcePixels[index + 1] + (247 - sourcePixels[index + 1]) * highlight);
        result[index + 2] = Math.min(255, sourcePixels[index + 2] + (255 - sourcePixels[index + 2]) * highlight);
        result[index + 3] = sourcePixels[index + 3];
        result[index] = result[index] * .94 + 188 * .06;
        result[index + 1] = result[index + 1] * .94 + 165 * .06;
        result[index + 2] = result[index + 2] * .94 + 232 * .06;
      }
    }

    ctx.putImageData(polished, 0, 0);
  }

  function drawPixelSparkle(ctx, x, y, color, size = 2) {
    const arm = Math.max(1, Math.floor(size));
    const center = arm * 2;
    const inset = Math.floor((center - arm) / 2);
    rect(ctx, x + inset, y - arm, arm, arm, color);
    rect(ctx, x - arm, y + inset, arm, arm, color);
    rect(ctx, x, y, center, center, color);
    rect(ctx, x + center, y + inset, arm, arm, color);
    rect(ctx, x + inset, y + center, arm, arm, color);
    pixel(ctx, x + inset, y + inset, "#fff7ff", Math.max(1, arm - 1));
  }

  function drawCoverArt() {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 136;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    const twilight = "#8060b5";
    const lilac = "#bda5e8";
    const pink = "#ff9ed2";
    const silver = "#d9d5ed";
    const blue = "#a9c9f5";
    const pearl = "#fff7ff";

    blocks(ctx, twilight, [
      [7, 3, 9, 2], [4, 5, 14, 2], [2, 7, 16, 2], [4, 9, 13, 2], [7, 11, 9, 2],
      [23, 3, 9, 2], [21, 5, 14, 2], [20, 7, 16, 2], [21, 9, 13, 2], [23, 11, 9, 2],
      [14, 11, 4, 7], [24, 11, 4, 7], [8, 14, 6, 2], [6, 16, 6, 2], [4, 18, 5, 2],
      [24, 14, 6, 2], [26, 16, 6, 2], [28, 18, 5, 2]
    ]);
    blocks(ctx, pink, [
      [7, 4, 9, 2], [4, 6, 12, 2], [4, 8, 11, 2], [7, 10, 7, 1],
      [23, 4, 9, 2], [22, 6, 11, 2], [22, 8, 10, 2], [23, 10, 7, 1],
      [9, 15, 4, 2], [7, 17, 4, 2], [5, 19, 3, 2], [25, 15, 4, 2], [27, 17, 4, 2], [29, 19, 3, 2]
    ]);
    blocks(ctx, lilac, [[17, 9, 6, 6], [18, 8, 4, 8]]);
    blocks(ctx, silver, [[18, 10, 2, 2], [8, 5, 3, 1], [24, 5, 3, 1]]);
    blocks(ctx, pearl, [[9, 6, 2, 1], [25, 6, 2, 1]]);

    blocks(ctx, twilight, [
      [104, 10, 8, 2], [101, 12, 12, 2], [99, 14, 14, 2], [98, 16, 14, 2],
      [99, 18, 13, 2], [101, 20, 11, 2], [103, 22, 9, 2], [106, 24, 6, 2]
    ]);
    blocks(ctx, lilac, [
      [104, 11, 7, 1], [102, 13, 10, 1], [100, 15, 12, 1], [99, 17, 12, 1],
      [100, 19, 11, 1], [102, 21, 9, 1], [104, 23, 7, 1]
    ]);
    blocks(ctx, blue, [[102, 15, 6, 2], [100, 17, 7, 2], [102, 19, 6, 2], [105, 21, 4, 2]]);
    blocks(ctx, twilight, [[107, 14, 4, 2], [109, 16, 4, 2], [109, 18, 4, 2], [107, 20, 4, 2]]);
    blocks(ctx, pearl, [[102, 14, 2, 1], [100, 16, 2, 1]]);
    drawPixelSparkle(ctx, 88, 12, pearl, 2);
    drawPixelSparkle(ctx, 119, 34, silver, 2);
    drawPixelSparkle(ctx, 93, 34, blue, 2);

    drawPixelSparkle(ctx, 16, 44, silver, 1);
    drawPixelSparkle(ctx, 109, 44, silver, 1);
    drawPixelSparkle(ctx, 16, 91, pink, 1);
    drawPixelSparkle(ctx, 109, 91, pink, 1);

    blocks(ctx, twilight, [
      [62, 101, 5, 2], [60, 103, 9, 2], [59, 105, 11, 2], [58, 107, 13, 2],
      [59, 109, 11, 2], [60, 111, 9, 2], [61, 113, 7, 2], [62, 115, 5, 2],
      [54, 110, 4, 2], [53, 112, 6, 2], [54, 114, 4, 2],
      [70, 108, 4, 2], [69, 110, 6, 2], [70, 112, 4, 2]
    ]);
    blocks(ctx, lilac, [
      [62, 103, 5, 2], [61, 105, 7, 2], [60, 107, 9, 2], [61, 109, 7, 2], [62, 111, 5, 2], [63, 113, 3, 2],
      [54, 112, 4, 2], [70, 110, 4, 2]
    ]);
    blocks(ctx, blue, [[63, 104, 2, 6], [60, 108, 2, 3], [71, 110, 2, 3]]);
    blocks(ctx, silver, [[63, 102, 2, 3], [55, 112, 2, 2], [71, 109, 2, 2]]);
    blocks(ctx, pearl, [[64, 104, 1, 2], [63, 106, 1, 2]]);

    function mushroom(x, y) {
      blocks(ctx, twilight, [
        [x + 4, y, 6, 2], [x + 2, y + 2, 10, 2], [x, y + 4, 14, 2],
        [x + 1, y + 6, 12, 2], [x + 3, y + 8, 8, 2],
        [x + 4, y + 8, 6, 2], [x + 5, y + 10, 4, 6], [x + 4, y + 16, 6, 2]
      ]);
      blocks(ctx, pink, [
        [x + 4, y + 1, 6, 2], [x + 2, y + 3, 10, 2], [x + 1, y + 5, 12, 1],
        [x + 4, y + 7, 7, 1]
      ]);
      blocks(ctx, lilac, [[x + 5, y + 9, 4, 2], [x + 6, y + 11, 2, 4], [x + 5, y + 16, 4, 1]]);
      blocks(ctx, silver, [[x + 4, y + 3, 2, 2], [x + 9, y + 4, 2, 2], [x + 6, y + 6, 2, 1]]);
      blocks(ctx, pearl, [[x + 5, y + 3, 1, 1], [x + 10, y + 4, 1, 1]]);
    }

    mushroom(12, 116);
    mushroom(54, 118);
    mushroom(102, 116);

    return canvas;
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

  function blocks(ctx, color, shapes) {
    shapes.forEach(([x, y, w, h]) => rect(ctx, x, y, w, h, color));
  }

  function flowerPixel(ctx, x, y, petal, center, size = 4) {
    blocks(ctx, petal, [
      [x, y - size, size, size],
      [x - size, y, size, size],
      [x + size, y, size, size],
      [x, y + size, size, size]
    ]);
    rect(ctx, x, y, size, size, center);
  }

  function drawPlantSticker(ctx, id, color, leaf) {
    switch (id) {
      case "pink-rose":
        blocks(ctx, leaf, [[30, 30, 4, 29], [18, 45, 14, 5], [34, 39, 13, 5]]);
        blocks(ctx, color, [[24, 15, 16, 8], [19, 20, 26, 8], [23, 27, 18, 8], [27, 31, 10, 5]]);
        blocks(ctx, "#d56f98", [[29, 21, 8, 4], [23, 24, 6, 4], [35, 25, 6, 4]]);
        break;
      case "bellflower":
        blocks(ctx, leaf, [[14, 13, 4, 35], [29, 9, 4, 36], [44, 16, 4, 32], [15, 30, 14, 4], [33, 25, 12, 4]]);
        blocks(ctx, color, [[10, 42, 12, 7], [12, 48, 8, 5], [25, 39, 13, 7], [28, 45, 8, 6], [41, 43, 13, 7], [44, 49, 8, 5]]);
        blocks(ctx, "#d9c5ed", [[14, 43, 4, 3], [29, 40, 4, 3], [45, 44, 4, 3]]);
        break;
      case "lavender":
        blocks(ctx, leaf, [[17, 30, 4, 30], [30, 22, 4, 38], [43, 28, 4, 32], [18, 44, 12, 4], [34, 39, 12, 4], [21, 51, 10, 4], [36, 48, 10, 4]]);
        blocks(ctx, color, [[14, 15, 6, 7], [21, 11, 6, 7], [15, 23, 6, 7], [27, 8, 6, 7], [34, 12, 6, 7], [28, 20, 6, 7], [41, 15, 6, 7], [48, 19, 6, 7], [42, 23, 6, 7]]);
        break;
      case "daisy":
        blocks(ctx, leaf, [[30, 31, 4, 29], [18, 46, 14, 5], [34, 39, 12, 5]]);
        flowerPixel(ctx, 32, 23, "#fff8e6", "#e9bf60", 5);
        blocks(ctx, "#fff8e6", [[22, 17, 7, 5], [35, 12, 6, 6], [39, 23, 6, 6], [22, 28, 7, 5]]);
        rect(ctx, 31, 22, 4, 4, "#f5d477");
        break;
      case "tulip":
        blocks(ctx, leaf, [[30, 27, 4, 34], [17, 43, 14, 5], [34, 38, 13, 5]]);
        blocks(ctx, color, [[20, 17, 7, 14], [25, 11, 8, 20], [32, 15, 8, 16], [39, 19, 7, 12], [25, 28, 15, 5]]);
        rect(ctx, 30, 18, 4, 10, "#ffd9dc");
        break;
      case "forget-me-not":
        blocks(ctx, leaf, [[30, 26, 4, 34], [19, 38, 13, 4], [33, 46, 13, 4], [22, 53, 12, 4]]);
        flowerPixel(ctx, 18, 18, color, "#f4d36f", 3);
        flowerPixel(ctx, 34, 13, "#a9c9f0", "#f4d36f", 3);
        flowerPixel(ctx, 47, 21, color, "#f4d36f", 3);
        flowerPixel(ctx, 24, 31, "#a9c9f0", "#f4d36f", 3);
        flowerPixel(ctx, 43, 35, color, "#f4d36f", 3);
        break;
      case "bluebell":
        blocks(ctx, leaf, [[13, 13, 4, 27], [28, 10, 4, 26], [43, 17, 4, 24], [16, 31, 12, 4], [32, 29, 12, 4]]);
        blocks(ctx, color, [[8, 36, 12, 7], [10, 42, 8, 5], [23, 33, 12, 7], [25, 39, 8, 5], [38, 37, 12, 7], [40, 43, 8, 5]]);
        blocks(ctx, "#c8d8f1", [[12, 37, 3, 3], [27, 34, 3, 3], [42, 38, 3, 3]]);
        break;
      case "sunflower":
        blocks(ctx, leaf, [[30, 30, 4, 31], [18, 44, 14, 6], [34, 39, 14, 6]]);
        blocks(ctx, color, [[29, 9, 7, 12], [29, 39, 7, 12], [12, 24, 12, 7], [42, 24, 12, 7], [18, 14, 9, 8], [39, 14, 9, 8], [18, 34, 9, 8], [39, 34, 9, 8]]);
        blocks(ctx, "#9a684b", [[25, 21, 15, 15], [28, 18, 9, 4]]);
        blocks(ctx, "#e6a84c", [[28, 24, 4, 4], [34, 29, 4, 4], [25, 31, 4, 4]]);
        break;
      case "clover":
        blocks(ctx, leaf, [[30, 30, 4, 31], [22, 49, 12, 4]]);
        blocks(ctx, color, [[17, 14, 11, 11], [30, 14, 11, 11], [17, 27, 11, 11], [30, 27, 11, 11], [23, 19, 12, 12], [29, 34, 5, 15]]);
        blocks(ctx, "#b8d995", [[20, 17, 4, 4], [33, 17, 4, 4]]);
        break;
      case "poppy":
        blocks(ctx, leaf, [[19, 29, 4, 31], [20, 42, 14, 4], [23, 22, 12, 4], [34, 21, 4, 23], [35, 37, 13, 4]]);
        blocks(ctx, color, [[12, 12, 12, 12], [20, 8, 12, 12], [30, 10, 12, 12], [38, 15, 10, 11], [18, 20, 22, 8]]);
        blocks(ctx, "#5e4d59", [[26, 17, 8, 6], [29, 14, 3, 3]]);
        break;
      case "fairy-mushroom":
        blocks(ctx, "#f4e5ca", [[27, 32, 13, 23], [23, 49, 21, 6]]);
        blocks(ctx, color, [[14, 27, 11, 7], [19, 20, 27, 9], [25, 15, 17, 8], [31, 12, 8, 6], [10, 30, 6, 5], [48, 27, 7, 5]]);
        blocks(ctx, "#fff6df", [[21, 24, 5, 5], [35, 20, 5, 5], [44, 28, 4, 4]]);
        blocks(ctx, "#d889b8", [[15, 32, 12, 2], [25, 34, 18, 2], [43, 31, 10, 2]]);
        blocks(ctx, "#fff7ff", [[21, 19, 4, 2], [31, 14, 4, 2], [40, 22, 3, 2]]);
        break;
      case "glow-mushroom":
        blocks(ctx, "#e5d8bd", [[28, 35, 11, 20], [24, 50, 20, 5]]);
        blocks(ctx, color, [[17, 30, 8, 7], [22, 24, 25, 9], [28, 18, 14, 8], [33, 14, 5, 6], [12, 32, 6, 4], [49, 29, 6, 5]]);
        blocks(ctx, "#d9f3ff", [[24, 27, 4, 4], [37, 22, 4, 4], [44, 30, 4, 4], [32, 37, 4, 4]]);
        blocks(ctx, "#8060b5", [[18, 34, 9, 2], [27, 32, 18, 2], [44, 33, 9, 2]]);
        blocks(ctx, "#fff7ff", [[25, 25, 3, 2], [37, 20, 3, 2], [34, 38, 2, 2]]);
        break;
      case "potted-plant":
        blocks(ctx, leaf, [[30, 24, 4, 21], [17, 24, 14, 5], [33, 18, 14, 5], [20, 15, 10, 5], [36, 11, 10, 5]]);
        blocks(ctx, "#b97579", [[17, 43, 30, 5], [21, 48, 22, 12], [24, 60, 16, 4]]);
        blocks(ctx, color, [[19, 46, 26, 5]]);
        rect(ctx, 25, 51, 4, 4, "#f6d8c2");
        break;
      case "magic-seed":
        blocks(ctx, "#9a704e", [[27, 37, 12, 13], [31, 33, 8, 5]]);
        blocks(ctx, leaf, [[31, 22, 4, 13], [21, 24, 12, 5], [34, 18, 13, 5], [20, 29, 9, 4]]);
        blocks(ctx, color, [[28, 38, 8, 9], [31, 35, 5, 4]]);
        rect(ctx, 31, 41, 3, 3, "#f4e0b7");
        break;
      default:
        throw new Error(`Missing plant artwork for ${id}`);
    }
  }

  function drawCritterSticker(ctx, id, color, detail) {
    switch (id) {
      case "bunny":
        blocks(ctx, color, [[19, 9, 8, 23], [37, 6, 8, 26], [20, 28, 28, 19], [23, 43, 22, 12], [17, 52, 13, 6], [39, 52, 13, 6]]);
        blocks(ctx, detail, [[21, 13, 4, 14], [39, 11, 4, 17], [26, 38, 16, 10], [44, 48, 7, 7]]);
        blocks(ctx, "#554650", [[26, 34, 3, 4], [39, 34, 3, 4]]);
        rect(ctx, 33, 40, 4, 3, "#d88791");
        break;
      case "bee":
        blocks(ctx, "#f6e8df", [[18, 18, 12, 11], [36, 16, 12, 11]]);
        blocks(ctx, color, [[20, 27, 29, 19], [25, 22, 19, 7]]);
        blocks(ctx, "#55484a", [[25, 28, 5, 18], [36, 27, 5, 19], [45, 29, 4, 13]]);
        blocks(ctx, "#493f46", [[31, 20, 3, 8], [39, 20, 3, 8], [48, 30, 5, 3]]);
        blocks(ctx, "#fff1bd", [[18, 16, 5, 4], [47, 18, 5, 4]]);
        break;
      case "butterfly":
        blocks(ctx, color, [[8, 15, 17, 17], [9, 34, 15, 15], [39, 15, 17, 17], [40, 34, 15, 15], [29, 17, 7, 31]]);
        blocks(ctx, detail, [[13, 19, 7, 7], [43, 19, 7, 7], [13, 37, 6, 6], [44, 37, 6, 6], [31, 20, 3, 25]]);
        blocks(ctx, "#786184", [[29, 12, 3, 8], [34, 12, 3, 8]]);
        break;
      case "ladybug":
        blocks(ctx, "#383a42", [[27, 18, 14, 8], [19, 26, 29, 22], [15, 32, 5, 12], [48, 32, 5, 12], [23, 46, 5, 7], [40, 46, 5, 7]]);
        blocks(ctx, color, [[21, 24, 25, 24], [25, 20, 17, 6]]);
        blocks(ctx, "#282c35", [[31, 25, 4, 23], [23, 30, 5, 5], [40, 34, 5, 5], [25, 41, 5, 4], [40, 27, 4, 4]]);
        rect(ctx, 22, 27, 4, 4, "#f3b4b1");
        break;
      case "hedgehog":
        blocks(ctx, detail, [[13, 24, 6, 12], [18, 17, 6, 15], [25, 14, 6, 14], [32, 13, 6, 14], [39, 17, 6, 14], [46, 24, 6, 12]]);
        blocks(ctx, color, [[15, 31, 36, 20], [20, 27, 25, 9], [44, 35, 12, 10]]);
        blocks(ctx, "#f3d9bd", [[44, 38, 12, 8], [49, 36, 8, 6]]);
        blocks(ctx, "#443e43", [[50, 38, 3, 3], [44, 34, 3, 3]]);
        break;
      case "fox":
        blocks(ctx, color, [[15, 23, 9, 17], [20, 12, 7, 18], [39, 12, 7, 18], [40, 23, 10, 17], [21, 30, 27, 20], [24, 45, 22, 10], [45, 43, 12, 9]]);
        blocks(ctx, detail, [[17, 16, 4, 12], [42, 16, 4, 12], [25, 37, 9, 11], [36, 37, 9, 11], [46, 38, 11, 7]]);
        blocks(ctx, "#4c4145", [[26, 32, 3, 4], [39, 32, 3, 4], [32, 42, 5, 4]]);
        blocks(ctx, "#fff0d6", [[27, 40, 7, 6], [36, 40, 7, 6]]);
        break;
      case "deer":
        blocks(ctx, color, [[15, 30, 29, 18], [29, 20, 18, 18], [39, 21, 8, 14], [19, 46, 5, 12], [38, 45, 5, 13]]);
        blocks(ctx, detail, [[30, 11, 4, 12], [40, 10, 4, 12], [26, 8, 5, 7], [33, 15, 6, 5], [39, 7, 5, 7], [45, 14, 6, 5]]);
        blocks(ctx, "#f2dfc4", [[26, 31, 4, 4], [34, 36, 4, 4], [22, 40, 4, 4], [39, 28, 4, 4], [45, 27, 5, 5]]);
        rect(ctx, 47, 31, 4, 4, "#554650");
        break;
      case "frog":
        blocks(ctx, color, [[14, 31, 36, 19], [19, 22, 11, 14], [36, 21, 12, 14], [10, 46, 12, 9], [44, 46, 12, 9]]);
        blocks(ctx, "#b6d995", [[20, 23, 9, 9], [37, 22, 9, 9], [18, 49, 8, 5], [40, 49, 8, 5]]);
        blocks(ctx, "#425048", [[23, 26, 4, 5], [40, 25, 4, 5]]);
        blocks(ctx, "#4c7554", [[24, 39, 16, 3], [27, 42, 10, 3]]);
        break;
      case "mouse":
        blocks(ctx, color, [[14, 20, 16, 16], [36, 18, 16, 17], [22, 27, 28, 22], [28, 46, 18, 9]]);
        blocks(ctx, detail, [[18, 23, 8, 8], [40, 22, 8, 8], [29, 34, 13, 10], [48, 40, 7, 3], [54, 43, 7, 3]]);
        blocks(ctx, "#55464d", [[29, 33, 3, 3], [40, 33, 3, 3], [35, 39, 4, 3]]);
        blocks(ctx, "#c88992", [[8, 47, 5, 5], [11, 49, 5, 5], [16, 50, 5, 4]]);
        break;
      case "squirrel":
        blocks(ctx, color, [[16, 28, 24, 25], [21, 19, 19, 18], [22, 13, 6, 10], [34, 13, 6, 10], [37, 34, 18, 9], [43, 22, 12, 13], [50, 20, 8, 17]]);
        blocks(ctx, detail, [[45, 23, 7, 8], [49, 27, 5, 8], [28, 37, 8, 11], [18, 49, 10, 6]]);
        blocks(ctx, "#654b42", [[26, 29, 3, 3], [36, 29, 3, 3]]);
        blocks(ctx, "#a9794f", [[46, 11, 8, 10], [44, 9, 12, 4], [47, 7, 6, 4]]);
        break;
      case "snail":
        blocks(ctx, color, [[10, 43, 43, 10], [39, 34, 11, 14], [44, 24, 3, 12], [51, 24, 3, 12]]);
        blocks(ctx, detail, [[18, 23, 25, 25], [22, 18, 17, 8], [24, 28, 14, 14], [29, 32, 9, 7]]);
        blocks(ctx, "#f4dcaf", [[31, 29, 6, 4], [26, 38, 5, 4]]);
        blocks(ctx, "#4d454a", [[43, 28, 3, 3], [50, 28, 3, 3]]);
        break;
      case "bird":
        blocks(ctx, color, [[17, 28, 27, 20], [29, 18, 17, 17], [22, 23, 11, 10], [26, 46, 4, 9], [37, 46, 4, 9]]);
        blocks(ctx, detail, [[23, 32, 17, 12], [43, 29, 9, 5], [12, 31, 8, 13]]);
        blocks(ctx, "#4f4546", [[34, 25, 3, 3]]);
        blocks(ctx, "#d9ac64", [[47, 31, 9, 4], [51, 34, 5, 3], [25, 53, 11, 3], [36, 53, 11, 3]]);
        break;
      case "raccoon":
        blocks(ctx, color, [[17, 28, 31, 23], [20, 18, 8, 13], [38, 18, 8, 13], [43, 43, 14, 7], [52, 40, 7, 8], [50, 50, 8, 6]]);
        blocks(ctx, detail, [[19, 31, 27, 8], [44, 44, 8, 5], [51, 41, 6, 4], [52, 51, 5, 3]]);
        blocks(ctx, "#413d45", [[24, 33, 7, 5], [35, 33, 7, 5], [27, 29, 3, 3], [38, 29, 3, 3]]);
        blocks(ctx, "#efe0cf", [[27, 34, 3, 3], [37, 34, 3, 3]]);
        break;
      case "bear":
        blocks(ctx, color, [[16, 29, 32, 24], [20, 18, 10, 13], [36, 18, 10, 13], [20, 46, 8, 10], [38, 46, 8, 10]]);
        blocks(ctx, detail, [[23, 23, 5, 6], [38, 23, 5, 6], [24, 36, 16, 13], [17, 37, 6, 11], [43, 37, 6, 11]]);
        blocks(ctx, "#51464a", [[25, 31, 3, 4], [38, 31, 3, 4], [31, 37, 5, 4]]);
        break;
      case "moth":
        blocks(ctx, color, [[7, 21, 19, 18], [10, 39, 15, 12], [38, 21, 19, 18], [39, 39, 15, 12], [28, 24, 8, 26]]);
        blocks(ctx, detail, [[12, 25, 8, 8], [43, 25, 8, 8], [14, 42, 7, 5], [43, 42, 7, 5], [30, 28, 4, 17]]);
        blocks(ctx, "#554b63", [[29, 18, 3, 8], [34, 18, 3, 8], [25, 15, 5, 4], [36, 15, 5, 4]]);
        break;
      default:
        throw new Error(`Missing critter artwork for ${id}`);
    }
  }

  function drawAccessorySticker(ctx, id, color, detail) {
    switch (id) {
      case "hair-bow":
        blocks(ctx, color, [[10, 22, 14, 14], [14, 16, 11, 7], [39, 22, 14, 14], [39, 16, 11, 7], [23, 24, 18, 12], [20, 35, 10, 18], [34, 35, 10, 18]]);
        blocks(ctx, detail, [[14, 23, 7, 7], [42, 23, 7, 7], [29, 26, 6, 8]]);
        break;
      case "flower-crown":
        blocks(ctx, detail, [[12, 31, 5, 15], [17, 43, 7, 5], [23, 48, 9, 4], [32, 49, 9, 4], [41, 45, 8, 4], [48, 36, 5, 12], [15, 27, 5, 8], [23, 21, 5, 8], [32, 18, 5, 8], [41, 22, 5, 8], [48, 28, 5, 8]]);
        flowerPixel(ctx, 17, 29, color, "#f2cd72", 3);
        flowerPixel(ctx, 25, 23, "#f0c2d4", "#e7bb67", 3);
        flowerPixel(ctx, 34, 20, color, "#f2cd72", 3);
        flowerPixel(ctx, 43, 24, "#f0c2d4", "#e7bb67", 3);
        flowerPixel(ctx, 50, 30, color, "#f2cd72", 3);
        break;
      case "pretty-dress":
        blocks(ctx, color, [[25, 12, 8, 9], [32, 12, 8, 9], [19, 20, 25, 9], [22, 27, 19, 8], [15, 34, 34, 6], [12, 40, 40, 8], [17, 48, 31, 6]]);
        blocks(ctx, detail, [[29, 16, 7, 5], [27, 28, 11, 4], [21, 40, 4, 8], [31, 40, 4, 8], [41, 40, 4, 8]]);
        blocks(ctx, "#c47e9e", [[14, 47, 36, 4], [27, 23, 12, 4]]);
        break;
      case "cardigan":
        blocks(ctx, color, [[18, 18, 12, 11], [34, 18, 12, 11], [15, 27, 12, 25], [37, 27, 12, 25], [26, 27, 12, 25], [11, 27, 8, 20], [45, 27, 8, 20]]);
        blocks(ctx, detail, [[27, 29, 9, 4], [27, 37, 4, 4], [27, 45, 4, 4], [17, 42, 9, 4], [38, 42, 8, 4]]);
        blocks(ctx, "#f6e8d8", [[29, 34, 3, 3], [29, 42, 3, 3], [29, 50, 3, 3]]);
        break;
      case "bonnet":
        blocks(ctx, color, [[15, 28, 34, 8], [18, 21, 30, 8], [22, 15, 23, 8], [27, 11, 14, 7], [12, 34, 40, 6], [17, 39, 7, 10], [44, 39, 7, 10]]);
        blocks(ctx, detail, [[18, 31, 31, 4], [28, 19, 13, 4], [11, 48, 8, 6], [45, 48, 8, 6]]);
        blocks(ctx, "#f2dfd0", [[24, 23, 4, 4], [38, 23, 4, 4]]);
        break;
      case "little-shoes":
        blocks(ctx, color, [[9, 35, 19, 13], [14, 29, 14, 8], [35, 35, 19, 13], [39, 29, 14, 8], [7, 47, 23, 5], [33, 47, 23, 5]]);
        blocks(ctx, detail, [[15, 37, 7, 4], [41, 37, 7, 4], [20, 31, 6, 4], [45, 31, 6, 4]]);
        blocks(ctx, "#f7e8d4", [[11, 49, 14, 2], [37, 49, 14, 2]]);
        break;
      case "handbag":
        blocks(ctx, color, [[14, 27, 36, 26], [18, 23, 28, 7], [20, 17, 4, 8], [42, 17, 4, 8]]);
        blocks(ctx, detail, [[18, 31, 28, 4], [28, 34, 8, 7], [22, 44, 20, 4]]);
        blocks(ctx, "#f1d59c", [[30, 35, 4, 4], [28, 20, 8, 3]]);
        break;
      case "ribbon":
        blocks(ctx, color, [[8, 19, 24, 8], [13, 27, 8, 7], [20, 34, 8, 7], [27, 41, 8, 7], [34, 34, 8, 7], [41, 27, 8, 7], [47, 19, 10, 8]]);
        blocks(ctx, detail, [[10, 21, 19, 3], [27, 36, 8, 3], [43, 29, 8, 3], [18, 29, 7, 3]]);
        break;
      case "necklace":
        blocks(ctx, color, [[12, 16, 4, 12], [16, 28, 4, 9], [20, 37, 4, 8], [24, 45, 8, 4], [32, 48, 8, 4], [40, 45, 8, 4], [44, 37, 4, 8], [48, 28, 4, 9], [52, 16, 4, 12]]);
        blocks(ctx, detail, [[27, 47, 10, 5], [29, 52, 6, 5], [30, 57, 4, 4], [13, 20, 3, 3], [53, 20, 3, 3]]);
        break;
      case "earrings":
        blocks(ctx, color, [[18, 18, 5, 12], [17, 30, 8, 8], [19, 38, 4, 7], [40, 18, 5, 12], [39, 30, 8, 8], [41, 38, 4, 7]]);
        blocks(ctx, detail, [[18, 42, 6, 8], [40, 42, 6, 8], [19, 49, 4, 5], [41, 49, 4, 5]]);
        blocks(ctx, "#f8edda", [[19, 20, 2, 5], [41, 20, 2, 5]]);
        break;
      case "pocket-watch":
        blocks(ctx, color, [[29, 8, 7, 5], [31, 13, 4, 7], [28, 18, 12, 5], [19, 24, 30, 28], [23, 20, 22, 5], [23, 51, 22, 5], [28, 56, 12, 4]]);
        blocks(ctx, "#fff0cf", [[24, 29, 20, 18], [27, 26, 14, 3]]);
        blocks(ctx, detail, [[32, 31, 3, 10], [34, 39, 9, 3], [30, 26, 3, 3], [38, 26, 3, 3]]);
        blocks(ctx, "#e8c578", [[33, 9, 3, 3], [20, 31, 3, 4], [44, 42, 3, 4]]);
        break;
      case "tiny-clock":
        blocks(ctx, color, [[17, 15, 30, 35], [22, 10, 20, 6], [12, 21, 5, 8], [47, 21, 5, 8], [21, 50, 5, 7], [38, 50, 5, 7]]);
        blocks(ctx, "#fff0cf", [[22, 21, 20, 22]]);
        blocks(ctx, detail, [[31, 24, 3, 10], [34, 32, 7, 3], [26, 45, 3, 3], [36, 45, 3, 3]]);
        blocks(ctx, "#e9c775", [[30, 12, 4, 3], [20, 18, 3, 3], [42, 18, 3, 3]]);
        break;
      case "key":
        blocks(ctx, color, [[12, 19, 18, 18], [17, 14, 8, 28], [27, 26, 27, 6], [46, 31, 5, 12], [53, 31, 5, 8]]);
        blocks(ctx, detail, [[17, 24, 8, 8], [32, 28, 16, 2], [47, 33, 2, 7], [54, 33, 2, 5]]);
        blocks(ctx, "#fff0cf", [[19, 26, 4, 4]]);
        break;
      case "locket":
        blocks(ctx, color, [[29, 12, 6, 8], [26, 20, 12, 6], [20, 26, 24, 9], [24, 35, 16, 9], [28, 44, 8, 8], [31, 52, 3, 6]]);
        blocks(ctx, detail, [[26, 29, 5, 5], [34, 29, 5, 5], [30, 36, 5, 5]]);
        blocks(ctx, "#f4d18c", [[31, 16, 4, 5], [30, 28, 4, 3]]);
        break;
      case "friendship-bracelet":
        blocks(ctx, color, [[16, 16, 7, 7], [23, 23, 7, 7], [30, 30, 7, 7], [37, 37, 7, 7], [44, 44, 7, 7], [20, 43, 7, 7], [27, 36, 7, 7], [34, 29, 7, 7], [41, 22, 7, 7], [48, 15, 7, 7]]);
        blocks(ctx, detail, [[18, 18, 3, 3], [25, 25, 3, 3], [32, 32, 3, 3], [39, 39, 3, 3], [46, 46, 3, 3]]);
        blocks(ctx, "#f0d477", [[24, 40, 5, 5], [39, 19, 5, 5]]);
        break;
      default:
        throw new Error(`Missing accessory artwork for ${id}`);
    }
  }

  function drawTreasureSticker(ctx, id, color, detail) {
    switch (id) {
      case "crystal":
        blocks(ctx, color, [[26, 10, 12, 42], [14, 27, 13, 26], [37, 22, 14, 31]]);
        blocks(ctx, detail, [[30, 15, 4, 31], [18, 32, 4, 16], [41, 27, 4, 20], [25, 52, 26, 5]]);
        blocks(ctx, "#8060b5", [[35, 13, 3, 34], [22, 34, 3, 16], [46, 28, 3, 20], [28, 51, 22, 3]]);
        blocks(ctx, "#a9c9f5", [[27, 15, 3, 17], [15, 30, 3, 11], [38, 25, 3, 12]]);
        blocks(ctx, "#fff7ff", [[28, 12, 2, 9], [16, 29, 2, 6], [39, 24, 2, 7], [32, 16, 2, 5]]);
        break;
      case "gemstone":
        blocks(ctx, color, [[20, 18, 24, 8], [14, 26, 36, 17], [20, 43, 24, 8], [26, 51, 12, 5]]);
        blocks(ctx, detail, [[23, 22, 18, 4], [19, 29, 8, 11], [32, 29, 12, 11], [24, 42, 16, 6]]);
        blocks(ctx, "#8060b5", [[40, 29, 7, 11], [34, 42, 9, 5], [26, 47, 12, 3]]);
        blocks(ctx, "#a9c9f5", [[20, 29, 5, 8], [27, 23, 10, 2]]);
        blocks(ctx, "#fff7ff", [[24, 24, 5, 2], [21, 30, 2, 5]]);
        break;
      case "pearl":
        blocks(ctx, "#d5c6bb", [[17, 38, 14, 14], [29, 25, 15, 15], [39, 39, 14, 14], [24, 47, 13, 12]]);
        blocks(ctx, color, [[18, 35, 14, 14], [30, 22, 15, 15], [40, 36, 14, 14], [25, 44, 13, 12], [33, 39, 11, 12]]);
        blocks(ctx, "#fff8ec", [[20, 38, 5, 5], [32, 25, 5, 5], [42, 39, 5, 5], [27, 47, 4, 4]]);
        break;
      case "seashell":
        blocks(ctx, color, [[29, 14, 8, 12], [21, 20, 8, 8], [37, 20, 8, 8], [16, 27, 8, 8], [42, 27, 8, 8], [13, 35, 42, 16], [19, 51, 30, 5]]);
        blocks(ctx, detail, [[30, 26, 4, 24], [23, 29, 4, 21], [37, 29, 4, 21], [17, 37, 4, 12], [43, 37, 4, 12], [22, 53, 24, 3]]);
        break;
      case "feather":
        blocks(ctx, color, [[30, 9, 10, 10], [23, 17, 18, 8], [18, 25, 25, 8], [14, 33, 28, 8], [18, 41, 20, 8], [22, 49, 13, 7]]);
        blocks(ctx, detail, [[31, 14, 4, 39], [22, 27, 10, 4], [35, 23, 9, 4], [18, 35, 13, 4], [34, 34, 9, 4], [22, 43, 10, 4]]);
        blocks(ctx, "#e5d9ef", [[31, 16, 3, 7], [20, 29, 6, 3], [36, 25, 6, 3]]);
        break;
      case "acorn":
        blocks(ctx, color, [[24, 23, 18, 25], [20, 28, 26, 16], [23, 18, 20, 7], [18, 21, 28, 8], [29, 14, 8, 7], [31, 10, 4, 6]]);
        blocks(ctx, detail, [[21, 23, 7, 6], [29, 22, 7, 6], [37, 23, 7, 6], [28, 31, 4, 11], [20, 29, 4, 8]]);
        blocks(ctx, "#f1d7a4", [[28, 35, 4, 6]]);
        break;
      case "tiny-bottle":
        blocks(ctx, color, [[27, 10, 10, 7], [29, 17, 6, 7], [22, 24, 20, 25], [18, 29, 4, 15], [42, 29, 4, 15], [25, 49, 14, 5]]);
        blocks(ctx, detail, [[25, 32, 14, 12], [29, 28, 6, 4], [22, 26, 3, 7], [39, 26, 3, 7]]);
        blocks(ctx, "#f4fbef", [[24, 27, 3, 8], [31, 12, 3, 3]]);
        break;
      case "glass-marble":
        blocks(ctx, "#9db9d9", [[25, 12, 15, 5], [17, 17, 31, 7], [12, 24, 41, 22], [17, 46, 31, 7], [25, 53, 15, 5]]);
        blocks(ctx, color, [[25, 17, 17, 7], [17, 24, 27, 7], [25, 31, 22, 8], [17, 39, 31, 7], [24, 46, 16, 5]]);
        blocks(ctx, detail, [[21, 21, 7, 6], [29, 29, 5, 4], [39, 39, 5, 4]]);
        rect(ctx, 21, 20, 4, 4, "#fff5e3");
        break;
      case "little-bell":
        blocks(ctx, color, [[28, 12, 10, 7], [31, 19, 5, 7], [22, 26, 23, 20], [18, 44, 31, 6], [28, 50, 12, 5]]);
        blocks(ctx, detail, [[26, 30, 14, 5], [24, 37, 19, 5], [31, 51, 5, 4]]);
        rect(ctx, 31, 29, 4, 4, "#fff1bd");
        break;
      case "star-charm":
        blocks(ctx, color, [[29, 10, 8, 12], [24, 20, 6, 9], [36, 20, 6, 9], [13, 28, 17, 8], [36, 28, 17, 8], [21, 35, 22, 8], [25, 43, 14, 7], [29, 50, 7, 5], [30, 6, 5, 5]]);
        blocks(ctx, detail, [[31, 21, 4, 21], [18, 29, 11, 4], [37, 29, 11, 4]]);
        rect(ctx, 31, 29, 4, 4, "#fff5cf");
        break;
      case "fairy-dust-jar":
        blocks(ctx, color, [[25, 12, 14, 7], [28, 19, 8, 6], [19, 25, 26, 25], [15, 31, 4, 14], [45, 31, 4, 14], [23, 50, 18, 5]]);
        blocks(ctx, detail, [[22, 29, 20, 15], [27, 10, 10, 4]]);
        blocks(ctx, "#f9e99c", [[25, 32, 3, 3], [35, 36, 3, 3], [29, 41, 3, 3], [38, 30, 3, 3], [25, 24, 3, 3]]);
        break;
      case "pressed-flower":
        blocks(ctx, "#f3e7d4", [[12, 10, 40, 44], [17, 15, 30, 34]]);
        blocks(ctx, detail, [[31, 28, 3, 16], [22, 38, 10, 3], [34, 35, 9, 3]]);
        flowerPixel(ctx, 32, 23, color, "#e6bf71", 3);
        blocks(ctx, "#fff9ec", [[17, 15, 4, 4], [42, 45, 4, 4]]);
        break;
      case "antique-key":
        blocks(ctx, color, [[13, 16, 19, 7], [21, 9, 7, 7], [10, 23, 7, 8], [17, 29, 32, 6], [42, 34, 6, 11], [50, 34, 6, 7]]);
        blocks(ctx, detail, [[17, 18, 9, 4], [24, 31, 17, 2], [44, 36, 2, 6], [52, 36, 2, 4]]);
        blocks(ctx, "#e8c779", [[17, 12, 4, 4], [30, 17, 4, 4], [21, 23, 4, 4]]);
        break;
      default:
        throw new Error(`Missing treasure artwork for ${id}`);
    }
  }

  function drawScenerySticker(ctx, id, color, detail) {
    switch (id) {
      case "lavender-meadow":
        blocks(ctx, "#dce8f3", [[8, 12, 48, 23], [3, 21, 58, 18]]);
        blocks(ctx, "#a9badc", [[9, 19, 13, 5], [30, 13, 14, 5], [47, 22, 10, 5]]);
        blocks(ctx, "#9dbc83", [[5, 37, 54, 15], [12, 33, 18, 7], [35, 30, 19, 9]]);
        blocks(ctx, "#64875d", [[4, 49, 56, 7]]);
        for (const [x, y] of [[12, 37], [21, 41], [30, 35], [42, 40], [52, 34]]) {
          blocks(ctx, "#8171af", [[x, y, 4, 8], [x - 3, y + 3, 3, 4], [x + 4, y + 4, 3, 4]]);
          pixel(ctx, x + 1, y + 1, "#d7c6ec", 2);
        }
        break;
      case "mushroom-forest":
        blocks(ctx, "#a8c3a0", [[4, 17, 15, 24], [24, 11, 16, 29], [45, 16, 15, 24]]);
        blocks(ctx, "#6e8d70", [[8, 25, 7, 17], [28, 20, 8, 21], [49, 24, 7, 18]]);
        blocks(ctx, "#78966b", [[3, 42, 58, 12], [0, 51, 64, 6]]);
        blocks(ctx, "#e29caa", [[10, 35, 16, 7], [13, 31, 10, 6], [36, 39, 18, 6], [40, 35, 10, 5]]);
        blocks(ctx, "#f5e5cd", [[15, 41, 6, 9], [42, 44, 7, 7], [20, 44, 7, 7]]);
        blocks(ctx, "#fff0cf", [[15, 34, 3, 3], [22, 35, 3, 3], [42, 38, 3, 3]]);
        break;
      case "butterfly-garden":
        blocks(ctx, "#d8e9e9", [[5, 10, 54, 27], [10, 17, 43, 20]]);
        blocks(ctx, "#87a975", [[3, 39, 58, 14], [0, 51, 64, 7]]);
        blocks(ctx, "#b8c88c", [[8, 35, 48, 8]]);
        for (const [x, y, c] of [[13, 39, "#e98bab"], [26, 35, "#f5d477"], [44, 40, "#9d8bd2"], [53, 35, "#e98bab"]]) {
          blocks(ctx, "#56845a", [[x + 3, y + 5, 3, 10]]);
          flowerPixel(ctx, x, y, c, "#f5d477", 3);
        }
        blocks(ctx, "#e7a5cf", [[14, 17, 8, 7], [20, 21, 5, 6], [25, 17, 8, 7], [21, 20, 5, 8]]);
        blocks(ctx, "#90c4d2", [[40, 14, 7, 7], [46, 18, 5, 6], [51, 14, 7, 7], [47, 18, 5, 8]]);
        rect(ctx, 22, 20, 4, 4, "#6d5b70");
        rect(ctx, 47, 17, 4, 4, "#6d5b70");
        break;
      case "moonlit-pond":
        blocks(ctx, "#626d96", [[7, 8, 50, 27], [2, 17, 60, 25]]);
        blocks(ctx, "#e8dcae", [[42, 9, 11, 11], [38, 13, 4, 7], [51, 13, 4, 7]]);
        blocks(ctx, "#486c82", [[5, 37, 54, 15], [12, 34, 40, 6]]);
        blocks(ctx, "#94c8d0", [[14, 40, 15, 3], [34, 46, 17, 3], [23, 51, 11, 2]]);
        blocks(ctx, "#66876b", [[0, 48, 13, 8], [50, 46, 14, 10]]);
        blocks(ctx, "#d7cfa6", [[16, 36, 3, 3], [28, 34, 3, 3], [51, 32, 3, 3]]);
        break;
      case "flower-cottage":
        blocks(ctx, "#9ab17c", [[4, 40, 56, 14], [0, 51, 64, 7]]);
        blocks(ctx, "#f0d7b6", [[18, 27, 29, 22], [15, 32, 35, 17]]);
        blocks(ctx, "#bd7b82", [[13, 27, 37, 7], [20, 21, 24, 7], [26, 16, 12, 6], [10, 32, 8, 5], [48, 32, 7, 5]]);
        blocks(ctx, "#825d5a", [[29, 36, 8, 13], [22, 32, 7, 7], [39, 32, 7, 7]]);
        blocks(ctx, "#b9dbe0", [[24, 34, 4, 4], [41, 34, 4, 4]]);
        for (const [x, y, c] of [[10, 43, "#e58ca5"], [19, 47, "#f0d275"], [45, 45, "#9d89c7"], [54, 41, "#e58ca5"]]) {
          blocks(ctx, "#5e875c", [[x + 2, y + 4, 3, 8]]);
          flowerPixel(ctx, x, y, c, "#f4d276", 2);
        }
        break;
      case "enchanted-greenhouse":
        blocks(ctx, "#91aa91", [[8, 48, 48, 8], [13, 54, 38, 4]]);
        blocks(ctx, "#83b8bc", [[14, 22, 36, 29], [20, 14, 24, 8], [26, 9, 12, 6]]);
        blocks(ctx, "#dceee4", [[17, 25, 11, 20], [36, 24, 12, 20]]);
        blocks(ctx, "#728a7c", [[11, 47, 42, 5], [14, 21, 4, 30], [48, 21, 4, 30], [30, 19, 4, 32], [19, 14, 26, 4]]);
        blocks(ctx, "#6a9967", [[20, 38, 4, 10], [38, 35, 4, 13], [28, 33, 4, 15]]);
        blocks(ctx, "#9abf78", [[16, 33, 8, 4], [34, 29, 10, 4], [24, 27, 8, 4]]);
        blocks(ctx, "#ebd18a", [[21, 30, 3, 3], [39, 26, 3, 3], [29, 24, 3, 3], [44, 38, 3, 3]]);
        break;
      case "cherry-grove":
        blocks(ctx, "#dae7ee", [[6, 8, 52, 29], [2, 21, 60, 23]]);
        blocks(ctx, "#92a977", [[0, 42, 64, 15]]);
        blocks(ctx, "#775c57", [[13, 27, 8, 24], [29, 22, 8, 30], [46, 28, 7, 23]]);
        blocks(ctx, "#e9a9c5", [[5, 13, 16, 14], [10, 8, 14, 10], [23, 16, 15, 12], [28, 10, 14, 11], [40, 14, 17, 13], [43, 9, 13, 9]]);
        blocks(ctx, "#f4c8d8", [[12, 15, 4, 4], [27, 18, 4, 4], [37, 13, 4, 4], [47, 17, 4, 4], [21, 29, 3, 3], [55, 33, 3, 3]]);
        blocks(ctx, "#f6e8ed", [[7, 39, 3, 3], [34, 46, 3, 3], [52, 39, 3, 3]]);
        break;
      case "fairy-village":
        blocks(ctx, "#d9e2ef", [[4, 10, 56, 27], [0, 20, 64, 22]]);
        blocks(ctx, "#91a979", [[0, 39, 64, 17], [0, 52, 64, 6]]);
        blocks(ctx, "#dcae9b", [[7, 31, 15, 15], [25, 23, 16, 23], [44, 30, 14, 16]]);
        blocks(ctx, "#886b84", [[5, 30, 19, 6], [23, 22, 20, 6], [42, 29, 18, 6]]);
        blocks(ctx, "#a88fc1", [[10, 25, 9, 6], [29, 17, 9, 6], [47, 24, 8, 6]]);
        blocks(ctx, "#76575b", [[13, 37, 5, 9], [31, 35, 6, 11], [49, 38, 5, 8]]);
        blocks(ctx, "#f6dc9e", [[9, 37, 3, 4], [27, 29, 4, 4], [36, 28, 4, 4], [46, 36, 3, 4]]);
        blocks(ctx, "#67865e", [[3, 43, 4, 7], [21, 46, 4, 5], [41, 45, 4, 6], [58, 43, 4, 7]]);
        break;
      case "crystal-cave":
        blocks(ctx, "#544f78", [[6, 10, 52, 10], [2, 17, 14, 21], [48, 16, 14, 23], [8, 33, 48, 17]]);
        blocks(ctx, "#342f57", [[15, 20, 34, 25], [19, 15, 25, 7]]);
        blocks(ctx, "#8d7ebd", [[18, 29, 8, 20], [27, 22, 8, 28], [40, 28, 9, 21], [11, 37, 7, 13]]);
        blocks(ctx, "#b4a1dd", [[20, 32, 3, 10], [29, 25, 3, 13], [43, 31, 3, 11]]);
        blocks(ctx, "#86c4d2", [[32, 35, 8, 15], [35, 29, 5, 8], [52, 37, 6, 12]]);
        blocks(ctx, "#d5c9e8", [[34, 37, 3, 8], [54, 39, 2, 6]]);
        break;
      case "autumn-woodland":
        blocks(ctx, "#d7b889", [[4, 10, 56, 28], [0, 20, 64, 23]]);
        blocks(ctx, "#9f9169", [[0, 41, 64, 16], [0, 52, 64, 6]]);
        blocks(ctx, "#765d4b", [[12, 25, 7, 27], [30, 18, 8, 34], [48, 27, 7, 25]]);
        blocks(ctx, "#d27d50", [[5, 16, 17, 15], [10, 10, 15, 12], [24, 12, 18, 14], [29, 7, 17, 12], [43, 17, 17, 14], [46, 11, 15, 10]]);
        blocks(ctx, "#e7b45f", [[9, 19, 5, 5], [19, 14, 4, 4], [31, 14, 5, 5], [39, 10, 4, 4], [49, 20, 5, 5]]);
        blocks(ctx, "#c77a4f", [[7, 43, 4, 3], [22, 48, 5, 3], [41, 43, 4, 3], [56, 48, 4, 3]]);
        break;
      case "snowy-garden":
        blocks(ctx, "#c8d8e3", [[4, 9, 56, 29], [0, 20, 64, 22]]);
        blocks(ctx, "#f1f0eb", [[0, 39, 64, 18], [4, 34, 17, 8], [40, 33, 20, 9]]);
        blocks(ctx, "#8d9f9b", [[14, 24, 5, 16], [45, 21, 5, 17]]);
        blocks(ctx, "#77967c", [[10, 21, 13, 10], [41, 19, 15, 11]]);
        blocks(ctx, "#f5e4d8", [[27, 38, 10, 11], [29, 32, 7, 8]]);
        blocks(ctx, "#e6c6bd", [[29, 34, 2, 2], [34, 34, 2, 2]]);
        blocks(ctx, "#92beca", [[15, 17, 3, 3], [34, 15, 3, 3], [53, 28, 3, 3], [7, 30, 3, 3], [39, 46, 3, 3]]);
        break;
      case "starry-garden":
        blocks(ctx, "#535d88", [[4, 8, 56, 32], [0, 18, 64, 25]]);
        blocks(ctx, "#e7d99f", [[11, 13, 8, 8], [15, 9, 8, 8], [19, 13, 8, 8]]);
        blocks(ctx, "#fff0ba", [[14, 12, 4, 4]]);
        blocks(ctx, "#e7d99f", [[8, 27, 3, 3], [32, 15, 3, 3], [44, 25, 3, 3], [54, 12, 3, 3], [27, 31, 3, 3]]);
        blocks(ctx, "#7d986f", [[0, 40, 64, 17], [0, 52, 64, 6]]);
        blocks(ctx, "#597a5e", [[9, 34, 7, 12], [48, 34, 7, 12]]);
        blocks(ctx, "#c3ae85", [[29, 40, 8, 17], [23, 49, 20, 5]]);
        blocks(ctx, "#d69aa8", [[8, 39, 4, 4], [51, 39, 4, 4], [14, 45, 4, 4], [47, 46, 4, 4]]);
        break;
      default:
        throw new Error(`Missing scenery artwork for ${id}`);
    }
  }

  function drawMagicalAccents(ctx, id) {
    const accents = {
      "pink-rose": [[21, 16], [44, 25], [17, 37]],
      "bellflower": [[8, 35], [49, 37], [31, 8]],
      "lavender": [[11, 14], [52, 20], [28, 6]],
      "daisy": [[19, 17], [43, 19], [49, 38]],
      "tulip": [[18, 15], [45, 28], [25, 39]],
      "forget-me-not": [[13, 13], [49, 15], [52, 32]],
      "bluebell": [[9, 32], [48, 36], [31, 7]],
      "sunflower": [[17, 12], [46, 14], [50, 37]],
      "clover": [[14, 16], [46, 20], [19, 41]],
      "poppy": [[11, 11], [46, 16], [49, 36]],
      "fairy-mushroom": [[13, 25], [48, 27], [31, 8]],
      "glow-mushroom": [[12, 31], [49, 27], [31, 10]],
      "potted-plant": [[14, 19], [48, 14], [50, 39]],
      "magic-seed": [[21, 22], [45, 18], [25, 51]],
      "bunny": [[14, 13], [49, 11], [51, 47]],
      "bee": [[14, 15], [50, 15], [50, 48]],
      "butterfly": [[6, 13], [54, 14], [31, 8]],
      "ladybug": [[17, 23], [47, 23], [49, 50]],
      "hedgehog": [[12, 20], [51, 22], [54, 43]],
      "fox": [[13, 12], [47, 12], [54, 47]],
      "deer": [[24, 7], [49, 9], [50, 45]],
      "frog": [[10, 26], [51, 27], [32, 16]],
      "mouse": [[12, 18], [52, 18], [55, 48]],
      "squirrel": [[13, 12], [54, 18], [52, 48]],
      "snail": [[15, 20], [48, 20], [53, 51]],
      "bird": [[14, 24], [49, 21], [42, 49]],
      "raccoon": [[14, 18], [48, 17], [56, 52]],
      "bear": [[15, 16], [47, 16], [50, 49]],
      "moth": [[6, 17], [55, 16], [31, 9]],
      "hair-bow": [[8, 19], [54, 18], [32, 12]],
      "flower-crown": [[10, 29], [54, 28], [32, 10]],
      "pretty-dress": [[12, 35], [51, 35], [32, 8]],
      "cardigan": [[12, 23], [52, 23], [31, 12]],
      "bonnet": [[10, 26], [54, 26], [31, 8]],
      "little-shoes": [[7, 34], [55, 34], [31, 20]],
      "handbag": [[11, 25], [52, 25], [31, 12]],
      "ribbon": [[7, 18], [56, 18], [31, 51]],
      "necklace": [[10, 17], [53, 17], [31, 53]],
      "earrings": [[15, 18], [44, 18], [31, 51]],
      "pocket-watch": [[17, 20], [47, 20], [32, 58]],
      "tiny-clock": [[14, 18], [50, 18], [32, 54]],
      "key": [[10, 16], [54, 27], [32, 48]],
      "locket": [[24, 16], [40, 16], [31, 57]],
      "friendship-bracelet": [[13, 15], [49, 15], [32, 52]],
      "crystal": [[14, 25], [49, 20], [32, 7]],
      "gemstone": [[13, 25], [50, 25], [31, 53]],
      "pearl": [[15, 35], [49, 37], [32, 17]],
      "seashell": [[10, 32], [53, 32], [31, 10]],
      "feather": [[17, 20], [47, 25], [31, 7]],
      "acorn": [[19, 18], [44, 18], [31, 8]],
      "tiny-bottle": [[15, 25], [49, 25], [32, 8]],
      "glass-marble": [[12, 23], [51, 30], [32, 9]],
      "little-bell": [[15, 27], [49, 27], [32, 8]],
      "star-charm": [[15, 27], [49, 27], [32, 5]],
      "fairy-dust-jar": [[13, 28], [50, 28], [32, 8]],
      "pressed-flower": [[9, 12], [51, 49], [32, 8]],
      "antique-key": [[8, 14], [56, 29], [30, 7]],
      "lavender-meadow": [[7, 15], [53, 17], [31, 29]],
      "mushroom-forest": [[8, 13], [55, 15], [31, 10]],
      "butterfly-garden": [[8, 12], [54, 12], [31, 30]],
      "moonlit-pond": [[9, 11], [33, 17], [55, 30]],
      "flower-cottage": [[10, 21], [53, 25], [31, 13]],
      "enchanted-greenhouse": [[12, 12], [50, 12], [32, 17]],
      "cherry-grove": [[8, 12], [55, 12], [32, 30]],
      "fairy-village": [[8, 15], [54, 14], [32, 11]],
      "crystal-cave": [[8, 13], [53, 15], [31, 10]],
      "autumn-woodland": [[8, 12], [53, 12], [31, 6]],
      "snowy-garden": [[8, 15], [53, 15], [32, 28]],
      "starry-garden": [[8, 9], [54, 20], [32, 28]]
    };

    (accents[id] || []).forEach(([x, y], index) => {
        const shade = index % 3 === 0 ? "#fff7ff" : index % 3 === 1 ? "#d9d5ed" : "#a9c9f5";
        drawPixelSparkle(ctx, Math.min(56, x), Math.min(56, y), shade, 2);
    });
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

    if (plantIds.has(artId)) {
      drawPlantSticker(ctx, artId, color, detail);
    } else if (critterIds.has(artId)) {
      drawCritterSticker(ctx, artId, color, detail);
    } else if (accessoryIds.has(artId)) {
      drawAccessorySticker(ctx, artId, color, detail);
    } else if (treasureIds.has(artId)) {
      drawTreasureSticker(ctx, artId, color, detail);
    } else if (sceneryIds.has(artId)) {
      drawScenerySticker(ctx, artId, color, detail);
    } else {
      throw new Error(`Missing artwork category for ${artId}`);
    }

    polishSprite(ctx);

    if (magical) {
      drawPixelSparkle(ctx, 9, 12, "#fff7ff", 2);
      drawPixelSparkle(ctx, 50, 11, "#d9d5ed", 2);
      drawPixelSparkle(ctx, 47, 47, "#a9c9f5", 2);
      drawPixelSparkle(ctx, 12, 48, "#d9d5ed", 2);
      drawPixelSparkle(ctx, 32, 5, "#fff7ff", 2);
      drawMagicalAccents(ctx, artId);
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
    drawCover: drawCoverArt,
    has: (id) => Boolean(drawings[id]),
    ids: () => Object.keys(drawings)
  };
})();
