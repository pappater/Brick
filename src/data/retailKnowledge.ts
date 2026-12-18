import type {
  CustomerScenario,
  MaligaiCatalogItem,
  OwnerKnowledgeModule,
  PlaybookIdea,
  ProductCheatItem,
  PsychologyTip,
  StoreGap,
  StoreRecord,
} from '../types';

export const STARTER_STORES: Omit<StoreRecord, 'ownerId' | 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'client-supermarket',
    name: 'Sri Lakshmi Neighborhood Supermarket',
    storeType: 'supermarket',
    stage: 'Phase 1 · POS Active, Closing Leaks',
    posStatus: 'POS Active · Needs GST & Margin Cleanup',
    primaryGoal: 'Fix tax/margin gaps, launch Google Map visibility & WhatsApp weekly offers',
    whatsappNumber: '+91 98400 11223',
  },
  {
    id: 'client-maligai',
    name: 'Annai Maligai & Provisions Kadai',
    storeType: 'maligai',
    stage: 'Phase 1 · Manual Counter Upgrade',
    posStatus: 'Manual Slip Billing · Speeding Up Counter Assist',
    primaryGoal: 'Keep personal salesperson service while cutting pick-and-bill time by 50%',
    whatsappNumber: '+91 98400 44556',
  },
];

export const STARTER_GAPS: Omit<StoreGap, 'ownerId' | 'createdAt' | 'updatedAt'>[] = [
  // Supermarket gaps
  {
    id: 'sm-gap-visibility',
    storeId: 'client-supermarket',
    title: 'Google Business Profile missing store photos, hours & review QR',
    category: 'visibility',
    priority: 'high',
    status: 'open',
    notes: 'Walk-in radius beyond 500m does not see the store on Google Maps searches for "grocery near me".',
    actionPlan: 'Verify GBP listing, upload 8 aisle/fresh produce photos, and place a review QR standee at checkout.',
  },
  {
    id: 'sm-gap-whatsapp',
    storeId: 'client-supermarket',
    title: 'No structured WhatsApp order intake or broadcast list',
    category: 'whatsapp',
    priority: 'high',
    status: 'in_progress',
    notes: 'Customers send messy voice notes or photos of handwritten lists that take 10 minutes to decode.',
    actionPlan: 'Set up WhatsApp Business catalog for top 40 staples + weekly Thursday broadcast list with opt-in QR.',
  },
  {
    id: 'sm-gap-tax',
    storeId: 'client-supermarket',
    title: 'Incorrect GST slab mapping on packaged snacks vs. unbranded staples',
    category: 'tax',
    priority: 'high',
    status: 'open',
    notes: 'Owner worried about tax notices due to conflicting advice from neighbors; POS has mixed 0% and 5% items.',
    actionPlan: 'Review top 100 SKUs with CA partner, separate 0% loose staples from 5%/12%/18% packaged goods in POS.',
  },
  {
    id: 'sm-gap-offers',
    storeId: 'client-supermarket',
    title: 'Flat 5% blanket discounts & expired dairy hurting net margins',
    category: 'offers',
    priority: 'medium',
    status: 'resolved',
    notes: 'Store lost cash on low-margin oil/sugar deals and unrotated dairy bays.',
    actionPlan: 'Switched to Rice+Masala combo bundles, Rs. 600 free-delivery threshold, and morning FIFO check.',
  },

  // Maligai Kadai gaps
  {
    id: 'mk-gap-speed',
    storeId: 'client-maligai',
    title: 'Manual paper slip addition slows evening peak rush',
    category: 'billing',
    priority: 'high',
    status: 'in_progress',
    notes: 'Salesperson picks and weighs items well, but calculating totals on paper and re-reading causes queue drop-offs.',
    actionPlan: 'Introduce tablet/phone Fast-Assist Counter pad where salesperson taps items + preset weights for instant bill.',
  },
  {
    id: 'mk-gap-onboarding',
    storeId: 'client-maligai',
    title: 'New salesperson afraid to speak with customers or suggest items',
    category: 'staff',
    priority: 'high',
    status: 'open',
    notes: 'Zero retail background; freezes when asked about dal grades or when a customer questions price.',
    actionPlan: 'Run 15-minute daily Sales Academy scenario drills and keep the Product Cheat Sheet next to the scale.',
  },
  {
    id: 'mk-gap-whatsapp',
    storeId: 'client-maligai',
    title: 'Regular neighborhood households want morning WhatsApp list drop-off',
    category: 'whatsapp',
    priority: 'medium',
    status: 'open',
    notes: 'Working couples want to send list at 8 AM and pick up packed bag at 6 PM without waiting.',
    actionPlan: 'Offer "Send WhatsApp list before 11 AM, skip the evening counter queue" poster at shop entrance.',
  },
  {
    id: 'mk-gap-daily-issue',
    storeId: 'client-maligai',
    title: 'Loose item jar labels faded; new staff confusing Urad Dal & Moong Dal',
    category: 'daily_issue',
    priority: 'medium',
    status: 'open',
    notes: 'Owner reported two wrong packs handed out during afternoon rush yesterday.',
    actionPlan: 'Print bold Tamil + English front labels with per-kg price slots on all 24 front spice/dal jars.',
  },
];

