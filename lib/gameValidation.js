export const SUNVALE_PROJECT_ID = "sunvale-shop-tycoon";

export const DEFAULT_FIREBASE_CONFIG = Object.freeze({
  apiKey: "AIzaSyATPFktJFXZrr0eqfFtJyk3xMzVxSklTl8",
  authDomain: "sunvale-shop-tycoon.firebaseapp.com",
  projectId: SUNVALE_PROJECT_ID,
  storageBucket: "sunvale-shop-tycoon.firebasestorage.app",
  messagingSenderId: "1065229779022",
  appId: "1:1065229779022:web:9c1c63c372ea84ea37c31f",
  measurementId: "G-9LCC997PTQ"
});

function pickCleanEnv(env, keys) {
  if (!env || typeof env !== "object") return "";
  for (const key of keys) {
    const raw = env[key];
    if (typeof raw !== "string") continue;
    const cleaned = raw.trim().replace(/^(['"])(.*)\1$/, "$2").trim();
    if (!cleaned || /^(your_|replace_|changeme|placeholder|undefined|null)/i.test(cleaned)) {
      continue;
    }
    return cleaned;
  }
  return "";
}

export function resolvePublicFirebaseConfig(env = process.env) {
  const candidateProjectId = pickCleanEnv(env, [
    "FIREBASE_PROJECT_ID",
    "VITE_FIREBASE_PROJECT_ID",
    "NEXT_PUBLIC_FIREBASE_PROJECT_ID"
  ]);

  // Never allow any external or mismatched project ID override to replace sunvale-shop-tycoon.
  if (candidateProjectId && candidateProjectId !== SUNVALE_PROJECT_ID) {
    return { ...DEFAULT_FIREBASE_CONFIG };
  }

  // Only inspect Firebase Web App API key variables; never confuse GOOGLE_API_KEY or GEMINI_API_KEY with Firebase Web config.
  const candidateApiKey = pickCleanEnv(env, [
    "FIREBASE_API_KEY",
    "VITE_FIREBASE_API_KEY",
    "NEXT_PUBLIC_FIREBASE_API_KEY"
  ]);
  const validCandidateKey = candidateApiKey && candidateApiKey.length >= 20 ? candidateApiKey : "";

  return {
    apiKey: validCandidateKey || DEFAULT_FIREBASE_CONFIG.apiKey,
    authDomain:
      pickCleanEnv(env, ["FIREBASE_AUTH_DOMAIN", "VITE_FIREBASE_AUTH_DOMAIN", "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"]) ||
      DEFAULT_FIREBASE_CONFIG.authDomain,
    projectId: SUNVALE_PROJECT_ID,
    storageBucket:
      pickCleanEnv(env, ["FIREBASE_STORAGE_BUCKET", "VITE_FIREBASE_STORAGE_BUCKET", "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"]) ||
      DEFAULT_FIREBASE_CONFIG.storageBucket,
    messagingSenderId:
      pickCleanEnv(env, [
        "FIREBASE_MESSAGING_SENDER_ID",
        "VITE_FIREBASE_MESSAGING_SENDER_ID",
        "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"
      ]) || DEFAULT_FIREBASE_CONFIG.messagingSenderId,
    appId:
      pickCleanEnv(env, ["FIREBASE_APP_ID", "VITE_FIREBASE_APP_ID", "NEXT_PUBLIC_FIREBASE_APP_ID"]) ||
      DEFAULT_FIREBASE_CONFIG.appId,
    measurementId:
      pickCleanEnv(env, ["FIREBASE_MEASUREMENT_ID", "VITE_FIREBASE_MEASUREMENT_ID", "NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID"]) ||
      DEFAULT_FIREBASE_CONFIG.measurementId
  };
}

export const CATALOG = new Map([
  ["prod_apple_crate", { name: "Orchard Apple Crate", wholesalePrice: 18, suggestedRetail: 28, maxRetailPrice: 55, unlockLevel: 1 }],
  ["prod_citrus_box", { name: "Valencia Citrus Pack", wholesalePrice: 22, suggestedRetail: 34, maxRetailPrice: 65, unlockLevel: 1 }],
  ["prod_vine_tomato", { name: "Vine Tomato Basket", wholesalePrice: 16, suggestedRetail: 25, maxRetailPrice: 48, unlockLevel: 1 }],
  ["prod_sourdough", { name: "Country Sourdough Loaf", wholesalePrice: 12, suggestedRetail: 20, maxRetailPrice: 40, unlockLevel: 1 }],
  ["prod_brioche_box", { name: "Cinnamon Brioche Box", wholesalePrice: 20, suggestedRetail: 32, maxRetailPrice: 60, unlockLevel: 2 }],
  ["prod_espresso_tin", { name: "Sunvale Roast Beans", wholesalePrice: 30, suggestedRetail: 48, maxRetailPrice: 85, unlockLevel: 2 }],
  ["prod_cedar_candle", { name: "Cedarwood Soy Candle", wholesalePrice: 24, suggestedRetail: 40, maxRetailPrice: 75, unlockLevel: 2 }],
  ["prod_ceramic_vase", { name: "Glazed Stoneware Vase", wholesalePrice: 45, suggestedRetail: 74, maxRetailPrice: 130, unlockLevel: 3 }],
  ["prod_picnic_throw", { name: "Woven Picnic Throw", wholesalePrice: 55, suggestedRetail: 88, maxRetailPrice: 150, unlockLevel: 3 }],
  ["prod_desk_fan", { name: "Breeze Mini Desk Fan", wholesalePrice: 40, suggestedRetail: 64, maxRetailPrice: 110, unlockLevel: 3 }],
  ["prod_desk_lamp", { name: "Nordic Studio Lamp", wholesalePrice: 85, suggestedRetail: 135, maxRetailPrice: 220, unlockLevel: 4 }],
  ["prod_mini_speaker", { name: "Pocket Hi-Fi Speaker", wholesalePrice: 110, suggestedRetail: 175, maxRetailPrice: 280, unlockLevel: 4 }]
]);

export const OPERATING_FEE_RATES = Object.freeze({
  easy: 0.04,
  medium: 0.08,
  hard: 0.12
});

export function validateCheckoutPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { status: 400, payload: { valid: false, error: "Invalid request payload." } };
  }

  const {
    cart,
    playerLevel = 1,
    playerCash = 0,
    currentBagUsed = 0,
    bagCapacity = 40,
    marketStock = {}
  } = body;

  if (!Array.isArray(cart) || cart.length === 0) {
    return { status: 400, payload: { valid: false, error: "Your shopping cart is empty." } };
  }

  if (typeof playerLevel !== "number" || !Number.isFinite(playerLevel) || playerLevel < 1) {
    return { status: 400, payload: { valid: false, error: "Invalid player level." } };
  }
  if (typeof playerCash !== "number" || !Number.isFinite(playerCash) || playerCash < 0) {
    return { status: 400, payload: { valid: false, error: "Invalid player balance." } };
  }
  if (typeof currentBagUsed !== "number" || !Number.isInteger(currentBagUsed) || currentBagUsed < 0) {
    return { status: 400, payload: { valid: false, error: "Invalid bag usage count." } };
  }
  if (typeof bagCapacity !== "number" || !Number.isInteger(bagCapacity) || bagCapacity < 40 || bagCapacity > 200) {
    return { status: 400, payload: { valid: false, error: "Invalid bag capacity." } };
  }
  if (!marketStock || typeof marketStock !== "object" || Array.isArray(marketStock)) {
    return { status: 400, payload: { valid: false, error: "Invalid market stock state." } };
  }

  const merged = new Map();
  for (const entry of cart) {
    if (!entry || typeof entry.productId !== "string" || entry.productId.trim().length === 0) {
      return { status: 400, payload: { valid: false, error: "Each cart item must include a valid product ID." } };
    }
    if (typeof entry.quantity !== "number" || !Number.isInteger(entry.quantity) || entry.quantity <= 0 || entry.quantity > 200) {
      return { status: 400, payload: { valid: false, error: "Product quantities must be positive whole numbers." } };
    }
    merged.set(entry.productId, (merged.get(entry.productId) || 0) + entry.quantity);
  }

  if (merged.size === 0) {
    return { status: 400, payload: { valid: false, error: "Your shopping cart has no valid items." } };
  }
  if (merged.size > 8) {
    return { status: 400, payload: { valid: false, error: "Checkout supports up to 8 distinct products per order." } };
  }

  const normalizedItems = [];
  let totalCost = 0;
  let totalUnits = 0;

  for (const [productId, quantity] of merged.entries()) {
    const product = CATALOG.get(productId);
    if (!product) {
      return { status: 400, payload: { valid: false, error: `Unknown product "${productId}" cannot be purchased.` } };
    }
    if (Math.floor(playerLevel) < product.unlockLevel) {
      return { status: 400, payload: { valid: false, error: `${product.name} unlocks at Player Level ${product.unlockLevel}.` } };
    }
    const rawStock = marketStock[productId];
    const availableStock = typeof rawStock === "number" && Number.isFinite(rawStock)
      ? Math.max(0, Math.floor(rawStock))
      : 0;
    if (availableStock <= 0) {
      return { status: 400, payload: { valid: false, error: `${product.name} is currently out of stock.` } };
    }
    if (quantity > availableStock) {
      return { status: 400, payload: { valid: false, error: `Only ${availableStock} units of ${product.name} are available in stock.` } };
    }
    const lineTotal = product.wholesalePrice * quantity;
    totalCost += lineTotal;
    totalUnits += quantity;
    normalizedItems.push({
      productId,
      name: product.name,
      quantity,
      unitPrice: product.wholesalePrice,
      lineTotal
    });
  }

  if (currentBagUsed + totalUnits > bagCapacity) {
    return { status: 400, payload: { valid: false, error: "Not enough space in your carrying bag." } };
  }
  if (totalCost > playerCash) {
    return { status: 400, payload: { valid: false, error: "Insufficient funds for this wholesale order." } };
  }

  return {
    status: 200,
    payload: {
      valid: true,
      totalCost,
      totalUnits,
      normalizedItems
    }
  };
}

export function validateSalePayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { status: 400, payload: { valid: false, error: "Invalid request payload." } };
  }

  const {
    productId,
    quantity,
    unitSellPrice,
    difficultyTier = "easy",
    availableShelfQty = 0
  } = body;

  const product = typeof productId === "string" ? CATALOG.get(productId) : null;
  if (!product) {
    return { status: 400, payload: { valid: false, error: "Unknown catalog item." } };
  }
  if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity <= 0 || quantity > 16) {
    return { status: 400, payload: { valid: false, error: "Invalid purchase quantity." } };
  }
  if (typeof availableShelfQty !== "number" || !Number.isInteger(availableShelfQty) || availableShelfQty <= 0) {
    return { status: 400, payload: { valid: false, error: "Product is out of stock on that shelf." } };
  }

  const effectiveQty = Math.min(quantity, availableShelfQty);
  const clampedPrice = typeof unitSellPrice === "number" && Number.isFinite(unitSellPrice) && unitSellPrice >= 1
    ? Math.min(product.maxRetailPrice, Math.round(unitSellPrice))
    : product.suggestedRetail;

  const feeRate = OPERATING_FEE_RATES[difficultyTier] ?? OPERATING_FEE_RATES.easy;
  const grossRevenue = clampedPrice * effectiveQty;
  const operatingExpense = Math.round(grossRevenue * feeRate);
  const netProfit = grossRevenue - product.wholesalePrice * effectiveQty - operatingExpense;

  return {
    status: 200,
    payload: {
      valid: true,
      grossRevenue,
      operatingExpense,
      netProfit
    }
  };
}
