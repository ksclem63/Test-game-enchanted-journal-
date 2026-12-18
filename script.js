const coverScreen = document.getElementById("coverScreen");
const journalScreen = document.getElementById("journalScreen");
const homeSpread = journalScreen.querySelector(".journal:not(.collection-view)");
const collectionView = document.getElementById("collectionView");
const discoveryOverlay = document.getElementById("discoveryOverlay");
const toast = document.getElementById("toast");
const storageKey = "enchanted-journal-progress-v1";

const categories = window.STICKER_CATEGORIES;
const rarityOrder = ["Common", "Uncommon", "Rare", "Very rare"];
const rarityWeights = { Common: 50, Uncommon: 28, Rare: 16, "Very rare": 6 };
const stickers = categories.flatMap((category) =>
  category.items.flatMap((item) => {
    const rarityIndex = rarityOrder.indexOf(item.rarity);
    return [
      { ...item, categoryId: category.id, categoryName: category.name, id: item.id, isMagical: false },
      {
        ...item,
        id: `${item.id}-enchanted`,
        name: `Magical ${item.name}`,
        description: item.magicalDescription,
        categoryId: category.id,
        categoryName: category.name,
        rarity: rarityOrder[Math.min(rarityIndex + 1, rarityOrder.length - 1)],
        isMagical: true,
        magical: true
      }
    ];
  })
);
const stickerById = new Map(stickers.map((sticker) => [sticker.id, sticker]));
const state = {
  discoveredIds: [],
  recentIds: [],
  dailyDate: null,
  pendingId: null
};
let persistenceAvailable = true;
let selectedCategory = "all";

const progressSummary = document.getElementById("progressSummary");
const recentDiscoveries = document.getElementById("recentDiscoveries");
const collectionTitle = document.getElementById("collectionTitle");
const collectionDescription = document.getElementById("collectionDescription");
const collectionCount = document.getElementById("collectionCount");
const categoryTabs = document.getElementById("categoryTabs");
const stickerGrid = document.getElementById("stickerGrid");
const discoveryArt = document.getElementById("discoveryArt");
const discoveryEyebrow = document.getElementById("discoveryEyebrow");
const discoveryTitle = document.getElementById("discoveryTitle");
const discoveryRarity = document.getElementById("discoveryRarity");
const discoveryDescription = document.getElementById("discoveryDescription");
const placeSticker = document.getElementById("placeSticker");
const plantDetailOverlay = document.getElementById("plantDetailOverlay");
const plantDetailTabs = document.getElementById("plantDetailTabs");
const plantDetailArt = document.getElementById("plantDetailArt");
const plantDetailStatus = document.getElementById("plantDetailStatus");
const plantDetailTitle = document.getElementById("plantDetailTitle");
const plantDetailDescription = document.getElementById("plantDetailDescription");
const plantDetailAppearance = document.getElementById("plantDetailAppearance");
const plantDetailAbilities = document.getElementById("plantDetailAbilities");
const plantDetailProducts = document.getElementById("plantDetailProducts");

const coverPixelArt = document.getElementById("coverPixelArt");
const coverPixelContext = coverPixelArt.getContext("2d");
coverPixelContext.imageSmoothingEnabled = false;
coverPixelContext.drawImage(window.StickerArt.drawCover(), 0, 0);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return;

    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.discoveredIds)) {
      throw new Error("Saved collection has an unexpected format.");
    }

    state.discoveredIds = [...new Set(parsed.discoveredIds.filter((id) => stickerById.has(id)))];
    state.recentIds = Array.isArray(parsed.recentIds)
      ? [...new Set(parsed.recentIds.filter((id) => stickerById.has(id) && state.discoveredIds.includes(id)))].slice(0, 4)
      : [];
    state.dailyDate = typeof parsed.dailyDate === "string" ? parsed.dailyDate : null;
    state.pendingId = stickerById.has(parsed.pendingId) && !state.discoveredIds.includes(parsed.pendingId)
      ? parsed.pendingId
      : null;
  } catch (error) {
    persistenceAvailable = false;
    showToast("Saved progress couldn't be read. You can still play, but progress may not save.");
    console.error("Unable to load journal progress:", error);
  }
}