export const MALIGAI_CATALOG: MaligaiCatalogItem[] = [
  {
    id: 'ponni-rice',
    name: 'Ponni Boiled Rice',
    tamilHint: 'பொன்னி புழுங்கல் அரிசி',
    category: 'Grains & Rice',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 68,
    isWeightBased: true,
  },
  {
    id: 'idli-rice',
    name: 'Idli Rice',
    tamilHint: 'இட்லி அரிசி',
    category: 'Grains & Rice',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 56,
    isWeightBased: true,
  },
  {
    id: 'toor-dal',
    name: 'Toor Dal (Grade 1)',
    tamilHint: 'துவரம் பருப்பு',
    category: 'Dals & Pulses',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 176,
    isWeightBased: true,
  },
  {
    id: 'urad-dal',
    name: 'Urad Dal (Whole White)',
    tamilHint: 'உளுத்தம் பருப்பு',
    category: 'Dals & Pulses',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 164,
    isWeightBased: true,
  },
  {
    id: 'moong-dal',
    name: 'Moong Dal (Yellow)',
    tamilHint: 'பாசிப்பருப்பு',
    category: 'Dals & Pulses',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 148,
    isWeightBased: true,
  },
  {
    id: 'gingelly-oil',
    name: 'Gingelly Oil (1L Pouch)',
    tamilHint: 'நல்லெண்ணெய்',
    category: 'Oils & Ghee',
    baseUnitLabel: 'pack',
    pricePerKgOrUnit: 340,
    isWeightBased: false,
  },
  {
    id: 'sunflower-oil',
    name: 'Sunflower Oil (1L Pouch)',
    tamilHint: 'சூரியகாந்தி எண்ணெய்',
    category: 'Oils & Ghee',
    baseUnitLabel: 'pack',
    pricePerKgOrUnit: 145,
    isWeightBased: false,
  },
  {
    id: 'tamarind',
    name: 'Seedless Tamarind',
    tamilHint: 'புளி',
    category: 'Spices & Masala',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 190,
    isWeightBased: true,
  },
  {
    id: 'sambar-powder',
    name: 'House Sambar Powder (200g)',
    tamilHint: 'சாம்பார் பொடி',
    category: 'Spices & Masala',
    baseUnitLabel: 'pack',
    pricePerKgOrUnit: 85,
    isWeightBased: false,
  },
  {
    id: 'jaggery',
    name: 'Organic Cane Jaggery',
    tamilHint: 'வெல்லம்',
    category: 'Spices & Masala',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 92,
    isWeightBased: true,
  },
  {
    id: 'sugar',
    name: 'White Sugar',
    tamilHint: 'சர்க்கரை',
    category: 'Grains & Rice',
    baseUnitLabel: 'kg',
    pricePerKgOrUnit: 46,
    isWeightBased: true,
  },
  {
    id: 'milk-pack',
    name: 'Fresh Milk (500ml)',
    tamilHint: 'பால் பாக்கெட்',
    category: 'Daily Fresh',
    baseUnitLabel: 'pack',
    pricePerKgOrUnit: 26,
    isWeightBased: false,
  },
];

