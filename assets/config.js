// Everything you need to edit lives in this file: texts, prices, links, ToS. Code samples: assets/samples.js.

window.SITE = {
  name: "Thanex Dev",
  brand: "thanexdev",
  theme: "dark", // page colors: dark | light | mist | black (preview with ?theme=light)

  contact: {
    email: "thanexdev@proton.me",
    discordInvite: "https://discord.com/users/656522132016332816", // Discord server or profile link
    discordHandle: "@thanexx", // shown as text
  },

  hero: {
    role: "Roblox scripter for game systems and backends in Luau",
    chips: [
      "Luau (strict)",
      "React-lua (Roact)",
      "DataStores & session locking",
      "MemoryStore matchmaking",
      "Networking & anti-exploit",
      "Monetization (receipts, passes)",
    ],
    hire: "Hire me on Discord",
    code: "See the code",
  },

  // visible: how many code examples show before the "more" button; {n} = number of hidden ones
  code: {
    title: "Code",
    visible: 3,
    more: "Show {n} more examples",
    less: "Show fewer examples",
  },

  editor: {
    copy: "Copy code",
    copied: "Copied",
    failed: "Copy failed",
    expand: "Expand code",
    collapse: "Collapse code",
    output: "Output",
  },

  // Placeholder prices and bullets: edit freely.
  services: {
    title: "Services and prices",
    items: [
      {
        name: "Small fix or feature",
        price: { usd: "from $10", eur: "from €10" },
        robux: "from 2,500 R$",
        points: [
          "One bug or one contained feature",
          "Works with your existing code",
          "Short notes on what changed",
        ],
      },
      {
        name: "Full system",
        price: { usd: "from $40", eur: "from €40" },
        robux: "from 10,500 R$",
        points: [
          "Inventory, shop, quests and the like",
          "Server-authoritative and typed Luau",
          "Setup guide included",
        ],
      },
      {
        name: "Game backend",
        price: { usd: "from $100", eur: "from €100" },
        robux: "from 26,500 R$",
        points: [
          "Data, matchmaking and monetization",
          "Session locking and receipt handling",
          "Planned in milestones",
        ],
      },
    ],
  },

  payments: {
    lead: "Pay with",
    // icon: paypal | bank | robux | discord | mail
    methods: [
      { label: "PayPal", icon: "paypal" },
      { label: "Bank transfer (SEPA)", icon: "bank" },
      { label: "Robux", icon: "robux" },
    ],
    note: "PayPal and bank fees are paid by the buyer. Robux via game pass: the buyer adds Roblox's 30% fee.",
  },

  process: {
    title: "How we work",
    steps: [
      {
        title: "Brief on Discord",
        text: "Tell me what your game needs and how it should behave.",
      },
      {
        title: "Quote & 50% upfront",
        text: "You get a price and a scope. Work starts after the deposit.",
      },
      {
        title: "Progress screenshots",
        text: "I show you where things stand while I build.",
      },
      {
        title: "Delivery & fixes",
        text: "Files arrive after full payment. Minor fixes are included.",
      },
    ],
  },

  footer: {
    title: "Work with me",
    discord: "Discord",
    email: "Email",
    button: "Message me on Discord",
    tos: "Terms of service",
  },

  // Terms of service, shown on /tos. Each section: heading + paragraphs.
  tos: {
    title: "Terms of service",
    updatedLabel: "Last updated",
    updated: "2026-12-13",
    sections: [
      {
        h: "Scope",
        p: [
          "Each commission covers the features agreed in writing on Discord before work starts.",
        ],
      },
      {
        h: "Payment",
        p: [
          "50% is due upfront, before work starts. The remaining 50% is due when the work is finished.",
          "Payment methods are PayPal, bank transfer (SEPA) or Robux.",
          "Robux is paid through a game pass or group payout. The buyer adds Roblox's fee so that the agreed amount arrives.",
          "PayPal and bank fees are paid by the buyer.",
        ],
      },
      {
        h: "Delivery",
        p: [
          "Script files are handed over only after full payment. Until then you see progress through screenshots.",
        ],
      },
      {
        h: "Fixes and new features",
        p: [
          "Minor fixes to the agreed features are included.",
          "New features or changes to the agreed scope need a new quote.",
        ],
      },
      {
        h: "Usage rights",
        p: [
          "After full payment you may use and modify the delivered code in your own Roblox games.",
          "You may not resell or redistribute it as a standalone product.",
        ],
      },
      {
        h: "Cancellation",
        p: [
          "If you cancel after work has started, the deposit is not refunded.",
        ],
      },
    ],
  },
};
