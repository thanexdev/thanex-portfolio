// Everything you need to edit lives in this file: texts, prices, links, projects, ToS.
// Images go in assets/img/. Paths are relative to the site root.

window.SITE = {
  name: "Thanex Dev",
  role: "Roblox Icon Designer",

  contact: {
    email: "thanexdev@proton.me", // TODO: your email
    discordInvite: "https://discord.com/users/656522132016332816", // TODO: your Discord server or profile link
    discordHandle: "@thanexdev", // TODO: shown as text
  },

  hero: {
    eyebrow: "Roblox icon designer",
    headline: ["Your game.", "Made to get noticed."],
    sub: "Custom icon sets for Roblox experiences. One consistent style, delivered as transparent PNGs ready to drop into your game.",
    note: "Item, currency and gamepass icons made for your game, not recycled from packs.",
    // Icons arranged on the hero artboard. x / y in %, size in % of the board width.
    art: [
      {
        src: "assets/img/icons/GoldCoin.webp",
        x: 50,
        y: 50,
        size: 40,
        rot: -6,
        selected: true,
        label: "GoldCoin.png",
      },
      { src: "assets/img/icons/GemCoin.webp", x: 20, y: 22, size: 24, rot: 8 },
      {
        src: "assets/img/icons/GreenLuck.webp",
        x: 82,
        y: 20,
        size: 24,
        rot: 10,
      },
      {
        src: "assets/img/icons/PinkGift.webp",
        x: 18,
        y: 78,
        size: 26,
        rot: -8,
      },
      {
        src: "assets/img/icons/EventDice.webp",
        x: 82,
        y: 80,
        size: 24,
        rot: 12,
      },
      {
        src: "assets/img/icons/RadiantShard.webp",
        x: 88,
        y: 50,
        size: 14,
        rot: 18,
      },
      {
        src: "assets/img/icons/RuneShard.webp",
        x: 12,
        y: 50,
        size: 12,
        rot: -14,
      },
    ],
  },

  // Selected work: one watermarked preview sheet per tab, written to assets/sheets.js by the script
  // in "Thanex Portfolio Tools" (make_sheets.py). Never put clean originals into assets/img.
  sheets: window.SHEETS || [],

  // Prices: edit usd, eur and robux. The nav switch picks USD or EUR; Robux always shows. `featured: true` gets the dark button.
  packages: [
    {
      id: "mini",
      name: "Mini",
      icons: 3,
      usd: 15,
      eur: 15,
      robux: 4000,
      tagline: "A first set to test the style.",
      features: [
        "3 icons in one style",
        "Transparent PNG, 512 px",
        "1 revision round",
        "Delivery in 3–5 days",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      icons: 6,
      usd: 28,
      eur: 28,
      robux: 7500,
      featured: true,
      tagline: "Enough for a shop or a currency row.",
      features: [
        "6 matching icons",
        "Transparent PNG, 512 px + 1024 px",
        "2 revision rounds",
        "Delivery in 5–7 days",
      ],
    },
    {
      id: "set",
      name: "Set",
      icons: 12,
      usd: 50,
      eur: 50,
      robux: 13000,
      tagline: "A full item set for your game.",
      features: [
        "12 matching icons",
        "Transparent PNG, 512 px + 1024 px",
        "2 revision rounds",
        "Delivery in 7–10 days",
      ],
    },
  ],

  booking: {
    steps: [
      {
        title: "Pick a package",
        text: "Choose how many icons you need and how many sets.",
      },
      {
        title: "Confirm",
        text: "Check the estimate and accept the terms of service.",
      },
      {
        title: "Connect on Discord",
        text: "Your order is copied. Paste it in Discord and we plan the set together.",
      },
    ],
    maxQuantity: 10,
  },

  // Terms of service, shown on /tos. Each section: heading + paragraphs.
  tos: {
    updated: "2026-12-12",
    sections: [
      {
        h: "Payment",
        p: [
          "A 50% deposit is due before work starts. The remaining 50% is due before the final files are delivered.",
          "Prices are listed in USD, EUR and Robux. Payment methods are agreed on Discord.",
        ],
      },
      {
        h: "Revisions",
        p: [
          "Each package includes the revision rounds listed on its card. A revision round is one list of changes sent at once.",
          "Changes to the brief after work has started, or extra rounds, are priced separately.",
        ],
      },
      {
        h: "Delivery",
        p: [
          "Delivery times start after the deposit and a complete brief are received and are listed on each package.",
          "Files are delivered as transparent PNG files through Discord or a download link.",
        ],
      },
      {
        h: "Usage rights",
        p: [
          "You may use the delivered icons in your Roblox games, including in-game shops, gamepasses, developer products, thumbnails and promotion for those games.",
          "You may not resell, redistribute or share the files as standalone assets (for example as an icon pack, on asset stores or as UGC templates).",
          "I may show the work in my portfolio unless we agree otherwise before the project starts.",
        ],
      },
      {
        h: "Cancellation",
        p: [
          "If you cancel after work has started, the deposit is not refunded. Finished icons up to that point are delivered.",
        ],
      },
    ],
  },
};