export const OWNER_KNOWLEDGE_MODULES: OwnerKnowledgeModule[] = [
  {
    id: 'kb-tax-gst-clarity',
    category: 'Tax & GST',
    title: 'Loose Staples vs. Branded Packaged GST — Without the Fear',
    myth: '“If I enter everything in a digital billing system, I have to pay 18% tax out of my own pocket on all groceries.”',
    fact: 'Tax is collected from the customer based on item category—many loose essentials carry 0% GST, packaged staples often sit at 5%, and only select non-food/snack items are 12%–18%.',
    explanation:
      'Misinformation makes many shop owners avoid clean billing. In reality, GST is passed through, not paid out of your profit—and clean bills unlock supplier Input Tax Credit (ITC) and lower-interest bank working capital.',
    actionChecklist: [
      'Separate 0% unbranded/loose essentials from 5%, 12%, and 18% packaged SKUs inside your POS.',
      'Collect GST invoices from wholesale distributors so you claim credit instead of paying double.',
      'Keep a quarterly 30-minute check-in with a local CA—never rely on hearsay from neighboring shops.',
    ],
    quizQuestion: 'What happens when you buy a 12% GST item from a wholesaler with a valid GST invoice and sell it in your store?',
    quizOptions: [
      'You pay the full 12% again on top of what the wholesaler already charged.',
      'You only remit the tax on your profit margin difference via Input Tax Credit.',
      'All grocery items must be billed at a flat 18% rate.',
    ],
    correctOptionIndex: 1,
    quizTakeaway: 'Clean purchase invoices reduce your tax outflow because you only pay GST on the value you add.',
  },
  {
    id: 'kb-offers-margin-trap',
    category: 'Offers & Margin',
    title: 'Why Flat 10% Storewide Discounts Quietly Drain Cash',
    myth: '“Giving 10% off on everything brings crowds, and extra volume automatically means higher profit.”',
    fact: 'If your average grocery gross margin is 16%, a 10% discount wipes out 62% of your profit—meaning you must sell 2.6x more volume just to earn the same rupee profit.',
    explanation:
      'Supermarkets win with smart anchors: keep everyday staples (milk, sugar, oil) sharply priced, and earn healthy margins on spices, snacks, dry fruits, and home care bundles.',
    actionChecklist: [
      'Replace storewide percentage cuts with combo bundles (e.g., 5kg Rice + 200g Masala + 1L Oil).',
      'Set a minimum order threshold (e.g., Rs. 599) for free local WhatsApp delivery.',
      'Run mid-week slow-hour specials (Tue–Thu 11 AM–4 PM) instead of discounting already busy weekends.',
    ],
    quizQuestion: 'Which promotion protects your profit best while increasing average customer bill size?',
    quizOptions: [
      'Flat 10% discount on cooking oil and sugar',
      'Free local delivery + bonus spice pack on baskets above Rs. 699',
      'Lowering prices below wholesale cost on weekends',
    ],
    correctOptionIndex: 1,
    quizTakeaway: 'Basket-threshold offers raise bill value without cutting margin on single low-margin staples.',
  },
  {
    id: 'kb-whatsapp-visibility',
    category: 'Visibility & WhatsApp',
    title: 'Turn Walk-In Shoppers into Weekly WhatsApp Repeat Orders',
    myth: '“To go online, I need to spend lakhs building a custom mobile app or pay 25% aggregator commissions.”',
    fact: 'Local groceries win online through Google Business Profile + a WhatsApp Broadcast List—zero commission and direct neighborhood trust.',
    explanation:
      'Neighborhood shoppers already trust your store quality. When they see your store first on Google Maps and receive a clean Thursday evening "Fresh Arrivals & Weekend Combos" WhatsApp message, repeat orders jump.',
    actionChecklist: [
      'Put a clean QR code at the billing desk: "Scan for Weekly Offers & WhatsApp Home Order".',
      'Save customer numbers into a WhatsApp Broadcast list (ask permission at billing).',
      'Reply to WhatsApp orders with a quick confirmation + estimated pack time (e.g., "Ready in 20 mins").',
    ],
    quizQuestion: 'What is the fastest, zero-commission way for a Maligai Kadai or Supermarket to start online ordering?',
    quizOptions: [
      'Wait 6 months to build a custom iOS/Android app',
      'Google Business Profile + WhatsApp Business catalog & counter QR opt-in',
      'Print 5,000 paper flyers without a phone number',
    ],
    correctOptionIndex: 1,
    quizTakeaway: 'Customers already have WhatsApp open all day—meet them there with zero commission fees.',
  },
  {
    id: 'kb-inventory-fifo',
    category: 'Inventory & Shrinkage',
    title: 'The 15-Minute Morning Shelf Check That Stops Hidden Losses',
    myth: '“Slow sales are my only problem; expired packets and missing items are just small business costs.”',
    fact: 'Just Rs. 300/day of expired dairy, damaged packets, or unbilled loose samples equals Rs. 1,09,500 lost straight from net profit every year.',
    explanation:
      'In both Supermarkets and Maligai Kadais, cash disappears in silent cracks: hidden old stock behind new deliveries, over-generous manual weighing, and unrecorded credit slips.',
    actionChecklist: [
      'Follow FIFO (First-In, First-Out): always move older stock to the front when restocking shelves.',
      'Highlight items within 30 days of expiry on a "Quick Move / Combo" basket at the counter.',
      'Check digital scale calibration every Monday morning before opening rush.',
    ],
    quizQuestion: 'When new bread or biscuit cartons arrive, where should the salesperson place them?',
    quizOptions: [
      'Directly in front so customers see shiny new packs',
      'Behind the existing packs (FIFO) so older stock sells first',
      'In the back storeroom until shelves are completely empty',
    ],
    correctOptionIndex: 1,
    quizTakeaway: 'FIFO takes 10 minutes a day and protects thousands in pure net profit every month.',
  },
];