function saveProgress() {
  if (!persistenceAvailable) {
    showToast("Progress is only saved for this visit because browser storage is unavailable.");
    return;
  }

  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    persistenceAvailable = false;
    showToast("Progress couldn't be saved in this browser.");
    console.error("Unable to save journal progress:", error);
  }
}

function makeArtwork(item, extraClass = "") {
  const isMagical = Boolean(item.isMagical ?? item.magical);
  const wrapper = document.createElement("span");
  wrapper.className = `sticker-art${isMagical ? " magical" : ""} ${extraClass}`.trim();
  const picture = window.StickerArt.draw(item.art, isMagical);
  if (!picture) throw new Error(`Missing sticker artwork: ${item.art}`);
  picture.setAttribute("aria-hidden", "true");
  wrapper.append(picture);
  return wrapper;
}

function updateDashboard() {
  progressSummary.replaceChildren();
  for (const category of categories) {
    const total = category.items.length * 2;
    const found = state.discoveredIds.filter((id) => stickerById.get(id)?.categoryId === category.id).length;
    const item = document.createElement("button");
    item.className = "collection-item";
    item.type = "button";
    item.setAttribute("aria-label", `${category.name}: ${found} of ${total} stickers`);
    item.append(makeArtwork({ art: category.icon }, "progress-art"));
    const count = document.createElement("strong");
    count.textContent = `${found}/${total}`;
    item.append(count);
    item.addEventListener("click", () => openCollection(category.id));
    progressSummary.append(item);
  }

  recentDiscoveries.replaceChildren();
  const recent = state.recentIds.map((id) => stickerById.get(id)).filter(Boolean).slice(0, 2);
  if (recent.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-recent";
    empty.textContent = "Your first sticker is waiting to be found!";
    recentDiscoveries.append(empty);
    return;
  }

  for (const sticker of recent) {
    const card = document.createElement("article");
    card.className = "recent-card";
    card.append(makeArtwork(sticker));
    const name = document.createElement("strong");
    name.textContent = sticker.name;
    const category = document.createElement("small");
    category.textContent = sticker.categoryName;
    card.append(name, category);
    recentDiscoveries.append(card);
  }
}

function renderCollection() {
  const category = categories.find((entry) => entry.id === selectedCategory);
  const shownCategories = category ? [category] : categories;
  collectionTitle.textContent = category ? category.name : "My Sticker Journal";
  collectionDescription.textContent = category
    ? category.description
    : "Choose a page and see which stickers you've found.";

  categoryTabs.replaceChildren();
  const allTab = document.createElement("button");
  allTab.className = `category-tab${selectedCategory === "all" ? " active" : ""}`;
  allTab.type = "button";
  allTab.textContent = "All Pages";
  allTab.addEventListener("click", () => selectCategory("all"));
  categoryTabs.append(allTab);

  for (const entry of categories) {
    const tab = document.createElement("button");
    tab.className = `category-tab${selectedCategory === entry.id ? " active" : ""}`;
    tab.type = "button";
    tab.textContent = entry.name;
    tab.addEventListener("click", () => selectCategory(entry.id));
    categoryTabs.append(tab);
  }

  const availableStickers = shownCategories.flatMap((entry) =>
    entry.items.flatMap((item) => stickers.filter((sticker) => sticker.id === item.id || sticker.id === `${item.id}-enchanted`))
  );
  const foundCount = availableStickers.filter((sticker) => state.discoveredIds.includes(sticker.id)).length;
  collectionCount.textContent = `${foundCount} of ${availableStickers.length} unique stickers collected`;
  stickerGrid.replaceChildren();

  for (const sticker of availableStickers) {
    const found = state.discoveredIds.includes(sticker.id);
    const tile = document.createElement("article");
    tile.className = `sticker-tile${found ? " found" : " undiscovered"}${sticker.isMagical ? " magical" : ""}`;
    const plantEntry = window.PLANT_JOURNAL?.find((entry) => entry.id === sticker.id.replace("-enchanted", ""));
    if (plantEntry) {
      tile.tabIndex = 0;
      tile.setAttribute("role", "button");
      tile.setAttribute("aria-label", `Open ${sticker.name} journal details`);
      const openPlantDetails = () => openPlantDetail(plantEntry.id);
      tile.addEventListener("click", openPlantDetails);
      tile.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openPlantDetails();
        }
      });
    }
    tile.append(makeArtwork(sticker));
    const name = document.createElement("strong");
    name.textContent = found ? sticker.name : "Undiscovered";
    const detail = document.createElement("small");
    detail.textContent = found ? `${sticker.rarity} · ${sticker.isMagical ? "Magical" : "Normal"}` : "Keep exploring";
    tile.append(name, detail);
    stickerGrid.append(tile);
  }
}

