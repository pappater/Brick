export type DocGroup = 'Get Started' | 'Daily Counter' | 'Store Ops & HQ' | 'Safety & Close';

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
  'Safety & Close',
];

export const STORESYNC_DOCS: StoreSyncDocPage[] = [
  {
    slug: 'overview',
    group: 'Get Started',
    title: 'Welcome to StoreSync (v1.0)',
    summary:
      'StoreSync is a simple GST billing and shop management app made for Indian provision stores and supermarkets. This guide walks through everything in Version 1.0 — from opening your shop in the morning to closing the cash drawer at night.',
    readMinutes: 4,
    youWillLearn: [
      'How StoreSync keeps billing fast even when internet goes down',
      'What is included in Version 1.0 (and what comes later in Version 2)',
      'Which guide chapter to read first based on your role in the shop',
    ],
    sections: [
      {
        id: 'mental-model',
        heading: 'The simplest way to picture StoreSync',
        paragraphs: [
          'Think of your main billing computer as the shop’s master ledger book. Every scanned packet, loose-weight rice sale, supplier bill, staff attendance punch, and customer due is saved directly on that computer.',
          'Any other counter computer, tablet, or phone connected to your shop Wi-Fi reads and updates that exact same ledger live. When Counter 1 saves a bill, the stock helper’s tablet sees the new shelf count right away — even if your outside internet stops working.',
        ],
        callout: {
          kind: 'note',
          title: 'What is included in Version 1.0',
          body: 'This handbook covers Version 1.0: fast counter billing, GST receipts, stock and expiry tracking, Excel/PDF product upload, Kadan Kanakku (கடன் கணக்கு), Day Close and sales reports, Owner HQ and multi-branch transfers, staff attendance, automatic and Google Drive backups, and double-click Windows & Mac shortcuts. Online delivery and customer ordering are planned for Version 2.',
        },
      },
      {
        id: 'who-it-fits',
        heading: 'Choose your starting chapter',
        paragraphs: [
          'StoreSync was built around real South Indian supermarket routines, so it already handles everyday Indian retail needs: rupee ₹ amounts, GST included inside MRP, loose-weight rupee math, and Tamil or English WhatsApp payment reminders.',
        ],
        table: {
          headers: ['If you are…', 'Start with', 'What you will learn'],
          rows: [
            ['Opening on a shop PC or Mac', 'Getting Started / Win & Mac Setup', 'Use desktop icons, connect shop Wi-Fi devices, and recover with one key.'],
            ['Running the billing counter', 'Billing & GST Calculator', 'Simple keyboard shortcuts, loose ₹-to-weight math, split payments, and receipts.'],
            ['Managing stock & deliveries', 'Inventory, Expiry & Excel Upload', 'Multiple barcodes, earliest-expiry-first selling, pack sizes, and Excel uploads.'],
            ['Collecting customer dues', 'Kadan Kanakku & Reminders', 'Credit sales, drawer cash matching, full bill history, and WhatsApp UPI reminders.'],
            ['Managing branches & staff', 'Owner HQ & Staff Attendance', 'Warehouse transfers, branch price control, staff shifts, breaks, and leave approvals.'],
            ['Protecting shop records', 'Day Close & Drive Backups', 'Evening cash matching, cancelling mistaken bills, and saving copies to Google Drive.'],
          ],
        },
      },
      {
        id: 'how-to-share',
        heading: 'Share any chapter directly with staff',
        paragraphs: [
          'Every chapter has its own direct link. Click Copy Link at the top of the page and paste it into WhatsApp so your cashier or stock manager reads only the lesson they need.',
        ],
      },
    ],
  },
  {
    slug: 'quick-start',
    group: 'Get Started',
    title: 'Getting Started & Shop Wi-Fi',
    summary:
      'Get StoreSync ready on your main billing counter and connect extra billing computers, tablets, or your owner mobile phone on the same shop Wi-Fi.',
    readMinutes: 4,
    youWillLearn: [
      'How to open StoreSync on your main billing computer',
      'How to connect extra billing counters, tablets, or phones on the same Wi-Fi',
      'One simple router tip so your tablet links never stop working after power cuts',
    ],
    sections: [
      {
        id: 'main-counter',
        heading: 'Step 1: Open StoreSync on the main computer',
        paragraphs: [
          'Start StoreSync using the desktop icon set up on your main billing PC or Mac. It checks that everything is healthy and opens StoreSync directly in your browser automatically.',
          'Sign in with your Google account to open your store. Your sales, products, suppliers, and customer dues stay stored safely on that computer.',
        ],
        callout: {
          kind: 'note',
          title: 'First time setting up?',
          body: 'See the next chapter — Windows & Mac One-Click Shortcuts — for the simple double-click desktop icons designed for everyday shop staff.',
        },
      },
      {
        id: 'connect-wifi-devices',
        heading: 'Step 2: Connect extra counters & phones on shop Wi-Fi',
        paragraphs: [
          'On the main computer, go to Staff & Settings → Multi-Device Store Network. Copy the short shop address shown there and open it on any second billing PC, stock tablet, or owner mobile connected to the same Wi-Fi.',
          'Bookmark that address on each device’s home screen so staff can open StoreSync with a single tap every morning.',
        ],
        callout: {
          kind: 'pitfall',
          title: 'Keep the same Wi-Fi address after power cuts',
          body: 'Some Wi-Fi routers give your main computer a new address after a power cut. Ask your internet technician once to lock (reserve) the main computer’s address on the router so every tablet bookmark keeps working permanently.',
        },
      },
      {
        id: 'safe-updates',
        heading: 'Step 3: Updates never erase your shop records',
        paragraphs: [
          'Your store products, bills, customer accounts, and backups are kept separately from the app itself. When your store updates to a newer version of StoreSync, all of your daily records remain untouched.',
        ],
      },
    ],
  },
  {
    slug: 'desktop-launchers',
    group: 'Get Started',
    title: 'Windows & Mac One-Click Shortcuts',
    summary:
      'Shop staff should never need to remember complicated steps. StoreSync comes with simple desktop icons to start, restart, and recover your billing counter in seconds.',
    readMinutes: 4,
    youWillLearn: [
      'What the three desktop shortcut actions do on Windows and Mac',
      'What to do if a Mac shows a one-time permission popup on first open',
      'How to use the four simple one-key recovery choices if a counter gets stuck',
    ],
    sections: [
      {
        id: 'launcher-files',
        heading: 'Three simple icons for daily shop use',
        paragraphs: [
          'Once StoreSync is placed on your main computer, you can create two easy desktop icons — one to open StoreSync each morning, and one to restart cleanly if the computer ever wakes up slowly from sleep.',
        ],
        table: {
          headers: ['Icon / Shortcut', 'What it does'],
          rows: [
            ['Create Desktop Shortcuts', 'Double-click once during setup to place the Start and One-Click Restart icons right on your Desktop.'],
            ['StoreSync POS (Start)', 'Starts StoreSync quietly in the background, verifies it is ready, and opens the billing screen in your browser.'],
            ['StoreSync POS (One-Click Restart)', 'Closes any stuck session after sleep or power blink, starts fresh, and reopens the billing screen.'],
          ],
        },
      },
      {
        id: 'mac-first-open',
        heading: 'One-time popup on Mac computers',
        paragraphs: [
          'The very first time you open a new StoreSync shortcut on a Mac, macOS may ask for permission to open it. Right-click (or hold Control and click) the icon, choose Open, and click Open again. After that first confirmation, normal double-clicking works every day.',
        ],
      },
      {
        id: 'recovery-menu',
        heading: 'Simple recovery menu if the screen ever gets stuck',
        paragraphs: [
          'If you open One-Click Restart and StoreSync notices a problem, it shows four calm single-key choices right on screen:',
        ],
        table: {
          headers: ['Key', 'Choice', 'When to use it'],
          rows: [
            ['R', 'Restart Now', 'Best first choice after sleep mode or a brief freeze.'],
            ['B', 'Refresh & Restart', 'Use right after an update so the newest screen loads cleanly.'],
            ['I', 'Repair & Restart', 'Use if StoreSync still does not open after trying R and B.'],
            ['F', 'Run Quick Fixes', 'Runs automatic self-checks to fix common setup hiccups.'],
          ],
        },
      },
      {
        id: 'start-here-guide',
        heading: 'Printable setup checklist',
        paragraphs: [
          'StoreSync also includes a friendly printed-style setup sheet (START-HERE) that walks step by step through what to check before setup day, how to prepare Windows or Mac counters, and a quick go-live check before your first customer bill.',
        ],
      },
    ],
  },
  {
    slug: 'architecture',
    group: 'Get Started',
    title: 'How Offline Sync & Privacy Work',
    summary:
      'A plain-English explanation of where your shop data lives, how multiple counters stay in sync across your shop Wi-Fi, and how each branch stays protected.',
    readMinutes: 4,
    youWillLearn: [
      'What stays privately on your shop computer versus what uses Google Sign-In',
      'How two billing counters stay updated immediately without internet',
      'How separate businesses and branches stay isolated from each other',
    ],
    sections: [
      {
        id: 'two-layer-design',
        heading: 'Fast in-shop storage, simple account sign-in',
        paragraphs: [
          'StoreSync keeps heavy daily billing right inside your shop so checkout stays instant even when outside internet is slow or offline. Only lightweight sign-in and store access details use your Google account:',
        ],
        table: {
          headers: ['What', 'Where it stays', 'Examples'],
          rows: [
            ['Daily shop records', 'On your main shop computer', 'Products, prices, expiry batches, supplier bills, credit ledger, sales, attendance, and cash drawer shifts.'],
            ['Sign-in & team access', 'Linked to your Google account', 'Who can sign in, store GST & UPI details, branch list, and Owner / Cashier / Stock Manager roles.'],
          ],
        },
      },
      {
        id: 'realtime-lan',
        heading: 'Instant updates across all shop devices',
        paragraphs: [
          'Whenever any counter saves a bill, receives stock, edits a batch, collects a customer payment, or records attendance, every other open screen on the same shop Wi-Fi updates automatically within a moment.',
          'Cashiers never have to keep refreshing the page, and two counters will not accidentally show old stock numbers on fast-moving items.',
        ],
      },
      {
        id: 'isolation-and-security',
        heading: 'Keeping every branch & business separate',
        paragraphs: [
          'If you operate more than one business group or multiple shops, StoreSync keeps each business strictly separated:',
        ],
        bullets: [
          'Every business group has its own separate record file so data from one business never mixes with another.',
          'Group Owners can oversee all branches inside their own business group.',
          'Cashiers and Stock Managers can only open the specific branch assigned to them.',
          'If a staff member leaves, the Owner can suspend their access immediately so they can no longer sign in.',
        ],
      },
    ],
  },
  {
    slug: 'pos-billing',
    group: 'Daily Counter',
    title: 'Billing, Loose Weight & GST Calculator',
    summary:
      'Learn the fast three-key billing rhythm, switch into distraction-free counter view, weigh loose staples by ₹ amount, pick expiry batches, and try the live GST calculator below.',
    readMinutes: 6,
    youWillLearn: [
      'The three keyboard shortcuts that speed up evening rush billing',
      'How to turn on distraction-free billing view for cashiers',
      'How rupee-value loose-weight math and MRP-inclusive GST breakup work',
      'How split payments, item discounts, and thermal or A4 receipts work',
    ],
    sections: [
      {
        id: 'speed-shortcuts',
        heading: 'Three keys run the whole checkout line',
        paragraphs: [
          'Standard USB or Bluetooth barcode scanners work right away — scan any packet and it lands straight in the current bill. On mobile phones or tablets, tap Camera Scan to read barcodes with the camera. For fast keyboard billing, use these simple shortcuts:',
        ],
        table: {
          headers: ['Key / Mode', 'What it does', 'When to use it'],
          rows: [
            ['F2', 'Search Products', 'Quickly find any item by name, SKU, or barcode.'],
            ['F8', 'Hold / Recall Bill', 'Pause an unfinished bill while a customer grabs one more item, then bring it back.'],
            ['F9', 'Go to Payment', 'Jump straight to Cash, UPI, Card, Kadan Kanakku, or Split payment.'],
            ['1–9 / Esc', 'Batch Picker', 'Pick a specific expiry batch quickly with number keys, or press Esc to close.'],
            ['Counter Focus View', 'Clean Screen Mode', 'Hides extra side menus so cashiers have maximum space for fast billing.'],
          ],
        },
      },
      {
        id: 'loose-and-gst-sandbox',
        heading: 'Loose-weight ₹ math & GST breakup',
        paragraphs: [
          'When a customer asks for “₹50 of toor dal” instead of telling you grams, tap the loose item to choose quick presets (100g, 250g, 500g, 1 kg, 2 kg, 5 kg) — or type 50 in the ₹ box and StoreSync calculates the exact weight automatically.',
          'Because retail prices in India already include GST inside MRP, StoreSync works backward to split tax evenly into half CGST and half SGST. Try it live below:',
        ],
        widget: 'loose-gst-sandbox',
      },
      {
        id: 'split-and-print',
        heading: 'Discounts, split payments & printing receipts',
        paragraphs: [
          'Add a per-item discount right inside the Disc ₹ box on any row. At checkout, choose Cash, UPI, Card, Kadan Kanakku, or Split — for split bills, StoreSync checks that the amounts add up exactly to the bill total before finishing.',
          'After saving, print either a compact 80mm thermal slip for quick walk-in customers or a full A4 GST tax invoice with the total written in words.',
        ],
      },
    ],
  },
  {
    slug: 'kadan-kanakku',
    group: 'Daily Counter',
    title: 'Kadan Kanakku (கடன் கணக்கு) & Reminders',
    summary:
      'Replace torn paper credit notebooks with a clear digital ledger featuring duplicate-phone protection, full customer bill history, drawer-synced cash collections, and one-tap WhatsApp UPI reminders.',
    readMinutes: 5,
    youWillLearn: [
      'How StoreSync stops accidental duplicate customer accounts',
      'Why collecting dues in Cash updates your evening drawer total automatically',
      'How one-tap Tamil and English WhatsApp reminders work with UPI links',
    ],
    sections: [
      {
        id: 'customer-records',
        heading: 'Clean customer profiles & full history',
        paragraphs: [
          'Save each regular customer with Name, Phone Number, optional GSTIN for business buyers, and helpful notes. Duplicate-phone protection alerts you so two cashiers never accidentally create two separate credit accounts for the same family.',
          'Tap any customer to open their full history — total due right now, number of credit bills, past invoices, and every repayment received.',
        ],
      },
      {
        id: 'collecting-and-drawer',
        heading: 'Giving credit & collecting payments cleanly',
        paragraphs: [
          'At billing, pick the customer from the dropdown and choose Kadan Kanakku (or Split if they pay part cash today).',
          'When they return to pay later, open Customers & Kadan Kanakku, filter by With Due, click Collect, and choose Cash, UPI, or Card. Cash collections are automatically added to your open register shift’s Expected Drawer Cash so closing count matches cleanly at night.',
        ],
      },
      {
        id: 'whatsapp-reminders',
        heading: 'One-tap Tamil & English WhatsApp UPI reminders',
        paragraphs: [
          'Click Remind next to any pending customer balance to preview a polite WhatsApp message in Tamil or English — already filled with their due amount, your store UPI details, and a clickable UPI Quick Pay link.',
        ],
        callout: {
          kind: 'note',
          title: 'Zero extra SMS charges',
          body: 'Reminders open right inside your normal WhatsApp or WhatsApp Web app on both computers and phones — no paid SMS package required.',
        },
      },
    ],
  },
  {
    slug: 'inventory-and-fefo',
    group: 'Store Ops & HQ',
    title: 'Inventory, Barcodes & Expiry Tracking',
    summary:
      'Keep unlimited items organized, track multiple barcodes and expiry dates under a single product, sell earliest-expiring stock first, and share products across your branches.',
    readMinutes: 5,
    youWillLearn: [
      'Why selling earliest-expiring stock first saves grocery profit',
      'How to handle promotional barcode or price changes without duplicating products',
      'How to log damaged, spoiled, or found items cleanly',
    ],
    sections: [
      {
        id: 'catalog-filters',
        heading: 'Simple filters for small shops or large supermarkets',
        paragraphs: [
          'Whether you stock 400 daily essentials or 18,000 supermarket items, Inventory & Expiry keeps searching quick and easy. Switch tabs anytime between All, Low Stock, Out, Expiring, and Loose.',
          'Each product stores Name, SKU, Barcode, Category, HSN Code, GST Slab (0%, 5%, 12%, 18%, 28%), MRP, Selling Price, Purchase Cost, Unit, Low-Stock Alert Level, Loose / Weighed flag, and an option to share the item with your other branches.',
        ],
      },
      {
        id: 'fefo-batches',
        heading: 'Multiple barcodes & earliest-expiry-first selling',
        paragraphs: [
          'When the same biscuit arrives with a new offer barcode or a different expiry date, you do not need to create a duplicate item. StoreSync lets you keep multiple batch barcodes and expiry dates neatly under the same product.',
          'During billing, StoreSync automatically deducts the batch that expires earliest first — helping you clear older stock before it becomes an expiry loss.',
        ],
      },
      {
        id: 'adjustments',
        heading: 'Stock adjustments & sharing across branches',
        paragraphs: [
          'Use Adjust on any item to record damaged or spoiled packets (for example, -2) or newly found shelf items (+5), complete with a note so your stock history stays transparent.',
          'Turn on Share to Group Master Catalog when adding products so your other branches can reuse the same HSN code and GST rate automatically instead of re-typing them.',
        ],
      },
    ],
  },
  {
    slug: 'purchases-and-import',
    group: 'Store Ops & HQ',
    title: 'Suppliers, Bulk Upload & Excel Backup',
    summary:
      'Enter wholesale bills with automatic sack or carton conversions, track unpaid supplier balances, upload product lists from Excel/PDF/Word, and save a complete two-sheet Excel copy anytime.',
    readMinutes: 5,
    youWillLearn: [
      'How wholesale sacks convert automatically into loose shelf stock',
      'Which file formats work for bulk product uploads',
      'What the complete All SKUs Excel download includes',
    ],
    sections: [
      {
        id: 'supplier-stock-in',
        heading: 'Wholesale stock-in with pack sizes & supplier dues',
        paragraphs: [
          'Open Purchases & Suppliers, pick a supplier (or add a new one), enter the invoice number and date, then enter each product with its Batch Number, optional Batch Barcode, Expiry Date, Billed Quantity, Pack Size, Cost, and MRP.',
        ],
        code: {
          label: 'Example pack conversion',
          code: '2 sacks  ×  25 kg per sack  =  +50 kg added to stock\nAny unpaid balance automatically adds to Supplier Payable.',
        },
        callout: {
          kind: 'note',
          title: 'Settle supplier balances anytime',
          body: 'Visit Suppliers Directory inside Purchases & Suppliers to see pending dues and record partial or full payments cleanly.',
        },
      },
      {
        id: 'unlimited-bulk-import',
        heading: 'Bulk product upload from 8 everyday file types',
        paragraphs: [
          'Version 1.0 removes size and row limits on product uploads. You can upload price lists from Excel (.xlsx, .xls), CSV, TSV, PDF, Word (.docx, .doc), or plain text files. StoreSync reads multi-page tables and matches common columns like Name, Barcode, HSN, GST, MRP, Cost, Quantity, and Expiry automatically.',
          'Before saving, choose what should happen for existing products: add the new quantity on top, replace the old quantity, or skip duplicates.',
        ],
      },
      {
        id: 'all-skus-xlsx',
        heading: 'Complete two-sheet Excel download',
        paragraphs: [
          'Under Staff & Settings → Backups, click Download All SKUs (.xlsx) to save your entire branch catalog with no row limit. The Excel file includes two useful sheets:',
        ],
        bullets: [
          'All SKUs sheet: item name, category, HSN, GST slab, MRP, selling price, cost, margin, total stock, and stock value.',
          'Batch & Barcode Stock sheet: every batch number, alternate barcode, expiry date, and remaining quantity — ready to re-upload anytime if you move to a new computer.',
        ],
      },
    ],
  },
  {
    slug: 'multi-branch-hq',
    group: 'Store Ops & HQ',
    title: 'Owner HQ & Multi-Branch Transfers',
    summary:
      'Grow smoothly from a single neighborhood store to a multi-branch business with a central warehouse, clear transfer slips, and one screen to adjust prices across branches.',
    readMinutes: 4,
    youWillLearn: [
      'How formal warehouse-to-branch transfer slips work from request to delivery',
      'When to use the combined stock & pricing screen instead',
      'How store owners oversee multiple shops cleanly',
    ],
    sections: [
      {
        id: 'hub-transfers',
        heading: 'Warehouse Transfer Slips vs Combined Branch View',
        paragraphs: [
          'Owner HQ gives multi-branch owners two practical ways to move goods and keep shelf pricing tight between a Central Warehouse and each retail shop:',
        ],
        table: {
          headers: ['Method', 'How it works', 'Best when'],
          rows: [
            ['Formal Transfer Slips', 'Follows clear steps: request, dispatch, fulfill, receive, or cancel. The receiving shop sees an incoming alert and clicks Confirm Stock Received to add items and expiry batches automatically.', 'You want full accountability between godown staff and branch managers.'],
            ['Combined Stock & Price Matrix', 'Search any product to view and update stock, selling price, MRP, cost, or reorder level across branches in one place.', 'The owner wants quick price updates or branch-specific offers.'],
          ],
        },
      },
      {
        id: 'business-setup',
        heading: 'Simple setup for new branches & corrections',
        paragraphs: [
          'When adding a new branch or setting up a new business group, owner details can be updated anytime — including fixing a mistyped owner email without recreating the whole shop. Before live launch, owners can also choose to clear test bills while keeping products, branches, and staff accounts intact.',
        ],
        callout: {
          kind: 'pitfall',
          title: 'Always double-check before clearing test data',
          body: 'StoreSync offers both a full clean-slate reset and a retail-data-only reset that keeps your store setup and staff. Save a backup copy first if you want to keep anything before clearing.',
        },
      },
    ],
  },
  {
    slug: 'attendance-and-roles',
    group: 'Store Ops & HQ',
    title: 'Roles, Staff Attendance & Guides',
    summary:
      'Add staff using their Google email, track daily attendance punches, tea breaks, shifts, and leave requests, and give every team member a simple role-based guide.',
    readMinutes: 4,
    youWillLearn: [
      'Exact access boundaries for Owner, Cashier, and Stock Manager',
      'How daily attendance tracks clock-in, breaks, late arrival, overtime & leaves',
      'How built-in staff training guides help onboard new employees faster',
    ],
    sections: [
      {
        id: 'role-matrix',
        heading: 'Three clear roles for every shop team',
        paragraphs: [
          'Owners add employees in Staff & Settings using their Google email and can mark anyone Active or Suspended anytime. Cashiers and Stock Managers only see the sections assigned to their role.',
        ],
        table: {
          headers: ['Area', 'Owner', 'Cashier', 'Stock Manager'],
          rows: [
            ['POS Counter', 'Full Access', 'Full Access', 'Hidden'],
            ['Inventory & Expiry', 'Full Access', 'View Only', 'Full Access'],
            ['Add / Edit Products & Adjustments', 'Allowed', 'Not Allowed', 'Allowed'],
            ['Purchases & Suppliers', 'Full Access', 'Hidden', 'Full Access'],
            ['Kadan Kanakku (கடன் கணக்கு)', 'Full Access', 'Full Access', 'Hidden'],
            ['Day Close & Reports', 'Full Access', 'Full Access', 'Hidden'],
            ['Cancel Mistaken Bills', 'Allowed', 'Not Allowed', 'Not Allowed'],
            ['Attendance & Leaves', 'Manage All', 'Self Only', 'Self Only'],
            ['Owner HQ, Settings & Backups', 'Full Access', 'Hidden', 'Hidden'],
          ],
        },
      },
      {
        id: 'attendance-module',
        heading: 'Daily Attendance, Breaks, Shifts & Leave Requests',
        paragraphs: [
          'Inside the Attendance tab, staff tap to clock in, pause for breaks (like tea or lunch), resume work, and clock out. Worked hours, break time, overtime, and late arrival are calculated automatically.',
          'Owners can see who is currently working or on break under Live, assign shift presets (Morning, Evening 1:00 PM–10:00 PM, Full Day 9:00 AM–6:00 PM), check monthly timesheets, and approve or decline leave requests.',
        ],
      },
      {
        id: 'built-in-training',
        heading: 'Built-in guides tailored to each role',
        paragraphs: [
          'Every signed-in user sees a built-in Training Guide matching their own job — covering daily routines, Windows & Mac basics, role permissions, troubleshooting tips, and quick hands-on practice checklists for new hires.',
        ],
      },
    ],
  },
  {
    slug: 'backups-and-day-close',
    group: 'Safety & Close',
    title: 'Day Close, Backups & Google Drive',
    summary:
      'Close the cash drawer smoothly every night, rely on automatic 6-hour backups, and save safe copies directly inside your own 15 GB Gmail Google Drive.',
    readMinutes: 5,
    youWillLearn: [
      'How to open and close the daily register and check any cash shortage or excess',
      'How Owner-only bill cancellation automatically puts stock and credit balances back',
      'How automatic backups and Google Drive saving keep your business safe',
    ],
    sections: [
      {
        id: 'day-close',
        heading: 'Morning opening float to calm nightly closing',
        paragraphs: [
          'Each morning inside Day Close & Reports, enter your Opening Cash Float and open the register shift. All day long, StoreSync shows live totals for Opening Cash, Cash Sales, UPI Sales, Card Sales, Kadan Cash Collected, and Expected Cash.',
          'At closing time, record any small shop expenses (like tea, auto fare, or cleaning supplies), count the physical cash in the drawer, review any Over/Short difference, and close the shift. You can also export GST summaries for your auditor, reprint old receipts, or — for Owners only — cancel a mistaken bill, which automatically restores stock and corrects any customer credit balance.',
        ],
      },
      {
        id: 'local-backups',
        heading: 'Automatic 6-hour backups on your shop computer',
        paragraphs: [
          'StoreSync quietly creates a fresh safety copy every time it starts and every 6 hours while running — automatically keeping the 14 newest copies.',
          'Inside Staff & Settings → Backups, Owners can create an extra backup anytime, download a full backup copy, or download the complete All SKUs Excel sheet. Restoring a backup always saves a fresh safety copy first so your shop data can never get stuck halfway.',
        ],
      },
      {
        id: 'google-drive-vault',
        heading: 'Save backups inside your own Google Drive',
        paragraphs: [
          'Store Owners can connect their own Gmail Google Drive from Staff & Settings to keep off-computer copies inside a neat folder called StoreSync Backups.',
        ],
        bullets: [
          'StoreSync only sees the backup files it saves inside StoreSync Backups — it never touches your personal photos or documents.',
          'With one click, upload both a full backup and your All SKUs Excel file, check file sizes and dates, download copies, delete old backups, or restore straight from Drive.',
        ],
        callout: {
          kind: 'pitfall',
          title: 'Build a 60-second nightly closing habit',
          body: 'Backups saved only on your billing computer cannot protect you if the hard drive fails or the computer is stolen. After closing the register each night, upload a fresh copy to your Google Drive or save it onto a USB pendrive.',
        },
      },
    ],
  },
];

export function getStoreSyncDocBySlug(slug?: string | null): StoreSyncDocPage {
  const clean = (slug || '').toLowerCase();
  return STORESYNC_DOCS.find((d) => d.slug === clean) || STORESYNC_DOCS[0];
}