export const PRODUCT_CHEAT_SHEET: ProductCheatItem[] = [
  {
    id: 'prod-ponni',
    name: 'Ponni Boiled Rice vs. Raw Rice',
    localTerms: 'Puzhungal Arisi (Boiled) · Pacharisi (Raw)',
    packFormats: '1kg, 5kg, 10kg, 25kg bags',
    shelfTip: 'Boiled rice is for everyday soft meals; Raw rice is for Pongal, sweet dishes, and crispy dosas.',
    ifOutOfStock: '“25kg pack is out right now—I can give you two 10kg + one 5kg at the same rate if you like!”',
  },
  {
    id: 'prod-dals',
    name: 'The 3 Everyday Dals (Toor, Urad, Moong)',
    localTerms: 'Thuvaram (Sambar) · Ulundhu (Idli/Vada) · Paasi Paruppu (Payasam/Kootu)',
    packFormats: '250g, 500g, 1kg loose & sealed packs',
    shelfTip: 'Toor is medium yellow-orange, Moong is bright small yellow, Urad is creamy white.',
    ifOutOfStock: '“Loose 1kg is finished; we have fresh sealed 500g packs—shall I pack two?”',
  },
  {
    id: 'prod-oils',
    name: 'Cooking Oils (Gingelly, Groundnut, Sunflower)',
    localTerms: 'Nallennai (Sesame) · Kadalai Ennai (Peanut) · Sunflower',
    packFormats: '500ml, 1L pouches & bottles, 5L cans',
    shelfTip: 'Always check pouch seal before bagging and keep oil pouches upright in a separate inner bag.',
    ifOutOfStock: '“1L bottle is out—we have the 1L pouch which is Rs. 12 cheaper and same brand!”',
  },
  {
    id: 'prod-spices',
    name: 'Whole Spices & Masalas',
    localTerms: 'Kadugu (Mustard), Jeeragam (Cumin), Milagu (Pepper), Vendhayam (Fenugreek)',
    packFormats: '50g, 100g, 200g, 500g',
    shelfTip: 'Keep spice jars tightly closed after scooping so aroma stays fresh and moisture never enters.',
    ifOutOfStock: '“200g box is out—two 100g packets give you the exact same quantity.”',
  },
];

