export type TypeId = "android" | "desktop" | "local" | "web" | "site" | "devtool" | "widget" | "vscode" | "chrome";

export const TYPES: Record<TypeId, { label: string; plural: string; code: string; color: string }> = {
  android: { label: "Android app", plural: "Android apps", code: "APK", color: "#3DDC84" },
  desktop: { label: "Desktop app", plural: "Desktop apps", code: "APP", color: "#4CD6FF" },
  local: { label: "Local app", plural: "Local apps", code: "LOC", color: "#FF5C5C" },
  web: { label: "Web app", plural: "Web apps", code: "WEB", color: "#7B9BFF" },
  site: { label: "Website", plural: "Websites", code: "WWW", color: "#FF8A4C" },
  devtool: { label: "Dev tool", plural: "Dev tools", code: "CLI", color: "#FFD23F" },
  widget: { label: "Widget", plural: "Widgets", code: "WGT", color: "#B48CFF" },
  vscode: { label: "VS Code extension", plural: "VS Code", code: "VSX", color: "#3BB4F2" },
  chrome: { label: "Chrome extension", plural: "Chrome", code: "CRX", color: "#FF6B9A" },
};

export type Project = {
  slug: string;
  name: string;
  type: TypeId;
  // Second type for a project that ships on two platforms; it shows under both filters.
  alsoType?: TypeId;
  tagline: string;
  description: string;
  icon?: string;
  // Set to false to keep the icon out of the floating stack on the home page.
  floating?: false;
  shots: string[];
  shotKind: "phone" | "wide";
  // Phone screenshots for a project whose main shots are wide.
  phoneShots?: string[];
  links: {
    // GitHub repo whose latest release holds the .apk; version + url are the fallback if the API is unreachable.
    apk?: { repo: string; version: string; url: string };
    // GitHub repo whose latest release holds the .dmg (or .zip) and -setup.exe; the rest is the fallback.
    // Leave windows out for a Mac-only app. unlock is the Terminal command an unnotarized zip needs.
    desktop?: { repo: string; version: string; mac: string; windows?: string; unlock?: string };
    // GitHub repo whose latest release holds the extension .zip; the rest is the fallback.
    zip?: { repo: string; version: string; url: string };
    // GitHub repo whose latest release tag, or package.json version, is shown; version is the fallback.
    version?: { repo: string; version: string };
    site?: string;
    github?: string;
    npm?: string;
    pypi?: string;
    install?: string[];
  };
};

export const typesOf = (project: Project): TypeId[] =>
  project.alsoType ? [project.type, project.alsoType] : [project.type];

