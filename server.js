import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const CATALOG = new Map([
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

const OPERATING_FEE_RATES = {
  easy: 0.04,
  medium: 0.08,
  hard: 0.12
};

const app = express();
app.use(express.json({ limit: "256kb" }));

// Firebase Web API keys are public client identifiers, not service-account secrets.
// Keep the environment override for projects that rotate or customize their web config.
app.get("/firebase-config.js", (_req, res) => {
  const config = {
    apiKey: process.env.FIREBASE_API_KEY || "AIzaSyATPFktJFXZrr0eqFtJyk3xMzVxSklTl8",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "sunvale-shop-tycoon.firebaseapp.com",
    projectId: process.env.FIREBASE_PROJECT_ID || "sunvale-shop-tycoon",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "sunvale-shop-tycoon.firebasestorage.app",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "1065229779022",
    appId: process.env.FIREBASE_APP_ID || "1:1065229779022:web:9c1c63c372ea84ea37c31f",
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-9LCC997PTQ"
  };
  res.type("application/javascript");
  res.setHeader("Cache-Control", "no-store");
  res.send(`window.__FIREBASE_CONFIG__ = ${JSON.stringify(config)};`);
});

app.get("/api/version", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({
    version: process.env.VERCEL_GIT_COMMIT_SHA || process.env.APP_VERSION || "dev"
  });
});

app.get("/sw.js", (_req, res, next) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  next();
});
app.get("/manifest.json", (_req, res, next) => {
  res.setHeader("Cache-Control", "no-cache");
  next();
});

app.post("/api/market/validate-checkout", (req, res) => {
  const { cart, playerLevel = 1, playerCash = 0, currentBagUsed = 0, bagCapacity = 40, marketStock = {} } = req.body || {};

  if (!Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ valid: false, error: "Your shopping cart is empty." });
  }

  const merged = new Map();
  for (const entry of cart) {
    if (!entry || typeof entry.productId !== "string") continue;
    if (typeof entry.quantity !== "number" || !Number.isInteger(entry.quantity) || entry.quantity <= 0) {
      return res.status(400).json({ valid: false, error: "Product quantities must be positive whole numbers." });
    }
    merged.set(entry.productId, (merged.get(entry.productId) || 0) + entry.quantity);
  }

  if (merged.size === 0) {
    return res.status(400).json({ valid: false, error: "Your shopping cart has no valid items." });
  }
  if (merged.size > 8) {
    return res.status(400).json({ valid: false, error: "Checkout supports up to 8 distinct products per order." });
  }

  const normalizedItems = [];
  let totalCost = 0;
  let totalUnits = 0;

  for (const [productId, quantity] of merged.entries()) {
    const product = CATALOG.get(productId);
    if (!product) {
      return res.status(400).json({ valid: false, error: `Unknown product "${productId}" cannot be purchased.` });
    }
    if (playerLevel < product.unlockLevel) {
      return res.status(400).json({ valid: false, error: `${product.name} unlocks at Player Level ${product.unlockLevel}.` });
    }
    const availableStock = Math.max(0, Math.floor(marketStock[productId] ?? 0));
    if (availableStock <= 0) {
      return res.status(400).json({ valid: false, error: `${product.name} is currently out of stock.` });
    }
    if (quantity > availableStock) {
      return res.status(400).json({ valid: false, error: `Only ${availableStock} units of ${product.name} are available in stock.` });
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
    return res.status(400).json({ valid: false, error: "Not enough space in your carrying bag." });
  }
  if (totalCost > playerCash) {
    return res.status(400).json({ valid: false, error: "Insufficient funds for this wholesale order." });
  }

  return res.json({
    valid: true,
    totalCost,
    totalUnits,
    normalizedItems
  });
});

app.post("/api/shop/validate-sale", (req, res) => {
  const { productId, quantity, unitSellPrice, difficultyTier = "easy", availableShelfQty = 0 } = req.body || {};
  const product = CATALOG.get(productId);
  if (!product) {
    return res.status(400).json({ valid: false, error: "Unknown catalog item." });
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return res.status(400).json({ valid: false, error: "Invalid purchase quantity." });
  }
  if (availableShelfQty <= 0) {
    return res.status(400).json({ valid: false, error: "Product is out of stock on that shelf." });
  }

  const effectiveQty = Math.min(quantity, availableShelfQty);
  const clampedPrice = typeof unitSellPrice === "number" && Number.isFinite(unitSellPrice) && unitSellPrice >= 1
    ? Math.min(product.maxRetailPrice, Math.round(unitSellPrice))
    : product.suggestedRetail;

  const feeRate = OPERATING_FEE_RATES[difficultyTier] ?? OPERATING_FEE_RATES.easy;
  const grossRevenue = clampedPrice * effectiveQty;
  const operatingExpense = Math.round(grossRevenue * feeRate);
  const netProfit = grossRevenue - product.wholesalePrice * effectiveQty - operatingExpense;

  return res.json({
    valid: true,
    grossRevenue,
    operatingExpense,
    netProfit
  });
});

// Only expose the application shell and explicit public PWA assets.
// Do not publish server source, Firestore rules, package metadata, or env examples.
const publicPaths = new Set(["/", "/index.html", "/manifest.json", "/sw.js", "/pwa.js"]);
app.use((req, res, next) => {
  let pathname = req.path;
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    return res.sendStatus(400);
  }
  if (publicPaths.has(pathname) || pathname.startsWith("/icons/")) return next();
  return res.sendStatus(404);
});
app.use(express.static(__dirname, { index: "index.html", dotfiles: "ignore" }));

app.listen(PORT, HOST, () => {
  console.log(`Sunvale Shop Tycoon listening on http://${HOST}:${PORT}`);
});