export const PSYCHOLOGY_TIPS: PsychologyTip[] = [
  {
    id: 'psy-helper-mindset',
    title: '1. Drop "Salesman Pressure" — Be a Helpful Neighbor',
    fearThought: '“I don’t know business words, what if the customer thinks I am pushing them to buy?”',
    confidentReframe: 'Customers don’t want a pushy talker; they want someone who saves them time and keeps items fresh. You are simply helping a neighbor finish their kitchen list.',
    microHabit: 'Replace "Buy this!" with "Would you like me to pack this as well?"',
  },
  {
    id: 'psy-three-second-reset',
    title: '2. The 3-Second Smile & Calm Breath Reset',
    fearThought: '“My voice shakes when 3 customers stand at the counter looking at me.”',
    confidentReframe: 'A genuine 1-second smile + eye contact lowers the customer’s impatience immediately. People are far kinder to someone who looks warm and attentive.',
    microHabit: 'Look up, nod, and say "Vanakkam / Good morning, please tell me your list" before touching the scale.',
  },
  {
    id: 'psy-honesty-shield',
    title: '3. Never Guess a Price — Use the "Honesty Shield"',
    fearThought: '“If I say I don’t know the price, the customer or owner will think I am useless.”',
    confidentReframe: 'Customers respect accuracy way more than fast guessing. Checking the label or asking the owner calmly builds trust.',
    microHabit: 'Say: "One moment, let me check the exact fresh rate for you" — never apologize excessively.',
  },
  {
    id: 'psy-repeat-aloud',
    title: '4. Repeat the List Aloud (Zero-Mistake Trick)',
    fearThought: '“What if I weigh 250g when they wanted 500g and they get angry?”',
    confidentReframe: 'Repeating the item + weight aloud before scooping eliminates 90% of billing mistakes and proves you are listening carefully.',
    microHabit: 'Say: "500g Toor Dal and 1L Sunflower Oil, right?" while picking.',
  },
  {
    id: 'psy-gentle-pairing',
    title: '5. The "Kitchen Pairing" Helper Suggestion',
    fearThought: '“I feel awkward trying to sell extra items.”',
    confidentReframe: 'Reminding someone who bought Idli Rice whether they need Urad Dal or Fenugreek actually saves them a second trip to the shop! That is service, not pushing.',
    microHabit: 'Pick just ONE natural pair per basket: Idli Rice -> Urad Dal · Tea Powder -> Sugar/Milk · Sambar Powder -> Tamarind.',
  },
];