export const PROJECTS: Project[] = [
  {
    slug: "everworn",
    name: "Everworn",
    type: "web",
    tagline: "A digital wardrobe for styling yourself from the clothes you already own.",
    description:
      "Photograph your clothes once and Everworn helps you decide what to wear. Mix and match pieces in a fitting room, get looks that suit the occasion and the weather, and plan your week on a calendar. It also packs for trips, tracks how often you wear each piece, and checks whether you already own something like what you're about to buy. Free, works offline, and your wardrobe stays in your browser and your own Google Drive.",
    icon: "/p/everworn/icon.png",
    floating: false,
    shots: [
      "walkthrough.mp4",
      "wardrobe.webp",
      "mix.webp",
      "piece.webp",
      "style.webp",
      "trip-days.webp",
      "insights.webp",
      "year.webp",
    ].map((s) => `/p/everworn/${s}`),
    shotKind: "wide",
    phoneShots: [
      "phone-wardrobe.webp",
      "phone-mix.webp",
      "phone-piece.webp",
      "phone-style.webp",
      "phone-trip.webp",
      "phone-year.webp",
    ].map((s) => `/p/everworn/${s}`),
    links: {
      site: "https://everworn.vercel.app",
      github: "https://github.com/thekirankumarv/everworn",
      version: { repo: "thekirankumarv/everworn", version: "v0.1.0" },
    },
  },
  {
    slug: "inkling",
    name: "Inkling",
    type: "desktop",
    alsoType: "android",
    tagline: "A voice typing app for Mac and Android that turns speech into text in any app.",
    description:
      'Hold a key on your Mac or a floating button on your phone, speak, and let go. The text appears in whatever app you\'re using, without the ums and with your corrections applied, so "Tuesday, no wait, Wednesday" becomes "Wednesday". The speech models run on your own device, so nothing you say is uploaded.',
    icon: "/p/inkling/icon.png",
    shots: ["demo.mp4", "settings-dark.webp", "settings-light.webp"].map((s) => `/p/inkling/${s}`),
    shotKind: "wide",
    phoneShots: [
      "phone-demo.mp4",
      "phone-home.webp",
      "phone-talking.webp",
      "phone-typed.webp",
      "phone-history.webp",
      "phone-settings.webp",
      "phone-models.webp",
    ].map((s) => `/p/inkling/${s}`),
    links: {
      desktop: {
        repo: "thekirankumarv/inkling-releases",
        version: "v1.1",
        mac: "https://github.com/thekirankumarv/inkling-releases/releases/download/v1.1/Inkling-1.1.zip",
        unlock: "xattr -dr com.apple.quarantine /Applications/Inkling.app",
      },
      apk: {
        repo: "thekirankumarv/inkling-android-releases",
        version: "v1.0.0",
        url: "https://github.com/thekirankumarv/inkling-android-releases/releases/download/v1.0.0/Inkling-v1.0.0.apk",
      },
      site: "https://heyinkling.vercel.app",
    },
  },
  {
    slug: "jataka",
    name: "Jataka",
    type: "web",
    tagline: "A free Vedic astrology site that makes your kundli from your birth details.",
    description:
      "Enter your birth details to see your Vedic birth chart, daily panchang, good and bad times, and Sade Sati dates, calculated from real planetary positions. Every reading names its chapter and stanza in the Brihat Jataka or Brihat Samhita. In English, Hindi and Kannada, with a PDF to save. Installs on your phone, works offline, and your details never leave your device.",
    icon: "/p/jataka/icon.svg",
    floating: false,
    shots: ["walkthrough.mp4", "fold.webp", "today.webp", "life.webp", "timing.webp", "form.webp"].map(
      (s) => `/p/jataka/${s}`,
    ),
    shotKind: "wide",
    links: {
      site: "https://jataka-kundli.vercel.app",
      version: { repo: "thekirankumarv/jataka", version: "v0.1.0" },
    },
  },
  {
    slug: "pikaone",
    name: "PikaOne",
    type: "web",
    tagline: "A random picker for game nights: spin a bottle, flip a coin, roll dice or pick a person.",
    description:
      "For when nobody can decide who goes first. PikaOne has seven realistic 3D pickers: a bottle for truth or dare, a gold coin, dice, a prize wheel, a team splitter, straws, and a finger chooser where everyone touches the screen and one gets picked. Installs on your phone and works offline. No account, no ads.",
    icon: "/p/pikaone/icon.png",
    floating: false,
    shots: ["home.webp", "bottle.webp", "coin.webp", "wheel.webp", "dice.webp", "teams.webp"].map(
      (s) => `/p/pikaone/${s}`,
    ),
    shotKind: "wide",
    links: {
      site: "https://pikaone.vercel.app",
      github: "https://github.com/thekirankumarv/pikaone",
      version: { repo: "thekirankumarv/pikaone", version: "v0.1.0" },
    },
  },
  {
    slug: "keyfall",
    name: "Keyfall",
    type: "web",
    tagline: "A 3D typing game that builds your speed and accuracy by making you type to shoot.",
    description:
      "Soldiers advance through a neon city, each with a word above them, and typing the word fires at them before they reach you. Unlock new weapons by playing well, and watch your WPM and accuracy climb across three tiers. It has an on-screen keyboard with next-key hints. Free, with no account.",
    icon: "/p/keyfall/icon.svg",
    shots: ["combat.webp", "menu.webp", "lock-on.webp", "results.webp", "pause.webp"].map((s) => `/p/keyfall/${s}`),
    shotKind: "wide",
    links: {
      site: "https://keyfall-game.vercel.app",
      github: "https://github.com/thekirankumarv/keyfall",
      version: { repo: "thekirankumarv/keyfall", version: "v0.1.0" },
    },
  },
  {
    slug: "blurlock",
    name: "BlurLock",
    type: "local",
    tagline: "A local AI tool that permanently blurs faces, number plates and private details in photos and videos.",
    description:
      "Use BlurLock before you share a photo or video. Click a face, a number plate or a document, and AI selects it, follows it through every frame, and burns the blur into the pixels so it can't be undone. Blur, pixelate or cover it with a solid colour, with metadata stripped on export. It all runs on your computer, and nothing is uploaded.",
    icon: "/p/blurlock/icon.svg",
    shots: ["walkthrough.mp4", "photo.webp", "video.webp", "effects.webp", "home.webp"].map((s) => `/p/blurlock/${s}`),
    shotKind: "wide",
    links: {
      install: ["npx blurlock", "uvx --torch-backend auto blurlock"],
      npm: "https://www.npmjs.com/package/blurlock",
      pypi: "https://pypi.org/project/blurlock/",
      github: "https://github.com/thekirankumarv/blurlock",
      version: { repo: "thekirankumarv/blurlock", version: "v0.1.3" },
    },
  },
  {
    slug: "sippy",
    name: "Sippy",
    type: "desktop",
    tagline: "A water reminder app for Mac and Windows that helps you drink enough through the day.",
    description:
      "Set a daily goal, and a small 3D character appears on your screen when it's time to drink. A dashboard tracks every glass. It stays out of the way in the background and doesn't need an account.",
    icon: "/p/sippy/icon.png",
    shots: ["today.webp", "reminder.webp", "characters.webp", "insights.webp", "settings.webp", "light.webp"].map(
      (s) => `/p/sippy/${s}`,
    ),
    shotKind: "wide",
    links: {
      desktop: {
        repo: "thekirankumarv/sippy-releases",
        version: "v0.1.0",
        mac: "https://github.com/thekirankumarv/sippy-releases/releases/download/v0.1.0/Sippy_0.1.0_mac.dmg",
        windows:
          "https://github.com/thekirankumarv/sippy-releases/releases/download/v0.1.0/Sippy_0.1.0_windows_x64-setup.exe",
      },
      site: "https://getsippy.vercel.app",
    },
  },
  {
    slug: "aurum",
    name: "Aurum",
    type: "android",
    tagline: "A gold, silver and platinum price tracker for India, with alerts and a home-screen widget.",
    description:
      "See live prices for 24K, 22K and 18K gold, silver and platinum, with charts for every range. Price alerts reach you even when the app is closed, and a widget keeps today's rate on your home screen.",
    icon: "/p/aurum/icon.png",
    shots: ["markets.webp", "detail.webp", "new-alert.webp", "alerts.webp"].map((s) => `/p/aurum/${s}`),
    shotKind: "phone",
    links: {
      apk: {
        repo: "thekirankumarv/aurum",
        version: "v1.0.0",
        url: "https://github.com/thekirankumarv/aurum/releases/download/v1.0.0/Aurum-v1.0.0.apk",
      },
      site: "https://aurumrates.vercel.app",
      github: "https://github.com/thekirankumarv/aurum",
    },
  },
  {
    slug: "unscroll",
    name: "Unscroll",
    type: "android",
    tagline: "A screen-time app that limits how many reels and shorts you watch each day.",
    description:
      "For Android. Unscroll counts the videos you swipe through in Reels, Shorts, Spotlight and TikTok, pauses you along the way, and closes the feed when you reach the daily limit you set. No account, no ads, no server.",
    icon: "/p/unscroll/icon.png",
    shots: ["01-home.png", "14-live-counter.png", "02-trends.png", "22-widget.png"].map((s) => `/p/unscroll/${s}`),
    shotKind: "phone",
    links: {
      apk: {
        repo: "thekirankumarv/Unscroll-releases",
        version: "v1.0.2",
        url: "https://github.com/thekirankumarv/Unscroll-releases/releases/download/v1.0.2/Unscroll-v1.0.2.apk",
      },
      site: "https://tryunscroll.vercel.app",
    },
  },
  {
    slug: "smartwallet",
    name: "SmartWallet",
    type: "android",
    tagline: "An expense tracker and budget app for Android that works offline.",
    description:
      "Record spending by typing, speaking, scanning a bill or reading your bank SMS, and keep budgets, accounts, credit cards and loans in one place. Everything is stored on your phone, and there is nothing to sign up for.",
    icon: "/p/smartwallet/icon.png",
    shots: ["01-home.webp", "05-ask.webp", "09-scan-bill.webp", "02-transactions.webp"].map(
      (s) => `/p/smartwallet/${s}`,
    ),
    shotKind: "phone",
    links: {
      apk: {
        repo: "thekirankumarv/SmartWallet-releases",
        version: "v1.5.0",
        url: "https://github.com/thekirankumarv/SmartWallet-releases/releases/download/v1.5.0/SmartWallet-v1.5.0.apk",
      },
      site: "https://smartwalletapp.vercel.app",
    },
  },
  {
    slug: "vaultly",
    name: "Vaultly",
    type: "android",
    tagline: "An encrypted wallet app for your family's cards, IDs and documents.",
    description:
      "Vaultly is a free Android app for keeping payment cards, ID cards and documents safe and easy to find. Everything is read and encrypted on your phone, and shared with family only when you choose.",
    icon: "/p/vaultly/icon.png",
    shots: ["01-welcome.png", "06-home-empty.png", "07-wallet-empty.png", "09-family-empty.png"].map(
      (s) => `/p/vaultly/${s}`,
    ),
    shotKind: "phone",
    links: {
      apk: {
        repo: "thekirankumarv/Vaultly-releases",
        version: "v1.2.4",
        url: "https://github.com/thekirankumarv/Vaultly-releases/releases/download/v1.2.4/Vaultly-v1.2.4.apk",
      },
      site: "https://getvaultly.vercel.app",
    },
  },
  {
    slug: "anchortab",
    name: "AnchorTab",
    type: "chrome",
    tagline: "A Chrome new tab page that keeps you focused on one goal for the day.",
    description:
      "AnchorTab is a Chrome extension that replaces the new tab page with a calm start screen for focused work. It puts your main task and a big clock over a landscape that follows the time of day. Work and Chill modes have their own docks, with search shortcuts and widgets for to-dos, notes, weather, Linear and a focus timer. No account, no tracking.",
    icon: "/p/anchortab/icon.png",
    shots: ["work-mode.webp", "chill-mode.webp", "settings.webp"].map((s) => `/p/anchortab/${s}`),
    shotKind: "wide",
    links: {
      zip: {
        repo: "thekirankumarv/AnchorTab",
        version: "v0.2.0",
        url: "https://github.com/thekirankumarv/AnchorTab/releases/download/v0.2.0/anchortab-0.2.0.zip",
      },
      github: "https://github.com/thekirankumarv/AnchorTab",
    },
  },
  {
    slug: "kutumb",
    name: "Kutumb",
    type: "web",
    tagline: "A family tree maker that relatives build together and store in their own Google Drive.",
    description:
      "Add relatives, then tap anyone to see how they're related to you, in Hindi or English. Each branch belongs to the relative who keeps it, so nobody can change a branch they don't own. No database: every branch is a file in its owner's Drive.",
    icon: "/p/kutumb/icon.svg",
    shots: ["tree.webp", "relation-finder.webp", "branches.webp", "approvals.webp", "memorial.webp"].map(
      (s) => `/p/kutumb/${s}`,
    ),
    shotKind: "wide",
    links: {
      site: "https://kutumb-family.vercel.app",
      github: "https://github.com/thekirankumarv/kutumb",
      version: { repo: "thekirankumarv/kutumb", version: "v0.1.0" },
    },
  },
  {
    slug: "lifeshelf",
    name: "LifeShelf",
    type: "web",
    tagline: "An expiry and warranty tracker for the things you own at home.",
    description:
      "Keep warranties, medicines, groceries and personal care in one place, and LifeShelf reminds you before they run out or expire. Your data stays in your own browser and Google Drive.",
    icon: "/p/lifeshelf/icon.png",
    shots: ["03-medicines.png", "06-medicine-detail.png"].map((s) => `/p/lifeshelf/${s}`),
    shotKind: "wide",
    links: {
      site: "https://lifeshelf-app.vercel.app",
      version: { repo: "thekirankumarv/LifeShelf", version: "v0.1.0" },
    },
  },
  {
    slug: "quotely",
    name: "Quotely",
    type: "web",
    tagline: "A quotation and GST invoice maker for small businesses in India.",
    description:
      "Quotely is a web app for sending professional quotes and invoices. Set up your letterhead once, pick items from your own catalogue, and send a print-ready PDF or a link your client can accept from their phone.",
    icon: "/p/quotely/icon.svg",
    shots: ["hero.png", "editor.png", "documents.png"].map((s) => `/p/quotely/${s}`),
    shotKind: "wide",
    links: {
      site: "https://getquotely.vercel.app",
      github: "https://github.com/thekirankumarv/quotely",
      version: { repo: "thekirankumarv/quotely", version: "v0.1.0" },
    },
  },
  {
    slug: "runcraft",
    name: "Runcraft",
    type: "devtool",
    tagline: "A visual dashboard for running and watching your local dev servers.",
    description:
      "For projects made of several services. Start, stop and watch every dev server from one canvas in your browser instead of juggling terminal tabs.",
    shots: ["canvas.png", "overview.png", "logs.png"].map((s) => `/p/runcraft/${s}`),
    shotKind: "wide",
    links: {
      install: ["npx runcraft"],
      npm: "https://www.npmjs.com/package/runcraft",
      github: "https://github.com/thekirankumarv/runcraft",
      version: { repo: "thekirankumarv/runcraft", version: "v0.2.0" },
    },
  },
];
