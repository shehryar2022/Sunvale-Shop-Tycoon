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
  ["prod_apple_crate", {"name":"Orchard Apple Crate","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":55,"unlockLevel":1}],
  ["prod_citrus_box", {"name":"Valencia Citrus Pack","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":65,"unlockLevel":1}],
  ["prod_vine_tomato", {"name":"Vine Tomato Basket","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":48,"unlockLevel":1}],
  ["prod_sourdough", {"name":"Country Sourdough Loaf","wholesalePrice":12,"suggestedRetail":20,"maxRetailPrice":40,"unlockLevel":1}],
  ["prod_brioche_box", {"name":"Cinnamon Brioche Box","wholesalePrice":20,"suggestedRetail":32,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_espresso_tin", {"name":"Sunvale Roast Beans","wholesalePrice":30,"suggestedRetail":48,"maxRetailPrice":85,"unlockLevel":2}],
  ["prod_cedar_candle", {"name":"Cedarwood Soy Candle","wholesalePrice":24,"suggestedRetail":40,"maxRetailPrice":75,"unlockLevel":2}],
  ["prod_ceramic_vase", {"name":"Glazed Stoneware Vase","wholesalePrice":45,"suggestedRetail":74,"maxRetailPrice":130,"unlockLevel":3}],
  ["prod_picnic_throw", {"name":"Woven Picnic Throw","wholesalePrice":55,"suggestedRetail":88,"maxRetailPrice":150,"unlockLevel":3}],
  ["prod_desk_fan", {"name":"Breeze Mini Desk Fan","wholesalePrice":40,"suggestedRetail":64,"maxRetailPrice":110,"unlockLevel":3}],
  ["prod_desk_lamp", {"name":"Nordic Studio Lamp","wholesalePrice":85,"suggestedRetail":135,"maxRetailPrice":220,"unlockLevel":4}],
  ["prod_mini_speaker", {"name":"Pocket Hi-Fi Speaker","wholesalePrice":110,"suggestedRetail":175,"maxRetailPrice":280,"unlockLevel":4}],
  ["prod_fv_bananas", {"name":"Cavendish Banana Bunch","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_fv_strawberries", {"name":"Fresh Strawberry Punnet","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":1}],
  ["prod_fv_green_grapes", {"name":"Seedless Green Grapes","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":2}],
  ["prod_fv_red_grapes", {"name":"Crimson Red Grapes","wholesalePrice":21,"suggestedRetail":33,"maxRetailPrice":58,"unlockLevel":2}],
  ["prod_fv_blueberries", {"name":"Wild Blueberry Pack","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_fv_mangoes", {"name":"Golden Mango Duo","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":3}],
  ["prod_fv_pineapple", {"name":"Tropical Sweet Pineapple","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":3}],
  ["prod_fv_watermelon", {"name":"Mini Seedless Watermelon","wholesalePrice":25,"suggestedRetail":39,"maxRetailPrice":68,"unlockLevel":4}],
  ["prod_fv_lemons", {"name":"Meyer Lemon Mesh","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":2}],
  ["prod_fv_avocados", {"name":"Hass Avocado Trio","wholesalePrice":28,"suggestedRetail":44,"maxRetailPrice":77,"unlockLevel":4}],
  ["prod_fv_carrots", {"name":"Baby Carrot Bunch","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":1}],
  ["prod_fv_broccoli", {"name":"Organic Broccoli Crowns","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":2}],
  ["prod_fv_bell_peppers", {"name":"Sweet Bell Pepper Trio","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_fv_cucumbers", {"name":"Crisp Garden Cucumbers","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_fv_potatoes", {"name":"Yukon Gold Potato Sack","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":3}],
  ["prod_fv_red_onions", {"name":"Sweet Red Onion Bag","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":2}],
  ["prod_fv_peaches", {"name":"Orchard White Peaches","wholesalePrice":27,"suggestedRetail":42,"maxRetailPrice":74,"unlockLevel":5}],
  ["prod_md_whole_milk", {"name":"Fresh Whole Milk","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":1}],
  ["prod_md_skim_milk", {"name":"Low-Fat 2% Milk","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":1}],
  ["prod_md_almond_milk", {"name":"Roasted Almond Milk","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":2}],
  ["prod_md_farm_eggs", {"name":"Free-Range Eggs (12)","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":1}],
  ["prod_md_butter_block", {"name":"Creamery Salted Butter","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_md_cheddar_wedge", {"name":"Aged Cheddar Block","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_md_mozzarella", {"name":"Fresh Mozzarella Pack","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_md_greek_yogurt", {"name":"Vanilla Greek Yogurt","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_md_cream_cheese", {"name":"Whipped Cream Cheese","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":2}],
  ["prod_md_heavy_cream", {"name":"Barista Whipping Cream","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":3}],
  ["prod_md_chicken_breast", {"name":"Chicken Breast Fillets","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":2}],
  ["prod_md_beef_mince", {"name":"Prime Ground Beef","wholesalePrice":32,"suggestedRetail":50,"maxRetailPrice":88,"unlockLevel":3}],
  ["prod_md_beef_steak", {"name":"Ribeye Steak Cut","wholesalePrice":48,"suggestedRetail":75,"maxRetailPrice":131,"unlockLevel":5}],
  ["prod_md_lamb_chops", {"name":"Herb Lamb Chops","wholesalePrice":44,"suggestedRetail":69,"maxRetailPrice":121,"unlockLevel":6}],
  ["prod_md_salmon_fillet", {"name":"Atlantic Salmon Fillet","wholesalePrice":42,"suggestedRetail":66,"maxRetailPrice":116,"unlockLevel":5}],
  ["prod_md_turkey_slices", {"name":"Smoked Turkey Slices","wholesalePrice":23,"suggestedRetail":36,"maxRetailPrice":63,"unlockLevel":3}],
  ["prod_md_sausages", {"name":"Country Beef Sausages","wholesalePrice":25,"suggestedRetail":39,"maxRetailPrice":68,"unlockLevel":3}],
  ["prod_md_parmesan", {"name":"Grated Parmesan Jar","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":4}],
  ["prod_md_kefir", {"name":"Probiotic Berry Kefir","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":4}],
  ["prod_md_ghee_jar", {"name":"Pure Golden Ghee","wholesalePrice":34,"suggestedRetail":53,"maxRetailPrice":93,"unlockLevel":6}],
  ["prod_bk_baguette", {"name":"French Crust Baguette","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":1}],
  ["prod_bk_croissant_pack", {"name":"All-Butter Croissants","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":1}],
  ["prod_bk_multigrain", {"name":"Seeded Multigrain Loaf","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":2}],
  ["prod_bk_burger_buns", {"name":"Sesame Burger Buns","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_bk_bagel_pack", {"name":"Everything Bagels (6)","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_bk_blueberry_muffin", {"name":"Blueberry Muffin Box","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":2}],
  ["prod_bk_choco_donut", {"name":"Glazed Donut Assortment","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_bk_pita_pack", {"name":"Warm Flatbread Pitas","wholesalePrice":9,"suggestedRetail":15,"maxRetailPrice":26,"unlockLevel":1}],
  ["prod_bk_garlic_bread", {"name":"Herb Garlic Loaf","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":3}],
  ["prod_bk_pound_cake", {"name":"Lemon Drizzle Cake","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_bk_choco_cake", {"name":"Velvet Fudge Cake","wholesalePrice":36,"suggestedRetail":56,"maxRetailPrice":98,"unlockLevel":5}],
  ["prod_bk_apple_pie", {"name":"Warm Lattice Apple Pie","wholesalePrice":28,"suggestedRetail":44,"maxRetailPrice":77,"unlockLevel":4}],
  ["prod_bk_pretzels", {"name":"Salted Soft Pretzels","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":2}],
  ["prod_bk_eclair_box", {"name":"Vanilla Cream Eclairs","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":4}],
  ["prod_bk_focaccia", {"name":"Rosemary Focaccia","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":3}],
  ["prod_bk_tart_box", {"name":"Fresh Fruit Tartlets","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":5}],
  ["prod_bk_cupcakes", {"name":"Celebration Cupcakes","wholesalePrice":23,"suggestedRetail":36,"maxRetailPrice":63,"unlockLevel":4}],
  ["prod_bk_macarons", {"name":"Parisian Macaron Tin","wholesalePrice":38,"suggestedRetail":59,"maxRetailPrice":103,"unlockLevel":6}],
  ["prod_dr_spring_water", {"name":"Alpine Spring Water","wholesalePrice":8,"suggestedRetail":14,"maxRetailPrice":25,"unlockLevel":1}],
  ["prod_dr_sparkling_water", {"name":"Citrus Sparkling Water","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_dr_cola_can", {"name":"Classic Cola 6-Pack","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":1}],
  ["prod_dr_lemon_soda", {"name":"Zesty Lemon-Lime Soda","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":1}],
  ["prod_dr_orange_juice", {"name":"Pressed Orange Juice","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":1}],
  ["prod_dr_apple_juice", {"name":"Cloudy Apple Juice","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":2}],
  ["prod_dr_mango_nectar", {"name":"Tropical Mango Nectar","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":2}],
  ["prod_dr_iced_tea", {"name":"Peach Iced Tea Bottle","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_dr_green_tea", {"name":"Matcha Green Tea Can","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":3}],
  ["prod_dr_energy_drink", {"name":"Volt Citrus Energy","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":3}],
  ["prod_dr_sports_drink", {"name":"Hydro Blue Electrolytes","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_dr_cold_brew", {"name":"Chilled Cold Brew","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_dr_oat_latte", {"name":"Creamy Oat Latte Can","wholesalePrice":23,"suggestedRetail":36,"maxRetailPrice":63,"unlockLevel":4}],
  ["prod_dr_root_beer", {"name":"Craft Root Beer Bottle","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":3}],
  ["prod_dr_ginger_ale", {"name":"Golden Ginger Ale","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_dr_coconut_water", {"name":"Pure Coconut Water","wholesalePrice":21,"suggestedRetail":33,"maxRetailPrice":58,"unlockLevel":4}],
  ["prod_dr_lemonade", {"name":"Pink Berry Lemonade","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":2}],
  ["prod_dr_kombucha", {"name":"Ginger Berry Kombucha","wholesalePrice":27,"suggestedRetail":42,"maxRetailPrice":74,"unlockLevel":5}],
  ["prod_dr_cocoa_mix", {"name":"Rich Hot Cocoa Tin","wholesalePrice":25,"suggestedRetail":39,"maxRetailPrice":68,"unlockLevel":4}],
  ["prod_sn_potato_chips", {"name":"Sea Salt Kettle Chips","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":1}],
  ["prod_sn_bbq_chips", {"name":"Smoky BBQ Crisps","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_sn_salted_popcorn", {"name":"Theater Butter Popcorn","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_sn_milk_choco", {"name":"Swiss Milk Chocolate","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":1}],
  ["prod_sn_dark_choco", {"name":"70% Dark Cocoa Bar","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":2}],
  ["prod_sn_gummy_bears", {"name":"Rainbow Fruit Gummies","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_sn_trail_mix", {"name":"Roasted Nut Trail Mix","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":2}],
  ["prod_sn_peanut_butter", {"name":"Crunchy Peanut Butter","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":2}],
  ["prod_sn_honey_jar", {"name":"Wildflower Blossom Honey","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_sn_cookies", {"name":"Choco Chip Cookies","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":1}],
  ["prod_sn_wafers", {"name":"Hazelnut Cream Wafers","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_sn_crackers", {"name":"Herb Sea Salt Crackers","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":2}],
  ["prod_sn_caramel_corn", {"name":"Glazed Caramel Popcorn","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":3}],
  ["prod_sn_pistachios", {"name":"Roasted Salted Pistachios","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":4}],
  ["prod_sn_granola_bars", {"name":"Oat & Honey Granola","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_sn_pretzel_bites", {"name":"Cheddar Pretzel Bites","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":3}],
  ["prod_sn_marshmallows", {"name":"Fluffy Vanilla Mallows","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":2}],
  ["prod_sn_truffles", {"name":"Cocoa Truffle Gift Box","wholesalePrice":34,"suggestedRetail":53,"maxRetailPrice":93,"unlockLevel":5}],
  ["prod_sn_tortilla_chips", {"name":"Stone-Ground Tortillas","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":2}],
  ["prod_sn_fruit_salsa", {"name":"Mild Tomato Salsa Jar","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":3}],
  ["prod_fz_vanilla_ice", {"name":"Madagascar Vanilla Tub","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":1}],
  ["prod_fz_choco_ice", {"name":"Triple Chocolate Tub","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":1}],
  ["prod_fz_berry_sorbet", {"name":"Raspberry Sorbet Pint","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":2}],
  ["prod_fz_pep_pizza", {"name":"Frozen Pepperoni Pizza","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":1}],
  ["prod_fz_cheese_pizza", {"name":"Four-Cheese Flatbread","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":1}],
  ["prod_fz_frozen_fries", {"name":"Crispy Golden Fries","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":1}],
  ["prod_fz_onion_rings", {"name":"Battered Onion Rings","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_fz_veggie_mix", {"name":"Garden Stir-Fry Mix","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_fz_frozen_peas", {"name":"Sweet Green Peas Pack","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_fz_frozen_berries", {"name":"Smoothie Berry Blend","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":2}],
  ["prod_fz_waffles", {"name":"Belgian Frozen Waffles","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":2}],
  ["prod_fz_nuggets", {"name":"Crispy Chicken Nuggets","wholesalePrice":23,"suggestedRetail":36,"maxRetailPrice":63,"unlockLevel":2}],
  ["prod_fz_fish_sticks", {"name":"Crunchy Fish Fillets","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_fz_lasagna", {"name":"Classic Beef Lasagna","wholesalePrice":28,"suggestedRetail":44,"maxRetailPrice":77,"unlockLevel":3}],
  ["prod_fz_dumplings", {"name":"Savory Pork Dumplings","wholesalePrice":25,"suggestedRetail":39,"maxRetailPrice":68,"unlockLevel":4}],
  ["prod_fz_mozz_sticks", {"name":"Breaded Mozza Sticks","wholesalePrice":21,"suggestedRetail":33,"maxRetailPrice":58,"unlockLevel":3}],
  ["prod_fz_ice_bars", {"name":"Mango Cream Pops (6)","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":2}],
  ["prod_fz_gelato_pist", {"name":"Pistachio Gelato Tub","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":5}],
  ["prod_fz_shrimp_pack", {"name":"Chilled Jumbo Shrimp","wholesalePrice":36,"suggestedRetail":56,"maxRetailPrice":98,"unlockLevel":6}],
  ["prod_fz_edamame", {"name":"Sea Salt Edamame Pods","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":3}],
  ["prod_hh_paper_towels", {"name":"Soft Paper Towels (4)","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":1}],
  ["prod_hh_tissue_box", {"name":"Facial Tissue Cube","wholesalePrice":9,"suggestedRetail":15,"maxRetailPrice":26,"unlockLevel":1}],
  ["prod_hh_mug_set", {"name":"Speckled Ceramic Mug","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_hh_water_bottle", {"name":"Steel Insulated Flask","wholesalePrice":32,"suggestedRetail":50,"maxRetailPrice":88,"unlockLevel":3}],
  ["prod_hh_food_containers", {"name":"Glass Prep Containers","wholesalePrice":28,"suggestedRetail":44,"maxRetailPrice":77,"unlockLevel":3}],
  ["prod_hh_cutting_board", {"name":"Bamboo Chopping Board","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":3}],
  ["prod_hh_towel_set", {"name":"Plush Cotton Bath Towel","wholesalePrice":34,"suggestedRetail":53,"maxRetailPrice":93,"unlockLevel":4}],
  ["prod_hh_pillow_soft", {"name":"Cloud Comfort Pillow","wholesalePrice":38,"suggestedRetail":59,"maxRetailPrice":103,"unlockLevel":4}],
  ["prod_hh_storage_bin", {"name":"Woven Storage Basket","wholesalePrice":27,"suggestedRetail":42,"maxRetailPrice":74,"unlockLevel":3}],
  ["prod_hh_foil_roll", {"name":"Heavy Aluminum Foil","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":2}],
  ["prod_hh_trash_bags", {"name":"Drawstring Trash Bags","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":1}],
  ["prod_hh_sponge_pack", {"name":"Non-Scratch Sponges","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_hh_kettle", {"name":"Steel Electric Kettle","wholesalePrice":58,"suggestedRetail":90,"maxRetailPrice":158,"unlockLevel":6}],
  ["prod_hh_toaster", {"name":"2-Slice Retro Toaster","wholesalePrice":52,"suggestedRetail":81,"maxRetailPrice":142,"unlockLevel":6}],
  ["prod_hh_frame_set", {"name":"Oak Photo Frame Duo","wholesalePrice":25,"suggestedRetail":39,"maxRetailPrice":68,"unlockLevel":3}],
  ["prod_hh_wall_clock", {"name":"Silent Modern Wall Clock","wholesalePrice":36,"suggestedRetail":56,"maxRetailPrice":98,"unlockLevel":5}],
  ["prod_hh_air_freshener", {"name":"Linen Room Diffuser","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":4}],
  ["prod_hh_batteries", {"name":"Alkaline AA Pack (12)","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":2}],
  ["prod_cl_dish_soap", {"name":"Citrus Dish Liquid","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_cl_glass_spray", {"name":"Crystal Glass Cleaner","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":1}],
  ["prod_cl_all_purpose", {"name":"Lemon All-Purpose Spray","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":1}],
  ["prod_cl_laundry_jug", {"name":"Fresh Breeze Detergent","wholesalePrice":28,"suggestedRetail":44,"maxRetailPrice":77,"unlockLevel":2}],
  ["prod_cl_softener", {"name":"Cloud Fabric Softener","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_cl_stain_pen", {"name":"Instant Stain Spray","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":2}],
  ["prod_cl_floor_clean", {"name":"Pine Wood Floor Cleaner","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_cl_bath_spray", {"name":"Mint Bathroom Spray","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_cl_bleach_jug", {"name":"Pure White Bleach","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":2}],
  ["prod_cl_dish_pods", {"name":"Dishwasher Power Pods","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":3}],
  ["prod_cl_microfiber", {"name":"Microfiber Cloth Pack","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":2}],
  ["prod_cl_hand_brush", {"name":"Wood Scrub Brush","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":2}],
  ["prod_cl_disinfect", {"name":"Sanitizing Wipes Tub","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":2}],
  ["prod_cl_oven_clean", {"name":"Heavy Oven Degreaser","wholesalePrice":21,"suggestedRetail":33,"maxRetailPrice":58,"unlockLevel":4}],
  ["prod_cl_steel_polish", {"name":"Stainless Shine Spray","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":4}],
  ["prod_cl_carpet_foam", {"name":"Carpet Fresh Powder","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":4}],
  ["prod_cl_lint_roller", {"name":"Mega Sticky Lint Roller","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_cl_mop_refill", {"name":"Spin Mop Head Refill","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":3}],
  ["prod_cl_drain_gel", {"name":"Fast Drain Opener Gel","wholesalePrice":23,"suggestedRetail":36,"maxRetailPrice":63,"unlockLevel":5}],
  ["prod_cl_wool_balls", {"name":"Dryer Wool Balls (6)","wholesalePrice":25,"suggestedRetail":39,"maxRetailPrice":68,"unlockLevel":5}],
  ["prod_pc_hand_soap", {"name":"Aloe Foaming Hand Soap","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_pc_bar_soap", {"name":"Shea Butter Soap Trio","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":1}],
  ["prod_pc_shampoo", {"name":"Silk Argan Shampoo","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_pc_conditioner", {"name":"Botanical Conditioner","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_pc_body_wash", {"name":"Ocean Mist Body Wash","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":1}],
  ["prod_pc_toothpaste", {"name":"Fresh Mint Toothpaste","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_pc_toothbrush", {"name":"Soft Bamboo Toothbrush","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":1}],
  ["prod_pc_mouthwash", {"name":"Cool Mint Mouthwash","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_pc_lotion", {"name":"Vitamin E Body Lotion","wholesalePrice":21,"suggestedRetail":33,"maxRetailPrice":58,"unlockLevel":2}],
  ["prod_pc_face_wash", {"name":"Gentle Gel Face Wash","wholesalePrice":23,"suggestedRetail":36,"maxRetailPrice":63,"unlockLevel":3}],
  ["prod_pc_sunscreen", {"name":"SPF 50 Sun Lotion","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":3}],
  ["prod_pc_lip_balm", {"name":"Honey Beeswax Lip Balm","wholesalePrice":9,"suggestedRetail":15,"maxRetailPrice":26,"unlockLevel":1}],
  ["prod_pc_deodorant", {"name":"Fresh Cedar Deodorant","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_pc_hair_oil", {"name":"Golden Argan Hair Oil","wholesalePrice":32,"suggestedRetail":50,"maxRetailPrice":88,"unlockLevel":4}],
  ["prod_pc_sheet_mask", {"name":"Hydra Glow Mask Pack","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":3}],
  ["prod_pc_bath_salts", {"name":"Lavender Epsom Salts","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":3}],
  ["prod_pc_nail_kit", {"name":"Compact Nail Care Kit","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":4}],
  ["prod_pc_perfume", {"name":"Sunvale Breeze Mist","wholesalePrice":42,"suggestedRetail":66,"maxRetailPrice":116,"unlockLevel":6}],
  ["prod_pc_cotton_pads", {"name":"Organic Cotton Rounds","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":2}],
  ["prod_el_usb_cable", {"name":"Braided USB-C Cable","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":1}],
  ["prod_el_wall_charger", {"name":"GaN 45W Fast Charger","wholesalePrice":32,"suggestedRetail":50,"maxRetailPrice":88,"unlockLevel":2}],
  ["prod_el_power_bank", {"name":"Slim 10K Power Bank","wholesalePrice":44,"suggestedRetail":69,"maxRetailPrice":121,"unlockLevel":3}],
  ["prod_el_earbuds", {"name":"True Wireless Earbuds","wholesalePrice":64,"suggestedRetail":100,"maxRetailPrice":175,"unlockLevel":4}],
  ["prod_el_headphones", {"name":"Studio Over-Ear Phones","wholesalePrice":95,"suggestedRetail":148,"maxRetailPrice":259,"unlockLevel":5}],
  ["prod_el_mouse", {"name":"Silent Wireless Mouse","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":2}],
  ["prod_el_keyboard", {"name":"Compact Mech Keyboard","wholesalePrice":78,"suggestedRetail":122,"maxRetailPrice":214,"unlockLevel":5}],
  ["prod_el_smart_plug", {"name":"Wi-Fi Smart Plug Duo","wholesalePrice":34,"suggestedRetail":53,"maxRetailPrice":93,"unlockLevel":3}],
  ["prod_el_led_strip", {"name":"RGB Ambient Light Strip","wholesalePrice":28,"suggestedRetail":44,"maxRetailPrice":77,"unlockLevel":3}],
  ["prod_el_smart_bulb", {"name":"Warm Tune LED Bulb","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_el_phone_stand", {"name":"Alloy Foldable Stand","wholesalePrice":21,"suggestedRetail":33,"maxRetailPrice":58,"unlockLevel":2}],
  ["prod_el_hdmi_cable", {"name":"4K Ultra HDMI Cable","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_el_webcam", {"name":"1080p Crystal Webcam","wholesalePrice":58,"suggestedRetail":90,"maxRetailPrice":158,"unlockLevel":4}],
  ["prod_el_alarm_clock", {"name":"Digital Sunrise Clock","wholesalePrice":46,"suggestedRetail":72,"maxRetailPrice":126,"unlockLevel":4}],
  ["prod_el_usb_hub", {"name":"7-in-1 Aluminum Hub","wholesalePrice":52,"suggestedRetail":81,"maxRetailPrice":142,"unlockLevel":5}],
  ["prod_el_watch_band", {"name":"Sport Silicone Band","wholesalePrice":20,"suggestedRetail":31,"maxRetailPrice":54,"unlockLevel":2}],
  ["prod_el_smart_watch", {"name":"Pulse Fit Smartwatch","wholesalePrice":135,"suggestedRetail":211,"maxRetailPrice":369,"unlockLevel":7}],
  ["prod_ty_wood_blocks", {"name":"Rainbow Wooden Blocks","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":1}],
  ["prod_ty_teddy_bear", {"name":"Plush Caramel Teddy","wholesalePrice":28,"suggestedRetail":44,"maxRetailPrice":77,"unlockLevel":1}],
  ["prod_ty_soccer_ball", {"name":"Pro Stitch Soccer Ball","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":1}],
  ["prod_ty_diecast_car", {"name":"Classic Diecast Racer","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":1}],
  ["prod_ty_dino_plush", {"name":"Friendly Dino Plushie","wholesalePrice":27,"suggestedRetail":42,"maxRetailPrice":74,"unlockLevel":2}],
  ["prod_ty_puzzle_500", {"name":"Sunvale City Puzzle","wholesalePrice":19,"suggestedRetail":30,"maxRetailPrice":53,"unlockLevel":2}],
  ["prod_ty_basket_ball", {"name":"Street Grip Basketball","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":2}],
  ["prod_ty_toy_truck", {"name":"Timber Dump Truck","wholesalePrice":32,"suggestedRetail":50,"maxRetailPrice":88,"unlockLevel":3}],
  ["prod_ty_lego_house", {"name":"Cottage Build Set","wholesalePrice":48,"suggestedRetail":75,"maxRetailPrice":131,"unlockLevel":4}],
  ["prod_ty_bunny_plush", {"name":"Cloud Ear Bunny Plush","wholesalePrice":25,"suggestedRetail":39,"maxRetailPrice":68,"unlockLevel":2}],
  ["prod_ty_board_game", {"name":"Market Tycoon Board","wholesalePrice":42,"suggestedRetail":66,"maxRetailPrice":116,"unlockLevel":4}],
  ["prod_ty_rc_buggy", {"name":"Turbo RC Trail Buggy","wholesalePrice":68,"suggestedRetail":106,"maxRetailPrice":186,"unlockLevel":6}],
  ["prod_ty_art_clay", {"name":"Sculpting Clay Tubs","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_ty_ring_stack", {"name":"Pastel Ring Stacker","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":1}],
  ["prod_ty_bubble_wand", {"name":"Giant Bubble Kit","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_ty_tennis_set", {"name":"Junior Racket Set","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":3}],
  ["prod_ty_train_set", {"name":"Magnetic Wood Train","wholesalePrice":54,"suggestedRetail":84,"maxRetailPrice":147,"unlockLevel":5}],
  ["prod_ty_robot_toy", {"name":"Pocket Coding Bot","wholesalePrice":76,"suggestedRetail":119,"maxRetailPrice":208,"unlockLevel":7}],
  ["prod_ty_kite_sky", {"name":"Delta Sky Flyer Kite","wholesalePrice":21,"suggestedRetail":33,"maxRetailPrice":58,"unlockLevel":3}],
  ["prod_ty_chess_set", {"name":"Walnut Folding Chess","wholesalePrice":45,"suggestedRetail":70,"maxRetailPrice":123,"unlockLevel":5}],
  ["prod_st_spiral_nb", {"name":"Grid Spiral Notebook","wholesalePrice":10,"suggestedRetail":16,"maxRetailPrice":28,"unlockLevel":1}],
  ["prod_st_hard_journal", {"name":"Linen Hardcover Journal","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":1}],
  ["prod_st_gel_pens", {"name":"Smooth Gel Pen Pack","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_st_highlighters", {"name":"Pastel Highlighters","wholesalePrice":11,"suggestedRetail":17,"maxRetailPrice":30,"unlockLevel":1}],
  ["prod_st_pencils_hb", {"name":"Cedar HB Pencils (12)","wholesalePrice":9,"suggestedRetail":15,"maxRetailPrice":26,"unlockLevel":1}],
  ["prod_st_color_pencils", {"name":"Artist Color Pencils","wholesalePrice":22,"suggestedRetail":34,"maxRetailPrice":60,"unlockLevel":2}],
  ["prod_st_sketchbook", {"name":"Heavyweight Sketch Pad","wholesalePrice":18,"suggestedRetail":28,"maxRetailPrice":49,"unlockLevel":2}],
  ["prod_st_sticky_notes", {"name":"Neon Sticky Note Cube","wholesalePrice":9,"suggestedRetail":15,"maxRetailPrice":26,"unlockLevel":1}],
  ["prod_st_tape_disp", {"name":"Desk Tape Dispenser","wholesalePrice":14,"suggestedRetail":22,"maxRetailPrice":39,"unlockLevel":2}],
  ["prod_st_stapler", {"name":"Matte Steel Stapler","wholesalePrice":17,"suggestedRetail":27,"maxRetailPrice":47,"unlockLevel":2}],
  ["prod_st_scissors", {"name":"Ergo Titanium Scissors","wholesalePrice":13,"suggestedRetail":20,"maxRetailPrice":35,"unlockLevel":2}],
  ["prod_st_ruler_set", {"name":"Alloy Geometry Set","wholesalePrice":15,"suggestedRetail":23,"maxRetailPrice":40,"unlockLevel":2}],
  ["prod_st_binder_pack", {"name":"Expandable Ring Binder","wholesalePrice":16,"suggestedRetail":25,"maxRetailPrice":44,"unlockLevel":2}],
  ["prod_st_file_folders", {"name":"Pastel File Folders","wholesalePrice":12,"suggestedRetail":19,"maxRetailPrice":33,"unlockLevel":1}],
  ["prod_st_eraser_pack", {"name":"Dust-Free Eraser Trio","wholesalePrice":7,"suggestedRetail":13,"maxRetailPrice":23,"unlockLevel":1}],
  ["prod_st_glue_sticks", {"name":"Washable Glue Sticks","wholesalePrice":9,"suggestedRetail":15,"maxRetailPrice":26,"unlockLevel":1}],
  ["prod_st_whiteboard", {"name":"Mini Dry-Erase Board","wholesalePrice":26,"suggestedRetail":41,"maxRetailPrice":72,"unlockLevel":3}],
  ["prod_st_desk_calc", {"name":"Solar Desk Calculator","wholesalePrice":24,"suggestedRetail":37,"maxRetailPrice":65,"unlockLevel":3}],
  ["prod_st_fountain_pen", {"name":"Brass Fountain Pen","wholesalePrice":44,"suggestedRetail":69,"maxRetailPrice":121,"unlockLevel":5}],
  ["prod_st_planner_2026", {"name":"Executive Day Planner","wholesalePrice":29,"suggestedRetail":45,"maxRetailPrice":79,"unlockLevel":4}]
]);

export function hashPriceSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export function getDailyWholesalePrice(productId, dayKey) {
  const item = CATALOG.get(productId);
  if (!item) return 0;
  const safeDay = typeof dayKey === "string" && dayKey.length >= 6 ? dayKey : "default";
  const r = hashPriceSeed(`${safeDay}:${productId}`);
  const rawPct = -0.12 + r * 0.27;
  const maxProfitable = Math.max(item.wholesalePrice, Math.floor(item.suggestedRetail * 0.8));
  return Math.max(5, Math.min(maxProfitable, Math.round(item.wholesalePrice * (1 + rawPct))));
}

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
    marketStock = {},
    priceDayKey = ""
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
    const unitPrice = priceDayKey ? getDailyWholesalePrice(productId, priceDayKey) : product.wholesalePrice;
    const lineTotal = unitPrice * quantity;
    totalCost += lineTotal;
    totalUnits += quantity;
    normalizedItems.push({
      productId,
      name: product.name,
      quantity,
      unitPrice,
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

export const CLOTHING_CATALOG = [
  { id: "tee_white", name: "Classic White Tee", category: "tshirts", slot: "top", style: "tshirt", colorHex: "#f8fafc", price: 0, genderHint: "unisex", starter: true },
  { id: "tee_emerald", name: "Sunvale Emerald Tee", category: "tshirts", slot: "top", style: "tshirt", colorHex: "#059669", price: 95, genderHint: "unisex" },
  { id: "tee_sky", name: "Harbor Sky Tee", category: "tshirts", slot: "top", style: "tshirt", colorHex: "#0284c7", price: 110, genderHint: "unisex" },
  { id: "tee_coral", name: "Sunset Coral Tee", category: "tshirts", slot: "top", style: "tshirt", colorHex: "#f43f5e", price: 125, genderHint: "female" },
  { id: "shirt_oxford", name: "Oxford Blue Shirt", category: "shirts", slot: "top", style: "shirt", colorHex: "#3b82f6", price: 165, genderHint: "unisex" },
  { id: "shirt_linen", name: "Sand Linen Shirt", category: "shirts", slot: "top", style: "shirt", colorHex: "#e7e5e4", price: 185, genderHint: "unisex" },
  { id: "shirt_sage", name: "Sage Boutique Shirt", category: "shirts", slot: "top", style: "shirt", colorHex: "#0f766e", price: 210, genderHint: "female" },
  { id: "hoodie_crimson", name: "Sunvale Red Hoodie", category: "hoodies", slot: "top", style: "hoodie", colorHex: "#dc2626", price: 0, genderHint: "unisex", starter: true },
  { id: "hoodie_slate", name: "Midnight Slate Hoodie", category: "hoodies", slot: "top", style: "hoodie", colorHex: "#334155", price: 220, genderHint: "unisex" },
  { id: "hoodie_amber", name: "Gold Harvest Hoodie", category: "hoodies", slot: "top", style: "hoodie", colorHex: "#d97706", price: 260, genderHint: "unisex" },
  { id: "jacket_navy", name: "Coastal Navy Jacket", category: "jackets", slot: "top", style: "jacket", colorHex: "#1e3a8a", price: 360, genderHint: "unisex" },
  { id: "jacket_leather", name: "Espresso Bomber Jacket", category: "jackets", slot: "top", style: "jacket", colorHex: "#78350f", price: 490, genderHint: "male" },
  { id: "jacket_emerald", name: "Founder Emerald Blazer", category: "jackets", slot: "top", style: "jacket", colorHex: "#065f46", price: 680, genderHint: "unisex" },
  { id: "trouser_charcoal", name: "Charcoal Trousers", category: "trousers", slot: "bottom", style: "trousers", colorHex: "#334155", price: 175, genderHint: "unisex" },
  { id: "trouser_khaki", name: "Sand Chino Trousers", category: "trousers", slot: "bottom", style: "trousers", colorHex: "#a8a29e", price: 165, genderHint: "unisex" },
  { id: "trouser_cream", name: "Ivory Linen Trousers", category: "trousers", slot: "bottom", style: "trousers", colorHex: "#d6d3d1", price: 240, genderHint: "female" },
  { id: "jeans_indigo", name: "Classic Indigo Jeans", category: "jeans", slot: "bottom", style: "jeans", colorHex: "#1d4ed8", price: 0, genderHint: "unisex", starter: true },
  { id: "jeans_black", name: "Obsidian Slim Jeans", category: "jeans", slot: "bottom", style: "jeans", colorHex: "#1e293b", price: 155, genderHint: "unisex" },
  { id: "jeans_sky", name: "Vintage Wash Jeans", category: "jeans", slot: "bottom", style: "jeans", colorHex: "#3b82f6", price: 180, genderHint: "unisex" },
  { id: "shorts_olive", name: "Olive Field Shorts", category: "shorts", slot: "bottom", style: "shorts", colorHex: "#4d7c0f", price: 115, genderHint: "unisex" },
  { id: "shorts_denim", name: "Coastal Denim Shorts", category: "shorts", slot: "bottom", style: "shorts", colorHex: "#2563eb", price: 120, genderHint: "unisex" },
  { id: "shoes_espresso", name: "Espresso Dress Shoes", category: "shoes", slot: "footwear", style: "shoes", colorHex: "#5c3317", price: 240, genderHint: "male" },
  { id: "shoes_onyx", name: "Onyx Loafers", category: "shoes", slot: "footwear", style: "shoes", colorHex: "#111827", price: 290, genderHint: "unisex" },
  { id: "sneakers_cloud", name: "Cloud White Sneakers", category: "sneakers", slot: "footwear", style: "sneakers", colorHex: "#f8fafc", price: 0, genderHint: "unisex", starter: true },
  { id: "sneakers_crimson", name: "Sprint Red Sneakers", category: "sneakers", slot: "footwear", style: "sneakers", colorHex: "#dc2626", price: 195, genderHint: "unisex" },
  { id: "sneakers_teal", name: "Boulevard Teal Sneakers", category: "sneakers", slot: "footwear", style: "sneakers", colorHex: "#0d9488", price: 230, genderHint: "unisex" },
  { id: "acc_apron", name: "Shopkeeper Apron", category: "accessories", slot: "accessory", style: "apron", colorHex: "#f8fafc", price: 0, genderHint: "unisex", starter: true },
  { id: "acc_sunglasses", name: "Polarized Sunglasses", category: "accessories", slot: "accessory", style: "sunglasses", colorHex: "#0f172a", price: 180, genderHint: "unisex" },
  { id: "acc_beanie", name: "Ribbed Knit Beanie", category: "accessories", slot: "accessory", style: "beanie", colorHex: "#0f766e", price: 145, genderHint: "unisex" },
  { id: "acc_sunhat", name: "Riviera Sun Hat", category: "accessories", slot: "accessory", style: "sunhat", colorHex: "#f5deb3", price: 215, genderHint: "female" },
  { id: "acc_scarf", name: "Crimson Knit Scarf", category: "accessories", slot: "accessory", style: "scarf", colorHex: "#b91c1c", price: 160, genderHint: "unisex" },
  { id: "acc_crossbody", name: "Leather Crossbody Bag", category: "accessories", slot: "accessory", style: "crossbody", colorHex: "#92400e", price: 390, genderHint: "unisex" }
];

const CLOTHING_MAP = new Map(CLOTHING_CATALOG.map((item) => [item.id, item]));
export const STARTER_CLOTHING_IDS = CLOTHING_CATALOG.filter((i) => i.starter).map((i) => i.id);

export function validateWardrobePurchasePayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { status: 400, payload: { valid: false, error: "Invalid purchase request." } };
  }
  const { itemId, playerCash, ownedItemIds = [] } = body;
  if (typeof itemId !== "string" || !itemId.trim()) {
    return { status: 400, payload: { valid: false, error: "Missing clothing item ID." } };
  }
  const item = CLOTHING_MAP.get(itemId.trim());
  if (!item) {
    return { status: 400, payload: { valid: false, error: "Clothing item does not exist." } };
  }
  if (!Array.isArray(ownedItemIds)) {
    return { status: 400, payload: { valid: false, error: "Invalid ownership list." } };
  }
  if (item.starter || ownedItemIds.includes(item.id)) {
    return { status: 400, payload: { valid: false, error: `You already own ${item.name}.` } };
  }
  if (typeof playerCash !== "number" || !Number.isFinite(playerCash) || playerCash < 0) {
    return { status: 400, payload: { valid: false, error: "Invalid player balance." } };
  }
  const authoritativePrice = item.price;
  if (playerCash < authoritativePrice) {
    return { status: 400, payload: { valid: false, error: `Insufficient cash for ${item.name} ($${authoritativePrice}).` } };
  }
  const remainingCash = Math.round((playerCash - authoritativePrice) * 100) / 100;
  if (remainingCash < 0) {
    return { status: 400, payload: { valid: false, error: "Purchase would result in a negative balance." } };
  }
  return {
    status: 200,
    payload: {
      valid: true,
      itemId: item.id,
      name: item.name,
      price: authoritativePrice,
      remainingCash,
      item
    }
  };
}