export const CUSTOMER_SCENARIOS: CustomerScenario[] = [
  {
    id: 'scen-price-high',
    situation: 'Customer says: “Why is Toor Dal Rs. 176 here? The shop on the corner sells it for Rs. 165!”',
    customerMood: 'Testing value / slightly skeptical',
    whyEmployeeFearsThis: 'New staff fear confrontation and worry they have to defend prices or argue.',
    options: [
      {
        label: '“I don’t know sir, owner fixed the price, take it or leave it.”',
        outcome: 'avoid',
        feedback: 'Sounds defensive and pushes a loyal neighbor straight to the competitor.',
      },
      {
        label: '“Sir, this is Grade-1 double-sorted dal—zero stones and cooks faster. We also have our regular grade at Rs. 162 if you prefer!”',
        outcome: 'best',
        feedback: 'Calmly explains quality without arguing, AND gives the customer an easy choice so they feel respected and in control.',
      },
      {
        label: 'Stay silent and look down at the weighing scale.',
        outcome: 'okay',
        feedback: 'Avoids an argument, but silence makes the customer feel ignored or unsure about quality.',
      },
    ],
    pocketScript: '“This is our Grade-1 clean-sorted quality—cooks soft with no waste. If you want the everyday budget grade, we have that at Rs. 162 too. Which one shall I pack?”',
  },
  {
    id: 'scen-dont-know-item',
    situation: 'Customer asks for an unfamiliar spice or brand you have never heard of before.',
    customerMood: 'Neutral / in a mild hurry',
    whyEmployeeFearsThis: 'Fear of looking clueless on Day 1 or slowing down the counter.',
    options: [
      {
        label: 'Pretend you know and grab the nearest similar packet.',
        outcome: 'avoid',
        feedback: 'Giving the wrong item leads to returns and lowers confidence next time.',
      },
      {
        label: '“Let me check the exact shelf with our senior right now so you get the fresh one—takes 10 seconds.”',
        outcome: 'best',
        feedback: 'Honest, confident, and turns a gap into fast learning—customers appreciate accuracy over guessing.',
      },
      {
        label: '“We don’t have it” without checking.',
        outcome: 'avoid',
        feedback: 'Costs the store a real sale when the item is likely sitting two shelves away.',
      },
    ],
    pocketScript: '“Just 10 seconds—let me confirm the exact brand/shelf so I don’t give you the wrong pack!”',
  },
  {
    id: 'scen-rush-queue',
    situation: 'Three customers are waiting at the counter at 7 PM and one person sighs loudly.',
    customerMood: 'Impatient / tired after work',
    whyEmployeeFearsThis: 'Panic causes shaky hands, math mistakes, and dropping items.',
    options: [
      {
        label: 'Rush wildly without speaking to anyone.',
        outcome: 'okay',
        feedback: 'Waiting feels 2x longer when customers don’t feel acknowledged.',
      },
      {
        label: 'Make brief eye contact with the waiting customer: “I’ll take your list right next, sir—just finishing two items here!”',
        outcome: 'best',
        feedback: 'Psychology rule: An acknowledged wait feels half as long! A 2-second nod instantly calms the queue and lowers your own heart rate.',
      },
      {
        label: 'Tell them “Please wait, can’t you see I’m alone?”',
        outcome: 'avoid',
        feedback: 'Escalates tension and makes everyone uncomfortable.',
      },
    ],
    pocketScript: '“Just finishing this bag, ma’am—give me your slip/list so I can start yours right after!”',
  },
  {
    id: 'scen-gentle-upsell',
    situation: 'Customer buys 5kg Idli Rice and 1L Gingelly Oil and is ready to pay.',
    customerMood: 'Relaxed / regular shopper',
    whyEmployeeFearsThis: 'Worries that suggesting another item will feel greedy or annoying.',
    options: [
      {
        label: '“Do you want to buy biscuits, chocolate, and soap on offer today?”',
        outcome: 'okay',
        feedback: 'Unrelated items feel like a random sales pitch rather than genuine help.',
      },
      {
        label: '“Do you have enough Urad Dal and Fenugreek at home for the batter, or shall I weigh 1kg fresh?”',
        outcome: 'best',
        feedback: 'Feels thoughtful and helpful! Saving the customer a second trip builds goodwill AND naturally increases basket size.',
      },
      {
        label: 'Pack silently and hand over the bill.',
        outcome: 'okay',
        feedback: 'Polite, but misses an easy, helpful moment to boost store sales.',
      },
    ],
    pocketScript: '“Idli rice is packed! Do you need Urad Dal or Fenugreek for grinding, or are you all set?”',
  },
];