function selectCategory(categoryId) {
  selectedCategory = categoryId;
  renderCollection();
}

function openPlantDetail(itemId) {
  const tabs = window.getPlantJournalTabs(itemId);
  if (!tabs.length) return;

  plantDetailTabs.replaceChildren();
  tabs.forEach((tab) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "plant-detail-tab";
    button.textContent = tab.version === "magical" ? "Magical" : "Normal";
    button.addEventListener("click", () => renderPlantDetailTab(tab));
    plantDetailTabs.append(button);
  });
  renderPlantDetailTab(tabs[0]);
  plantDetailOverlay.classList.remove("is-hidden");
  document.getElementById("dismissPlantDetail").focus();
}

function renderPlantDetailTab(tab) {
  const discoveredId = tab.version === "magical" ? `${tab.id.replace("-magical", "")}-enchanted` : tab.id.replace("-normal", "");
  const discovered = state.discoveredIds.includes(discoveredId);

  [...plantDetailTabs.children].forEach((button) => {
    button.classList.toggle("active", button.textContent.toLowerCase() === tab.version);
  });
  plantDetailArt.replaceChildren(makeArtwork({ art: tab.art, isMagical: tab.version === "magical" }, "plant-detail-sticker"));
  plantDetailStatus.textContent = discovered ? "Discovered" : "Undiscovered";
  plantDetailStatus.className = `plant-detail-status${discovered ? " discovered" : ""}`;
  plantDetailTitle.textContent = tab.name;
  plantDetailDescription.textContent = tab.description;
  plantDetailAppearance.textContent = tab.appearance;

  plantDetailAbilities.replaceChildren();
  tab.abilities.forEach((ability) => {
    const li = document.createElement("li");
    li.textContent = ability;
    plantDetailAbilities.append(li);
  });
  plantDetailProducts.replaceChildren();
  tab.products.forEach((product) => {
    const li = document.createElement("li");
    li.textContent = product;
    plantDetailProducts.append(li);
  });

  const journalEntry = window.PLANT_JOURNAL?.find((entry) => entry.id === tab.id.replace(/-(?:normal|magical)$/u, ""));
  if (journalEntry?.processing?.length) {
    const processingNames = {
      "flower-oil": "Flower oil",
      dry: "Dry",
      mix: "Mix",
      roast: "Roast",
      plant: "Plant"
    };
    journalEntry.processing.forEach((processing) => {
      const li = document.createElement("li");
      li.textContent = processingNames[processing] ?? processing;
      plantDetailProducts.append(li);
    });
  }
}

function openCollection(categoryId = "all") {
  selectedCategory = categoryId;
  homeSpread.classList.add("is-hidden");
  collectionView.classList.remove("is-hidden");
  renderCollection();
}

function returnToHome() {
  collectionView.classList.add("is-hidden");
  homeSpread.classList.remove("is-hidden");
}

