export type DocGroup = 'Get Started' | 'Daily Counter' | 'Store Ops & HQ' | 'Reliability';

export interface DocCallout {
  kind: 'note' | 'pitfall' | 'deep-dive';
  title: string;
  body: string;
}

export interface DocCodeBlock {
  label: string;
  code: string;
}

export interface DocSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  code?: DocCodeBlock;
  callout?: DocCallout;
  widget?: 'loose-gst-sandbox';
}

export interface StoreSyncDocPage {
  slug: string;
  group: DocGroup;
  title: string;
  summary: string;
  readMinutes: number;
  youWillLearn: string[];
  sections: DocSection[];
}

export const STORESYNC_DOC_GROUPS: DocGroup[] = [
  'Get Started',
  'Daily Counter',
  'Store Ops & HQ',
  'Reliability',
];

export const STORESYNC_DOCS: StoreSyncDocPage[] = [
  {
    slug: 'overview',
    group: 'Get Started',
    title: 'Welcome to StoreSync',
    summary:
      'StoreSync is a local-first POS and store operations console built for Indian provision stores, supermarkets, and multi-branch retail groups. This guide teaches you how to run it calmly from day one.',
    readMinutes: 4,
    youWillLearn: [
      'Why StoreSync runs directly inside your shop instead of relying on slow cloud billing pages',
      'What stays inside local SQLite versus what syncs lightly with Firebase',
      'Which guide to read next whether you are an Owner, Cashier, or Stock Manager',
    ],
    sections: [
      {
        id: 'mental-model',
        heading: 'The simplest way to picture StoreSync',
        paragraphs: [
          'Think of your main billing computer as the shop’s master ledger notebook. Every barcode scan, loose-weight rice sale, supplier delivery, and customer due lives right there on that computer’s disk.',
          'Now imagine every other phone, tablet, or second counter PC on your shop Wi-Fi is simply looking at that same notebook over the air. The moment Cashier 1 rings up a bill, the Stock Manager’s tablet sees the updated shelf count within a heartbeat — even if your broadband cable snaps outside.',
        ],
        callout: {
          kind: 'note',
          title: 'Why this matters in real retail',
          body: 'An internet outage should never create a 15-person queue at your billing counter. Because StoreSync writes sales into local SQLite first, checkout stays instant all evening.',
        },
      },
      {
        id: 'who-it-fits',
        heading: 'Who this manual is written for',
        paragraphs: [
          'StoreSync originally grew around real South Indian supermarket workflows (New Nadar Superstore), so it speaks the language of neighborhood retail out of the box: INR ₹ formatting, MRP-inclusive CGST + SGST splits, loose-weight selling, and bilingual Tamil + English Kadan Kanakku (கடன் கணக்கு) reminders.',
        ],
        table: {
          headers: ['If you are…', 'Start with this lesson', 'What you will accomplish'],
          rows: [
            ['Setting up the PC for the first time', 'Quick Start', 'Install, build, open http://localhost:3000, and connect a second device over Wi-Fi.'],
            ['Running the checkout counter', 'Counter Billing & Loose Math', 'Scan items, weigh loose dal by ₹ amount, hold/recall bills, and print 80mm or A4 invoices.'],
            ['Receiving trucks & managing shelves', 'FEFO Inventory & Bulk Import', 'Enter pack sizes (2 × 25 kg = +50 kg), track expiry batches, and import Excel/PDF catalogs.'],
            ['Managing multiple branches or godowns', 'Owner HQ & Hub Transfers', 'Send formal TRF- transfer slips from Central Hub or override prices inline.'],
          ],
        },
      },
      {
        id: 'how-to-share',
        heading: 'Share any page with your staff',
        paragraphs: [
          'Every lesson in this documentation has its own permanent URL (for example, /StoreSync/docs/pos-billing or /StoreSync/docs/kadan-kanakku). Use the Copy Link button at the top of any page to send a Cashier or Stock Manager only the exact chapter they need on WhatsApp.',
        ],
      },
    ],
  },
  {
    slug: 'quick-start',
    group: 'Get Started',
    title: 'Quick Start: Run Your First Bill',
    summary:
      'Get StoreSync running on your main billing computer in about ten minutes, verify your store details, and connect a second counter or phone on the same Wi-Fi network.',
    readMinutes: 5,
    youWillLearn: [
      'The exact Node.js version required for built-in SQLite',
      'How to install, build, and launch StoreSync on port 3000',
      'How to find your shop LAN address for tablets and phones',
    ],
    sections: [
      {
        id: 'check-node',
        heading: 'Step 1: Confirm Node.js 22 LTS is installed',
        paragraphs: [
          'StoreSync uses Node.js’s built-in node:sqlite driver rather than fragile native C++ addons. That means zero compiler errors on Windows, macOS, or Linux — as long as your Node version is 22.14 or newer.',
        ],
        code: {
          label: 'Terminal — check Node version',
          code: 'node -v\n# Must print v22.14.0 or higher',
        },
      },
      {
        id: 'install-and-start',
        heading: 'Step 2: Clone, install, build, and start',
        paragraphs: [
          'Download the repository, install packages once, compile the frontend, and start the unified Express + WebSocket server. Keep that terminal window running while your store is open.',
        ],
        code: {
          label: 'Terminal — first-time launch',
          code: 'git clone https://github.com/pappater/StoreSync.git\ncd StoreSync\nnpm install\nnpm run build\nnpm start',
        },
        callout: {
          kind: 'note',
          title: 'What about the automated test suite?',
          body: 'Before rolling out updates at your shop, you can run npm test to verify catalog imports, event orders, SMS routing, multi-tenant SQLite isolation, and online storefront logic.',
        },
      },
      {
        id: 'open-on-lan',
        heading: 'Step 3: Open on your main PC and Wi-Fi devices',
        paragraphs: [
          'On the main billing PC, open http://localhost:3000 in Chrome or Edge. Then visit Staff & Settings → Multi-Device Store Network (LAN) to copy the local network URL — it will look something like http://192.168.1.25:3000.',
          'Open that exact address on any second cashier PC, stock manager tablet, or owner mobile phone connected to the same shop Wi-Fi router.',
        ],
        callout: {
          kind: 'pitfall',
          title: 'Give your main PC a fixed Wi-Fi IP',
          body: 'When a router restarts, it sometimes hands out a new IP number (changing .25 to .31). Ask your router admin to set a DHCP reservation for the main billing PC and allow TCP port 3000 through your OS firewall so saved bookmarks never break.',
        },
      },
      {
        id: 'first-shift',
        heading: 'Step 4: Open a shift before your first real bill',
        paragraphs: [
          'Go to Day Close & Reports, count the loose cash already inside your register drawer (for example, ₹2,000), type it into Opening Cash Float, and click Open Register Shift. That single habit makes night-time drawer balancing effortless.',
        ],
      },
      {
        id: 'updating-later',
        heading: 'Updating StoreSync without touching shop data',
        paragraphs: [
          'Your live sales, products, and customer ledgers live inside the data/ folder, which is ignored by Git (.gitignore). Pulling future code updates will never overwrite your store history.',
        ],
        code: {
          label: 'Terminal — safe update command',
          code: 'git pull\nnpm install\nnpm run build\nnpm start',
        },
      },
    ],
  },
  {
    slug: 'architecture',
    group: 'Get Started',
    title: 'How Local-First Sync Works',
    summary:
      'A plain-English tour under the hood: how SQLite WAL mode, Express, WebSocket broadcasts, and lightweight Firebase metadata work together to keep every counter fast and safe.',
    readMinutes: 6,
    youWillLearn: [
      'Why operational records and account metadata live in two different places',
      'How real-time /ws broadcasts keep multiple counters in agreement',
      'How Business Groups isolate separate stores inside their own SQLite files',
    ],
    sections: [
      {
        id: 'two-layer-design',
        heading: 'Two storage layers, one smooth experience',
        paragraphs: [
          'Many retail apps force a false choice: either fast offline software that never syncs across devices, or slow cloud web apps that stall whenever mobile data dips. StoreSync splits the problem cleanly in half:',
        ],
        table: {
          headers: ['Layer', 'Stored in', 'What lives here'],
          rows: [
            ['Operational Store Data', 'Local SQLite (WAL mode)', 'Products, expiry batches, Hub transfers, suppliers, purchase bills, customers, Kadan Kanakku ledger, POS sales, and register shifts.'],
            ['Lightweight Metadata', 'Firebase Firestore + local mirror', 'Store GST & UPI settings, Business Group definitions, staff accounts, and role invites (owner, cashier, stock_manager).'],
          ],
        },
      },
      {
        id: 'realtime-lan',
        heading: 'How devices stay live over Wi-Fi',
        paragraphs: [
          'StoreSync attaches a WebSocketServer at the /ws path right inside the main Express server. Whenever any device creates a sale, receives supplier stock, adjusts a batch, or collects a Kadan Kanakku repayment, the server immediately broadcasts a lightweight store:updated event.',
          'Every other open counter tab hears that message and refreshes its view cleanly — so two cashiers never accidentally see stale stock counts on fast-moving items.',
        ],
        callout: {
          kind: 'deep-dive',
          title: 'Multi-tenant isolation for Business Groups',
          body: 'Each Business Group provisioned by a Super-Admin receives its own standardized slug (<group-slug>), isolated SQLite database file (<group-slug>.db), and collection prefix — with optional support for a client’s own dedicated Firebase project and Firestore DB.',
        },
      },
      {
        id: 'pwa-and-android',
        heading: 'Installable on phones & Android TWA ready',
        paragraphs: [
          'StoreSync ships with vite-plugin-pwa for quick installation to a desktop dock or phone home screen, plus a twa-manifest.json blueprint targeting /shop (StoreSync Online Store) so the public storefront can be wrapped as a standalone Android app.',
        ],
      },
    ],
  },
  {
    slug: 'roles-and-access',
    group: 'Get Started',
    title: 'Owner, Cashier & Stock Manager',
    summary:
      'Learn how StoreSync keeps daily screens uncluttered and prevents accidental edits by scoping each Google sign-in strictly to their shop role.',
    readMinutes: 4,
    youWillLearn: [
      'What each of the three store roles can see and change',
      'How Owners authorize or suspend staff accounts cleanly',
      'Answers to the most common access questions on the shop floor',
    ],
    sections: [
      {
        id: 'role-onboarding',
        heading: 'Inviting staff takes thirty seconds',
        paragraphs: [
          'You never have to share an Owner password. Open Staff & Settings → Authorize New Staff Account, enter the employee’s Google email, name, and role (Cashier, Stock Manager, or Owner), and click Authorize.',
          'If someone leaves the team or switches shifts temporarily, toggle their status between Active and Suspended inside Active Staff Roster. Changes take effect immediately.',
        ],
      },
      {
        id: 'permission-boundaries',
        heading: 'Who sees what — and why the server enforces it',
        paragraphs: [
          'Hiding a button in the UI is convenient, but StoreSync also guards sensitive Express API endpoints with role checks (requireRole). If a Cashier tries to call settings, backups, or purchase endpoints directly, the local server rejects the request.',
        ],
        table: {
          headers: ['Area', 'Owner', 'Cashier', 'Stock Manager'],
          rows: [
            ['POS Counter', 'Full Access', 'Full Access', 'Hidden'],
            ['Inventory & Expiry', 'Full Access', 'Read-Only Lookup', 'Full Access'],
            ['Add / Edit Products & Adjust Stock', 'Allowed', 'Not Allowed', 'Allowed'],
            ['Purchases & Suppliers', 'Full Access', 'Hidden', 'Full Access'],
            ['Kadan Kanakku (கடன் கணக்கு)', 'Full Access', 'Full Access', 'Hidden'],
            ['Day Close & Reports', 'Full Access', 'Full Access', 'Hidden'],
            ['Void Completed Invoices', 'Allowed', 'Not Allowed', 'Not Allowed'],
            ['Owner HQ & Hub Transfers', 'Full Access', 'Hidden', 'Hidden'],
            ['Staff, Settings, LAN & Backups', 'Full Access', 'Hidden', 'Hidden'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'Receipts still carry your store details for Cashiers',
          body: 'Even though Cashiers cannot open Staff & Settings, your Store Name, GSTIN, Address, Phone, UPI/GPay ID, and Thermal Footer still print cleanly on every bill and Kadan Kanakku WhatsApp reminder.',
        },
      },
      {
        id: 'built-in-uat',
        heading: 'Role-scoped built-in Training & UAT checklists',
        paragraphs: [
          'Inside the live StoreSync app, every user sees a Training Guide tailored strictly to their own job — including practical acceptance scenarios: UAT-CSH-01..06 for Cashiers, UAT-STM-01..05 for Stock Managers, UAT-OWN-01..10 for Owners, and UAT-SA-01..10 for Platform Super-Admins.',
        ],
      },
    ],
  },
  {
    slug: 'pos-billing',
    group: 'Daily Counter',
    title: 'Counter Billing, Loose Weight & Shortcuts',
    summary:
      'Master the three-key rhythm of the POS counter, scan barcodes from USB guns or phone cameras, sell loose staples by weight or rupee value, and try the live GST breakup sandbox below.',
    readMinutes: 7,
    youWillLearn: [
      'Keyboard shortcuts that double checkout speed during evening peaks',
      'How to sell loose rice, dal, or sugar when a customer asks for “₹50 worth”',
      'How StoreSync splits MRP-inclusive GST into CGST and SGST accurately',
      'When to use Hold/Recall, Split tender, 80mm thermal, or A4 GST invoices',
    ],
    sections: [
      {
        id: 'speed-shortcuts',
        heading: 'Three keys run the whole rush hour',
        paragraphs: [
          'Mouse hunting slows queues. USB and Bluetooth barcode scanners act as a keyboard wedge — scan any packet anywhere on the POS Counter screen and it jumps straight into Current Bill. For unbarcoded items, memorize just three keys:',
        ],
        table: {
          headers: ['Shortcut', 'Action', 'When to use it'],
          rows: [
            ['F2', 'Focus Search Bar', 'Type a product name, SKU, or barcode when a packet has no readable sticker.'],
            ['F8', 'Held Bills', 'Park an unfinished basket while someone runs back to grab oil, then recall it instantly.'],
            ['F9', 'Proceed to Payment', 'Jump straight from cart review to Cash, UPI, Card, Kadan Kanakku, or Split tender.'],
            ['1–9 / Esc', 'Batch Picker Modal', 'Pick a specific expiry batch quickly with number keys or press Escape to close.'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'On a phone or tablet?',
          body: 'Tap Camera Scan inside the billing search bar to use the device camera for barcodes — handy for overflow queues on festival weekends.',
        },
      },
      {
        id: 'loose-and-gst-sandbox',
        heading: 'Selling loose items & checking GST math',
        paragraphs: [
          'In Indian provision stores, shoppers often ask in rupees (“Give me ₹50 of toor dal”) rather than grams. Clicking any loose item opens quick presets (100g, 250g, 500g, 1 kg, 2 kg, 5 kg) plus an “Or Enter ₹ Value” field that auto-calculates exact weight to 3 decimal places.',
          'And when printing a GST bill, StoreSync uses MRP-inclusive reverse calculation: it pulls taxable value out of the shelf price and splits the tax evenly into 50% CGST + 50% SGST (using the exact formula from src/lib/gst.ts). Try it yourself below:',
        ],
        widget: 'loose-gst-sandbox',
      },
      {
        id: 'split-and-print',
        heading: 'Split payments, discounts & receipts',
        paragraphs: [
          'Customers frequently pay half in cash and half by GPay — or clear part on Kadan Kanakku credit. Choose the Split tab at checkout and enter the amounts; StoreSync verifies the split total matches the exact grand total before closing the bill.',
          'Line discounts live right inside the cart under Disc ₹. After completing payment, print either an 80mm Thermal slip for everyday walk-ins or an A4 GST Tax Invoice (complete with Indian rupee amount in words) for business buyers.',
        ],
      },
    ],
  },
  {
    slug: 'inventory-and-fefo',
    group: 'Store Ops & HQ',
    title: 'Inventory, Pack Sizes & FEFO Expiry',
    summary:
      'Keep thousands of SKUs organized without spreadsheets, convert wholesale gunny sacks into accurate loose kg automatically, and import entire catalogs from Excel, PDF, or Word.',
    readMinutes: 6,
    youWillLearn: [
      'Why FEFO (First-Expired, First-Out) protects grocery margins better than FIFO',
      'How to enter wholesale pack multipliers so 2 × 25 kg becomes +50 kg',
      'How to import supplier catalogs from Excel, CSV, PDF, or Word safely',
    ],
    sections: [
      {
        id: 'fefo-explained',
        heading: 'Why FEFO beats plain FIFO for food stores',
        paragraphs: [
          'Imagine two cartons of biscuits on your backroom rack. Carton A arrived in March but expires in November. Carton B arrived in April but expires in September because the distributor sent an older batch.',
          'FIFO would sell Carton A first and quietly waste Carton B. StoreSync tracks remaining stock per batch and deducts strictly in FEFO order — earliest expiry date leaves inventory first. Check the Low Stock, Expiring, and Loose filter tabs every morning to spot problems weeks early.',
        ],
      },
      {
        id: 'supplier-purchases',
        heading: 'Recording wholesale bills with pack multipliers',
        paragraphs: [
          'Wholesale invoices arrive in sacks, tins, or cartons — while your counter sells in single packets or loose kilograms. Inside Purchases & Suppliers, fill in Billed Qty and Pack Size (×) and let StoreSync do the conversion:',
        ],
        code: {
          label: 'Example stock-in calculation',
          code: 'Billed Qty: 2 sacks  ×  Pack Size: 25 kg  =  +50 kg added to batch stock\nUnpaid balance at bottom auto-posts to Supplier Payable.',
        },
        callout: {
          kind: 'pitfall',
          title: 'Always enter the real batch number & expiry date',
          body: 'Skipping expiry dates weakens the Expiring alert tab and prevents accurate FEFO deduction later. Spend the extra 5 seconds per line while the truck is unloading.',
        },
      },
      {
        id: 'bulk-import',
        heading: 'Bulk catalog import from Excel, CSV, PDF & Word',
        paragraphs: [
          'Setting up 1,500 items by hand takes days. StoreSync’s server/importParser.ts parses .xlsx, .xls, .csv, .tsv, .pdf (first 100 pages), .docx, .doc, and .txt files with automatic column mapping.',
          'Before committing, choose how duplicates should behave: add to existing stock (update_add_stock), replace stock count (update_replace_stock), or skip items that already exist (skip_existing).',
        ],
      },
    ],
  },
  {
    slug: 'kadan-kanakku',
    group: 'Daily Counter',
    title: 'Kadan Kanakku (கடன் கணக்கு) & Reminders',
    summary:
      'Replace torn paper credit notebooks with a disciplined digital ledger, link cash collections straight to drawer expectations, and send polite Tamil + English WhatsApp reminders.',
    readMinutes: 4,
    youWillLearn: [
      'How to bill a trusted customer on credit from the POS counter',
      'Why Cash collections automatically update your Expected Drawer Cash',
      'How bilingual WhatsApp reminders include your store UPI details',
    ],
    sections: [
      {
        id: 'credit-billing',
        heading: 'Recording a credit sale without losing track',
        paragraphs: [
          'Before pressing F9 at the POS counter, pick the registered customer from the Current Bill dropdown. Choose Kadan Kanakku (or Split if they pay part cash today). The unpaid balance lands instantly on that customer’s ledger.',
        ],
      },
      {
        id: 'collecting-and-drawer',
        heading: 'Collecting repayments cleanly',
        paragraphs: [
          'Open Customers & Kadan Kanakku and filter by With Due. Click Collect, enter the amount received, and select Cash, UPI / QR, or Card. When a customer hands over Cash, StoreSync automatically raises your open register shift’s Expected Drawer Cash — so your night tally never looks mysteriously “over.”',
        ],
        callout: {
          kind: 'note',
          title: 'Use a gentle bilingual reminder',
          body: 'Click Remind next to any customer with a pending due to preview and open a polite Tamil + English WhatsApp message that includes their balance and your shop’s UPI / GPay payment details.',
        },
      },
    ],
  },
  {
    slug: 'multi-branch-hq',
    group: 'Store Ops & HQ',
    title: 'Owner HQ & Hub Transfers',
    summary:
      'Grow from one shop to a Central Warehouse Hub feeding multiple retail stores and an online delivery branch — without losing sight of stock or channel pricing.',
    readMinutes: 5,
    youWillLearn: [
      'How formal Central Hub Transfer Slips (TRF-...) keep stock honest',
      'When to use the Flexible Hybrid Consolidated Stock Matrix instead',
      'How to share master product definitions across all branches',
    ],
    sections: [
      {
        id: 'two-workflows',
        heading: 'Pick the workflow that matches how your team moves cartons',
        paragraphs: [
          'StoreSync supports two complementary ways to manage multi-branch inventory inside Owner HQ:',
        ],
        table: {
          headers: ['Mode', 'How it works', 'Best for'],
          rows: [
            ['Formal Hub Transfers (TRF-...)', 'Central Warehouse dispatches cartons; destination branch sees an Incoming Hub Transfers banner and clicks Confirm Stock Received.', 'Shops with dedicated stock managers where accountability matters.'],
            ['Flexible Hybrid Matrix', 'Owner searches any SKU inside Consolidated Stock Matrix and overrides stock counts or branch selling prices inline.', 'Fast owner adjustments and setting slightly different Online vs Store prices.'],
          ],
        },
      },
      {
        id: 'master-catalog',
        heading: 'Share SKUs once, use them everywhere',
        paragraphs: [
          'When adding a product in Inventory & Expiry, check Share to Group Master Catalog. Branch stock managers can adopt that SKU immediately when a hub transfer arrives — no re-typing HSN codes, GST slabs, or MRP twice.',
        ],
      },
    ],
  },
  {
    slug: 'online-and-events',
    group: 'Store Ops & HQ',
    title: 'Online Storefront, Events & SMS Gateway',
    summary:
      'Take direct neighborhood delivery orders without app commissions, manage bulk Marriage & Temple Festival orders separately from daily shelves, and choose how OTP/order SMS alerts go out.',
    readMinutes: 5,
    youWillLearn: [
      'How customers browse, verify via mobile OTP, and pay via COD or UPI QR',
      'Why Marriage & Temple Festival event orders stay isolated from shelf inventory',
      'The four SMS gateway provider modes supported by StoreSync',
    ],
    sections: [
      {
        id: 'public-storefront',
        heading: 'Your own commission-free Online Storefront',
        paragraphs: [
          'Customers open your public storefront catalog, check pincode eligibility, and place orders with minimum-order, delivery-fee, and stock safety-buffer rules you configure. Orders move cleanly through placed → confirmed → packed → out_for_delivery → delivered.',
          'Shoppers can pay Cash on Delivery or submit a UPI reference directly against your shop QR. Their mobile OTP login lets them view past orders and save delivery details.',
        ],
      },
      {
        id: 'event-orders',
        heading: 'Marriage & Temple Festival Event Orders',
        paragraphs: [
          'Bulk wedding and temple catering lists involve produce markets, banana-leaf suppliers, and pooja stores — not just your regular grocery shelves. StoreSync keeps Event Orders completely isolated from store stock so a 500-guest order never corrupts daily reorder alerts.',
          'Use quick guest-count presets (100, 250, 500, 1000 guests) organized across four source channels: store_provisions, veg_market, leaf_disposables, and beverages_pooja. Track multi-source vendor bills and partial or mixed payment settlements in one tab.',
        ],
      },
      {
        id: 'sms-modes',
        heading: 'Flexible SMS Gateway & Outbox',
        paragraphs: [
          'OTP codes, online order confirmations, event reminders, and Kadan Kanakku reminders route through StoreSync’s deduplicated SMS outbox. Pick whichever provider matches your budget:',
        ],
        table: {
          headers: ['Mode', 'How it sends', 'Best when'],
          rows: [
            ['test_fallback', 'Shows instant on-screen test OTP', 'Local demos, UAT, or first-day setup with zero SMS cost.'],
            ['android_lan', 'Bridges via an Android phone SIM on shop Wi-Fi', 'Live small shops wanting zero cloud SMS fees.'],
            ['webhook', 'Posts to your custom local/HTTP SMS provider', 'Regional DLT-registered SMS vendors.'],
            ['whatsapp_cloud', 'Meta WhatsApp Cloud API (requires env token)', 'Growing stores automating official WhatsApp templates.'],
          ],
        },
      },
    ],
  },
  {
    slug: 'backups-and-day-close',
    group: 'Reliability',
    title: 'Day Close, Backups & Moving Computers',
    summary:
      'Close the cash drawer accurately every night, understand how StoreSync keeps automatic hot SQLite snapshots, and protect your business if a billing PC ever fails.',
    readMinutes: 5,
    youWillLearn: [
      'How to reconcile counted drawer cash and spot over/short variance',
      'How Owners void an erroneous bill and reverse both stock and credit cleanly',
      'How 6-hour VACUUM INTO snapshots and atomic JSON restores keep data safe',
    ],
    sections: [
      {
        id: 'closing-shift',
        heading: 'A calm five-minute night close',
        paragraphs: [
          'At closing time, record any petty cash taken from the drawer (tea, auto fare, cleaning) under Petty Store Expenses. Count the remaining physical notes and coins, enter Counted Drawer Cash, and review the Over/Short Variance.',
          'If a bill was rang up wrong earlier in the day, only the Owner can click Void in Day Close & Reports. Voiding automatically cancels the invoice, restores deducted FEFO stock batches, and reverses any Kadan Kanakku charge.',
        ],
      },
      {
        id: 'automatic-backups',
        heading: 'Automatic rolling hot snapshots',
        paragraphs: [
          'Every time StoreSync starts — and every 6 hours while it runs — SQLite executes VACUUM INTO to write a clean, consistent standalone snapshot into data/backups/. The server keeps the newest 14 snapshot files automatically.',
        ],
        callout: {
          kind: 'pitfall',
          title: 'Local backups do not survive a broken hard drive',
          body: 'Once a day after closing the register, open Staff & Settings → Local Database Backup & Restore and download a .db or .json copy onto a USB pendrive or cloud folder (Google Drive / OneDrive).',
        },
      },
      {
        id: 'restoring-new-pc',
        heading: 'Restoring safely onto a new computer',
        paragraphs: [
          'When upgrading your shop PC, install StoreSync using the Quick Start guide, sign in as Owner, open Staff & Settings → Local Database Backup & Restore, and click Restore JSON Backup. StoreSync wraps the restore inside a single atomic transaction — and takes an automatic pre-restore safety .db snapshot first so you can never end up with a half-imported database.',
        ],
      },
    ],
  },
];

export function getStoreSyncDocBySlug(slug?: string | null): StoreSyncDocPage {
  const clean = (slug || '').toLowerCase();
  return STORESYNC_DOCS.find((d) => d.slug === clean) || STORESYNC_DOCS[0];
}