export const PICKING_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Greet & Read Aloud',
    detail: 'Smile, take the paper slip or listen calmly, and repeat tricky weights aloud ("500g Toor Dal, right?").',
  },
  {
    step: '02',
    title: 'Pick Heavy Staples First',
    detail: 'Grab rice bags, flour, and sugar first so they sit flat at the bottom of the crate or carry bag.',
  },
  {
    step: '03',
    title: 'Weigh Loose Items Cleanly',
    detail: 'Zero the scale (Tare) before placing the scoop. Seal loose pouches tightly and mark weight if needed.',
  },
  {
    step: '04',
    title: 'Tap Fast-Assist & Check Total',
    detail: 'Tap each item on the Fast-Assist Counter pad so math is 100% error-free—no scribbling mental totals.',
  },
  {
    step: '05',
    title: 'Pack Smart & Close Warmly',
    detail: 'Heavy bottom, oils upright in an inner bag, eggs/bread on top. Hand over with "Check once, thank you, visit again!"',
  },
];

export const STORE_PLAYBOOKS: PlaybookIdea[] = [
  // Maligai Kadai Ideas
  {
    id: 'idea-mk-prepack',
    storeType: 'maligai',
    number: '01',
    topic: 'Counter Speed',
    title: 'Pre-weigh fast-moving 500g & 1kg staples before evening rush',
    whyItMatters:
      'A salesperson still hands every item to the customer personally, but scooping and tying Toor Dal, Sugar, and Tamarind during peak hours creates long queues.',
    howToApply:
      'Every afternoon between 2 PM and 4 PM, weigh 15–20 ready pouches each of top 8 dals and grains and stack them behind the counter.',
    quickTip: 'Keeps the personal Maligai feel while cutting average serving time in half.',
  },
  {
    id: 'idea-mk-labels',
    storeType: 'maligai',
    number: '02',
    topic: 'Zero-Mistake Picking',
    title: 'Put bold Tamil + English names and daily rates on every jar',
    whyItMatters:
      'New staff with zero business background freeze or mix up similar-looking spices and dals when rates are only in the owner’s head.',
    howToApply:
      'Label the front of every jar with large print name, local name, and a small chalk/sleeve tag for today’s 1kg and 500g price.',
    quickTip: 'Anyone joining on Day 1 can immediately read rates without shouting across the shop.',
  },
  {
    id: 'idea-mk-quickbill',
    storeType: 'maligai',
    number: '03',
    topic: 'Fast Billing',
    title: 'Replace mental addition with a tap-and-sum tablet or rate chart',
    whyItMatters:
      'Scribbling totals on rough paper slips causes slow re-checking and occasional math errors that hurt trust.',
    howToApply:
      'Keep a laminated 250g/500g/1kg price grid next to the scale or use a simple tap-to-add phone billing sheet while packing.',
    quickTip: 'Salesperson picks and weighs as usual; total appears cleanly with zero calculator delay.',
  },
  {
    id: 'idea-mk-whatsapp',
    storeType: 'maligai',
    number: '04',
    topic: 'Online & Repeat Orders',
    title: 'Launch "Morning WhatsApp List, Evening No-Wait Pickup"',
    whyItMatters:
      'Neighborhood working families love Maligai quality but skip evenings because they hate standing in line.',
    howToApply:
      'Place a counter card: "WhatsApp your monthly or daily list before 11 AM — pick up your packed bag in 1 minute at 6 PM."',
    quickTip: 'Zero app or delivery cost needed to start taking online neighborhood orders.',
  },
  {
    id: 'idea-mk-pairing',
    storeType: 'maligai',
    number: '05',
    topic: 'Friendly Sales',
    title: 'Train staff on 1 helpful "Kitchen Pairing" reminder per basket',
    whyItMatters:
      'Fearful new employees think selling extra means pushing junk. Reminding customers of missing cooking pairs feels like genuine care.',
    howToApply:
      'Teach 3 natural pairs: Idli Rice -> Urad Dal · Sambar Powder -> Tamarind · Tea Dust -> Sugar/Jaggery.',
    quickTip: 'Raises average bill by 12–18% while making customers grateful they didn’t forget.',
  },
  {
    id: 'idea-mk-credit',
    storeType: 'maligai',
    number: '06',
    topic: 'Cash Hygiene',
    title: 'Keep a single clear closing tally for cash, UPI, and credit',
    whyItMatters:
      'Manual shops often feel "busy all day" yet wonder why cash in the drawer feels short at night.',
    howToApply:
      'Write a 3-line notebook tally at 9:30 PM: Cash Drawer + UPI App Total + Written Credit Slips.',
    quickTip: 'Takes 5 minutes nightly and stops unrecorded leaks immediately.',
  },

  // Supermarket Ideas
  {
    id: 'idea-sm-gbp',
    storeType: 'supermarket',
    number: '01',
    topic: 'Local Visibility',
    title: 'Complete Google Business Profile + checkout review QR standee',
    whyItMatters:
      'Having an active POS does not bring new walk-ins. Most nearby families search "supermarket near me" on Google Maps.',
    howToApply:
      'Upload 8 bright photos (entrance, fresh produce, aisles), confirm store hours, and ask happy regular shoppers to scan the review QR.',
    quickTip: 'Stores with 50+ recent local reviews appear first in neighborhood map results.',
  },
  {
    id: 'idea-sm-whatsapp',
    storeType: 'supermarket',
    number: '02',
    topic: 'WhatsApp Sales',
    title: 'Send one clean Thursday "Weekend Basket" WhatsApp broadcast',
    whyItMatters:
      'Customers forget to visit mid-week unless reminded with useful, fresh weekend offers.',
    howToApply:
      'Collect opt-in numbers at the POS counter and send 1 crisp image/list every Thursday at 5 PM with 4–5 weekend staples.',
    quickTip: 'Ask customers to reply with item numbers for home delivery or express pickup.',
  },
  {
    id: 'idea-sm-gst',
    storeType: 'supermarket',
    number: '03',
    topic: 'Tax Clarity',
    title: 'Audit POS tax slabs so 0% staples and 5%–18% packs never mix',
    whyItMatters:
      'Tax fear comes from messy POS setup. Clean slabs protect the owner and capture full supplier Input Tax Credit.',
    howToApply:
      'Sit with a local CA once to verify top 100 fast-moving SKUs in the POS and keep distributor GST bills filed monthly.',
    quickTip: 'Clean POS billing builds clean turnover records for easier bank business loans.',
  },
  {
    id: 'idea-sm-offers',
    storeType: 'supermarket',
    number: '04',
    topic: 'Profit-Safe Offers',
    title: 'Swap flat 5%–10% discounts for minimum-basket combo perks',
    whyItMatters:
      'Discounting low-margin items like sugar or oil wipes out net profit even when the shop looks crowded.',
    howToApply:
      'Offer "Free Home Delivery above Rs. 599" or "Combo Rice + Masala pack" instead of cutting single-item prices.',
    quickTip: 'Lifts average bill size while keeping gross margins healthy.',
  },
  {
    id: 'idea-sm-fifo',
    storeType: 'supermarket',
    number: '05',
    topic: 'Expiry Control',
    title: 'Run a 15-minute morning FIFO rotation on dairy, bread & snacks',
    whyItMatters:
      'Expired packets sitting behind fresh stock quietly drain Rs. 8,000–Rs. 15,000/month straight out of profit.',
    howToApply:
      'Train floor staff to pull older dates to the front every morning and move items within 20 days of expiry to a front quick-sale basket.',
    quickTip: 'Zero extra software needed—just a simple opening-hour habit.',
  },
  {
    id: 'idea-sm-checkout',
    storeType: 'supermarket',
    number: '06',
    topic: 'Billing Counter',
    title: 'Place high-margin small packs within arm’s reach of the POS',
    whyItMatters:
      'Shoppers wait 1–2 minutes at checkout—ideal for high-margin dry fruits, spices, soaps, and snacks.',
    howToApply:
      'Clear messy clutter around the POS monitor and arrange 6 tidy impulse baskets with clear MRP tags.',
    quickTip: 'Adds effortless extra margin to every fourth walk-in bill.',
  },
];