function displayPendingSticker() {
  const sticker = stickerById.get(state.pendingId);
  if (!sticker) return;

  discoveryArt.replaceChildren(makeArtwork(sticker));
  discoveryArt.className = `sticker-art discovery-sticker${sticker.isMagical ? " magical" : ""}`;
  discoveryEyebrow.textContent = sticker.isMagical ? "A magical find!" : "A new find!";
  discoveryTitle.textContent = sticker.name;
  discoveryRarity.textContent = sticker.rarity;
  discoveryRarity.className = `discovery-rarity rarity-${sticker.rarity.toLowerCase().replaceAll(" ", "-")}`;
  discoveryDescription.textContent = sticker.description;
  discoveryOverlay.classList.remove("is-hidden");
  placeSticker.focus();
}

function chooseSticker() {
  const candidates = stickers.filter((sticker) => !state.discoveredIds.includes(sticker.id));
  if (candidates.length === 0) {
    showToast("Your sticker book is complete! Every unique sticker is collected.");
    return null;
  }

  const totalWeight = candidates.reduce((sum, sticker) => sum + rarityWeights[sticker.rarity], 0);
  let choice = Math.random() * totalWeight;
  for (const sticker of candidates) {
    choice -= rarityWeights[sticker.rarity];
    if (choice < 0) return sticker;
  }
  return candidates[candidates.length - 1];
}

function startDiscovery(isDaily = false) {
  if (state.pendingId) {
    displayPendingSticker();
    return;
  }
  if (isDaily && state.dailyDate === todayKey()) {
    showToast("Today's discovery has already been added to your journal.");
    return;
  }

  const sticker = chooseSticker();
  if (!sticker) return;
  state.pendingId = sticker.id;
  if (isDaily) state.dailyDate = todayKey();
  saveProgress();
  displayPendingSticker();
}

function collectPendingSticker() {
  const sticker = stickerById.get(state.pendingId);
  if (!sticker) {
    discoveryOverlay.classList.add("is-hidden");
    showToast("That discovery is no longer available. Try exploring again.");
    return;
  }

  if (!state.discoveredIds.includes(sticker.id)) {
    state.discoveredIds.push(sticker.id);
    state.recentIds = [sticker.id, ...state.recentIds.filter((id) => id !== sticker.id)].slice(0, 4);
  }
  state.pendingId = null;
  saveProgress();
  discoveryOverlay.classList.add("is-hidden");
  updateDashboard();
  renderCollection();
  showToast(`${sticker.name} was added to its journal page!`);
}

function openJournal() {
  coverScreen.classList.add("is-hidden");
  journalScreen.classList.remove("is-hidden");
}

function closeJournal() {
  journalScreen.classList.add("is-hidden");
  coverScreen.classList.remove("is-hidden");
}

document.getElementById("openJournal").addEventListener("click", openJournal);
document.getElementById("closeJournal").addEventListener("click", closeJournal);
document.getElementById("backToHome").addEventListener("click", returnToHome);
document.getElementById("collectionBack").addEventListener("click", returnToHome);
document.getElementById("dismissDiscovery").addEventListener("click", () => {
  discoveryOverlay.classList.add("is-hidden");
});
placeSticker.addEventListener("click", collectPendingSticker);
document.getElementById("dismissPlantDetail").addEventListener("click", () => {
  plantDetailOverlay.classList.add("is-hidden");
});

document.querySelectorAll(".activity-card").forEach((card) => {
  card.addEventListener("click", () => {
    switch (card.dataset.action) {
      case "explore":
        startDiscovery();
        break;
      case "daily":
        startDiscovery(true);
        break;
      case "collection":
        openCollection();
        break;
      case "plants":
      case "critters":
      case "treasures":
        openCollection(card.dataset.action);
        break;
      default:
        showToast("That journal page is not available yet.");
    }
  });
});

loadProgress();
updateDashboard();
renderCollection();
