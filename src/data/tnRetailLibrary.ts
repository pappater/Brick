import type { TrainingChapter } from '../types';

export const TN_RETAIL_CHAPTERS: TrainingChapter[] = [
  {
    id: 'ch-01-site-economics',
    chapterNumber: '01',
    pillar: 'Store Setup & Layout',
    title: 'Site Selection, Rent Math & Catchment Economics',
    subtitle: 'How to size a Maligai Kadai or Supermarket so fixed rent never chokes monthly cash flow.',
    readMinutes: 6,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Most struggling retail stores do not fail because of bad products—they fail on Day 1 by locking into high fixed rent or putting all their capital into fancy racks instead of fast-moving stock. In neighborhood grocery retail across South India, your gross margin averages 14%–18%. That means every rupee of rent must be earned by selling 6x–7x of groceries.',
      'Whether you are opening a 250 sq.ft Maligai Kadai in a residential colony or upgrading a 1,200 sq.ft Supermarket near a main bazaar, treat your shop economics like an engineering equation: keep monthly rent under 3%–4% of projected sales, protect 65% of your startup budget for inventory and working cash, and validate actual evening walk-in traffic before signing a 10-month advance.',
    ],
    howToSteps: [
      {
        stepTitle: 'Run the 2-Window Footfall Count',
        detail: 'Stand outside the shop site on a Tuesday and a Saturday between 7:30–9:00 AM and 6:00–8:00 PM. Count two-wheelers slowing down and families walking with bags.',
      },
      {
        stepTitle: 'Apply the 4% Rent Ceiling Rule',
        detail: 'If monthly rent is Rs. 20,000, your store needs at least Rs. 5,00,000/month in sales (Rs. 16,500/day) so rent stays at 4%. If daily bills average Rs. 220, you need ~75 bills/day.',
      },
      {
        stepTitle: 'Split Capital 65 / 25 / 10',
        detail: 'Allocate 65% to fast-moving opening inventory + 2 months reserve cash, 25% to racks/scale/billing setup, and 10% to signboard, lighting & launch visibility.',
      },
      {
        stepTitle: 'Map the 500-Meter Competition Radius',
        detail: 'List every nearby Maligai shop, Reliance/DMart, and weekly sandhai. Identify what they do poorly (e.g., slow billing, poor loose dal quality, no WhatsApp delivery) and make that your edge.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Choose a ground-floor site with easy two-wheeler parking and step-free entry for elders.',
        dontDoThis: 'Rent a cheaper shop 3 steps up or with a blind pillar blocking the signboard.',
      },
      {
        doThis: 'Keep 2 months of operating expenses + distributor restock cash untouched in reserve.',
        dontDoThis: 'Spend 100% of your cash on interiors and run out of money to buy rice & oil in Week 3.',
      },
      {
        doThis: 'Negotiate a 12-month rent freeze and clear signage permission in the rental agreement.',
        dontDoThis: 'Pay a massive 10-month deposit on verbal promises without checking water/EB three-phase load.',
      },
    ],
    referenceTitle: 'Store Format Benchmarks (Regional Retail)',
    referenceRows: [
      { label: 'Compact Maligai (150–350 sq.ft)', value: '60–110 bills/day', note: 'Target Rs. 15,000–25,000/day; focus on staples + daily dairy' },
      { label: 'Neighborhood Mini-Mart (500–1,000 sq.ft)', value: '120–220 bills/day', note: 'Target Rs. 40,000–75,000/day; open racks + 1–2 POS counters' },
      { label: 'Full Supermarket (1,200+ sq.ft)', value: '250+ bills/day', note: 'Target Rs. 1,00,000+/day; veg + dairy + FMCG + home care' },
      { label: 'Safe Rent-to-Sales Ratio', value: '2.5% – 4.0%', note: 'Above 6% puts severe pressure on net profit' },
    ],
    workedExample: {
      title: 'Rent Feasibility Check Before Signing a Lease',
      scenario: 'A corner shop in a Tier-2 town asks Rs. 24,000/month rent with Rs. 2,00,000 advance.',
      calculationSteps: [
        'Maximum safe rent ratio = 4% of monthly sales -> Minimum monthly sales needed = Rs. 24,000 ÷ 0.04 = Rs. 6,00,000/month.',
        'Daily sales target = Rs. 6,00,000 ÷ 30 days = Rs. 20,000/day.',
        'If expected average family bill = Rs. 250 -> You need 80 paying bills/day (about 30 morning + 50 evening walk-ins).',
        'If your 2-day evening footfall count only shows 45 total passersby entering, negotiate rent down to Rs. 15,000 or pick a busier street.',
      ],
      takeaway: 'Never hope sales will catch up to high rent later—validate the 80-bill math before paying advance.',
    },
    edgeCases: [
      {
        situation: 'Owner insists on a 10-month non-refundable goodwill ("pugdi") or huge deposit',
        action: 'Walk away or lock a minimum 5-year registered lease with an agreed 5% annual escalation cap so your work does not build someone else’s value.',
      },
      {
        situation: 'Low street visibility behind parked autos or electric poles',
        action: 'Mount an elevated perpendicular side-blade signboard with clean Tamil + English lighting so approaching two-wheelers spot your store 50 meters early.',
      },
    ],
    scripts: {
      english: '“We checked evening footfall across 4 days—our goal is 80 daily bills at Rs. 250 average to keep rent under 4%.”',
      tanglish: '“Evening 6–9 PM rush 4 days count pannom—daily 80 bills @ Rs. 250 vandhaa rent 4% kulla safe-aa irukkum.”',
      tamil: '“மாலை 6–9 மணி நடமாட்டத்தை 4 நாட்கள் கணக்கிட்டோம்—தினமும் 80 பில்கள் வந்தால் வாடகை 4%-க்குள் பாதுகாப்பாக இருக்கும்.”',
    },
    youtubeTopics: [
      { title: 'How to Start a Supermarket / Maligai Kadai Investment & Profit Guide', language: 'Tamil', searchQuery: 'supermarket business plan investment profit tamil' },
      { title: 'Grocery Store Site Selection & Rent Calculation', language: 'English', searchQuery: 'grocery store location selection rent to sales ratio' },
    ],
    liveActionSteps: [
      'Calculate your current rent as a % of monthly sales and set a 90-day target.',
      'List your 3 closest competitors and write down 1 convenience edge you offer over each.',
    ],
    matchRules: {
      maturities: ['Planning / New Starter (0–1 yr)', 'New Launch Setup', 'Maligai-to-Supermarket Upgrade'],
      competition: ['Quick-commerce (Blinkit / Zepto / Instamart)', 'Big chains (Reliance / DMart / More)'],
    },
  },
  {
    id: 'ch-02-layout-racks',
    chapterNumber: '02',
    pillar: 'Store Setup & Layout',
    title: 'Store Layout, Rack Ergonomics & Customer Flow',
    subtitle: 'Designing aisles, lighting, and counter reach so shoppers naturally buy more with zero confusion.',
    readMinutes: 6,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'In a Maligai Kadai, layout is about **Salesperson Reach Speed**: every second a helper walks back and forth to grab mustard, tamarind, or 1kg rice adds up across 100 customers. Fast-moving items must sit within one arm-stretch of the weighing scale, while bulk 25kg sacks rest on wooden/plastic pallets away from floor dampness.',
      'In a Supermarket, layout is about **Shopper Path Engineering**: customers walk counterclockwise if guided gently, and spend 3x longer in well-lit, clutter-free aisles. Putting everyday essentials (Rice, Oil, Milk) at the far corner pulls shoppers past profitable snacks, dry fruits, and home-care bays.',
    ],
    howToSteps: [
      {
        stepTitle: 'Zone the Maligai Counter in 3 Rings',
        detail: 'Ring 1 (arm’s reach of scale): Pre-weighed 500g/1kg dals, sugar, tamarind, tea, biscuits. Ring 2 (2 steps away): Cooking oils, packaged masalas, soaps. Ring 3 (pallet floor): 10kg/25kg rice bags.',
      },
      {
        stepTitle: 'Apply the Supermarket Eye-Level Margin Rule',
        detail: 'Reserve bottom shelves (ankle height) for heavy 5L cans & detergents; place high-margin dry fruits, specialty masalas, and cosmetics at chest-to-eye level (4 ft to 5.5 ft).',
      },
      {
        stepTitle: 'Light for Freshness (4000K Neutral White)',
        detail: 'Avoid dim yellow bulbs or harsh blue tube lights. Clean 4000K LED panels make vegetables, grains, and packaging look crisp and clean from the street.',
      },
      {
        stepTitle: 'Engineer the Checkout Impulse Zone',
        detail: 'Keep the billing desk clean—no messy cartons. Place 5–6 small high-margin baskets (mint, chocolates, small spice sachets, wet wipes) within reach while customers wait for UPI.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Keep supermarket aisles at least 3.5–4 feet wide so two shoppers with baskets can pass comfortably.',
        dontDoThis: 'Stack cardboard boxes in the middle of aisles—shoppers turn around and skip the back shelves.',
      },
      {
        doThis: 'Raise rice & dal sacks on 4-inch plastic/wooden pallets away from damp floors and wall moisture.',
        dontDoThis: 'Leave jute/PP rice bags directly on wet tile floors after mopping.',
      },
      {
        doThis: 'Hang clear category boards above every aisle in English + Tamil.',
        dontDoThis: 'Expect first-time customers to hunt across 5 shelves for baking soda or agarbatti.',
      },
    ],
    referenceTitle: 'Rack & Merchandising Specifications',
    referenceRows: [
      { label: 'Eye-Level Sweet Spot', value: '48" – 66" from floor', note: 'Place 20%–30% margin snacks, dry fruits, personal care here' },
      { label: 'Supermarket Aisle Width', value: '3.5 ft – 4.5 ft', note: 'Allows smooth passing without shoulder bumping' },
      { label: 'Rice / Bulk Pallet Clearance', value: '4" – 6" off floor', note: 'Protects from monsoon dampness and pests' },
      { label: 'Lighting Color Temp', value: '4000K Neutral White', note: 'Shows true natural grain & vegetable colors' },
    ],
    scripts: {
      english: '“Fresh snacks and dry fruits are right at eye level in Aisle 2, and bulk rice bags are at the back wall.”',
      tanglish: '“Fresh snacks & dry fruits Aisle 2-la irukku ma’am—bulk rice bags back side-la vachirukkom.”',
      tamil: '“புதிய தின்பண்டங்கள் மற்றும் உலர் பழங்கள் 2-வது வரிசையில் உள்ளன—பெரிய அரிசி மூட்டைகள் பின்புறம் உள்ளன.”',
    },
    youtubeTopics: [
      { title: 'Mini Supermarket Rack Setup & Layout Design', language: 'Tamil', searchQuery: 'supermarket rack arrangement setup tamil' },
      { title: 'Retail Store Planogram & Eye Level Merchandising', language: 'English', searchQuery: 'grocery store layout planogram strategy' },
    ],
    liveActionSteps: [
      'Move top 8 fast-moving Maligai staples within arm’s reach of your weighing scale (or place Supermarket staples at the back bay).',
      'Clear checkout counter clutter and set up 4 high-margin impulse trays near UPI QR.',
    ],
    matchRules: {
      maturities: ['Maligai-to-Supermarket Upgrade', 'New Launch Setup', 'Product & Category Expansion', 'Multi-Branch / Process Standardization'],
      headaches: ['Messy shelves / unlabeled jars', 'Long evening queues'],
    },
  },
  {
    id: 'ch-03-sourcing-wholesale',
    chapterNumber: '03',
    pillar: 'Sourcing & Pricing',
    title: 'Wholesale Sourcing, Mandi Buying & Supplier Terms',
    subtitle: 'How to buy right, inspect grain/dal quality, and avoid getting trapped by "free scheme" dead stock.',
    readMinutes: 7,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Retail profit is made when you **buy**, not just when you sell. A 2% saving on wholesale rice, dal, and edible oil rates adds straight to your bottom line without raising prices on a single customer. Yet many store owners stick to one lazy distributor or fall for "Buy 20 packs get 2 free" schemes on slow-moving items that sit unsold for 5 months.',
      'Smart storekeepers separate buying into two buckets: **Weekly Cash Fast-Movers** (rice, dals, oils, milk, bread—negotiated sharply across 2+ quotes) and **Distributor-Managed FMCG** (soaps, shampoos, biscuits—where you insist on expiry replacement and clean GST invoices).',
    ],
    howToSteps: [
      {
        stepTitle: 'Benchmark 2–3 Wholesale Quotes Every Monday',
        detail: 'Check Monday morning rates for Ponni Rice, Toor Dal, Urad Dal, Moong Dal, Sugar, and Tamarind across your local mandi and one alternate wholesaler.',
      },
      {
        stepTitle: 'Inspect Loose Grains Before Unloading',
        detail: 'Check moisture (clumping), dust/stones, and weevil holes in sample scoops from the middle of the sack—not just the top.',
      },
      {
        stepTitle: 'Apply the 14-Day Cash Turn Filter',
        detail: 'Only accept extra bulk cartons if you can sell 100% of that stock within 14 days. Otherwise, keep your cash liquid for daily sellers.',
      },
      {
        stepTitle: 'Demand Damaged & Expiry Exchange Terms Upfront',
        detail: 'Before onboarding any new FMCG/snack brand, confirm in writing/WhatsApp whether the distributor takes back unsold near-expiry packs.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Buy fast-moving rice and dals weekly in clean, fresh batches so aroma and cooking quality stay top-notch.',
        dontDoThis: 'Over-stock 3 months of dal just for a tiny Rs. 1/kg discount while losing weight to moisture drying.',
      },
      {
        doThis: 'Keep a single WhatsApp group or notebook listing exact landed cost (wholesale rate + transport) per item.',
        dontDoThis: 'Guess your cost price when setting weekend bundle prices.',
      },
      {
        doThis: 'Negotiate 7–14 days credit strictly on high-trust repeat distributors and pay on the exact promised date.',
        dontDoThis: 'Delay distributor payments past due date—good wholesalers stop offering you their lowest cash rates.',
      },
    ],
    referenceTitle: 'Category Buying & Margin Reference',
    referenceRows: [
      { label: 'Staples (Rice, Sugar, Atta, Oil)', value: '6% – 11% Margin', note: 'Weekly rotation; compete on freshness & fair rate' },
      { label: 'Dals & Pulses (Grade-1 Sorted)', value: '12% – 18% Margin', note: 'Double-sorted zero-stone dal commands loyal repeat buyers' },
      { label: 'Whole Spices, Masalas & Dry Fruits', value: '20% – 35% Margin', note: 'Primary profit driver; pack cleanly in 50g/100g/200g' },
      { label: 'Branded FMCG (Soaps, Biscuits)', value: '10% – 18% Margin', note: 'Always take GST invoice + verify expiry replacement rule' },
    ],
    scripts: {
      english: '“We turn fast movers every 7 days—give us your sharpest cash rate on 10 sacks and confirm damaged-pack exchange.”',
      tanglish: '“Enga shop-la fast movers 7 days-la move aagum sir—10 bag cash rate sharp-aa podunga, damage return confirm pannunga.”',
      tamil: '“எங்கள் கடையில் 7 நாட்களில் சரக்கு விற்றுவிடும்—10 மூட்டைக்கான குறைந்த விலையும் சேதமடைந்த பொருள் மாற்றும் விதியும் உறுதி செய்யுங்கள்.”',
    },
    youtubeTopics: [
      { title: 'Wholesale Grocery Buying & Margin Calculation', language: 'Tamil', searchQuery: 'wholesale grocery business profit margin tamil' },
      { title: 'How to Negotiate with FMCG Distributors', language: 'English', searchQuery: 'kirana fmcg distributor margin negotiation' },
    ],
    liveActionSteps: [
      'Compare Monday wholesale quotes from 2 suppliers for your top 10 staples.',
      'Audit all slow-moving distributor cartons currently sitting >45 days and pause re-ordering them.',
    ],
    matchRules: {
      headaches: ['Unorganized supplier buying'],
      moneyWorries: ['Wholesale price swings', 'Thin margins'],
      categories: ['Loose staples / dals / rice'],
    },
  },
  {
    id: 'ch-04-pricing-offers',
    chapterNumber: '04',
    pillar: 'Sourcing & Pricing',
    title: 'Pricing Psychology, KVI Anchors & Margin-Safe Offers',
    subtitle: 'Why flat 10% discounts destroy grocery cash flow, and how smart stores beat Blinkit & DMart profitably.',
    readMinutes: 6,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Every grocery shopper remembers the price of just 8–10 **Known Value Items (KVIs)**: 500ml Milk, 1L Sunflower Oil, 1kg Sugar, 1kg Toor Dal, 1kg Onion/Tomato, and 25kg Ponni Rice. If these 10 items are priced fairly and transparently, customers mentally label your entire store as "reasonably priced."',
      'The trap owners fall into is running **flat 5% or 10% storewide discounts**. In a business with 16% average gross margin, a 10% discount wipes out 62% of your profit—forcing you to sell 2.6x more volume just to earn the same rupee cash. Instead, keep KVIs sharp and run **Minimum-Basket Thresholds** or **Staple + High-Margin Combos**.',
    ],
    howToSteps: [
      {
        stepTitle: 'Lock Your 10 KVI Anchor Prices',
        detail: 'Check local competitors weekly on those 10 everyday KVIs and price them cleanly without losing money.',
      },
      {
        stepTitle: 'Replace Percentage Cuts with Basket Thresholds',
        detail: 'Offer "Free Home Delivery above Rs. 599" or "Complimentary 100g Spice Pack above Rs. 799" instead of cutting item prices.',
      },
      {
        stepTitle: 'Build 2-Item Profitable Combos',
        detail: 'Pair 1 low-margin staple (5kg Rice or 1L Oil) with 1 high-margin item (House Sambar Powder or Ghee) at a tidy combo price.',
      },
      {
        stepTitle: 'Run Slow-Hour Specials (Tue–Thu 11 AM–4 PM)',
        detail: 'Never discount Saturday evening peak rush when shoppers are already buying at full price. Shift offers to quiet Tuesday–Thursday afternoons.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Show "Combo Savings in Rupees" (e.g., Save Rs. 35 on Family Sambar Kit) instead of vague percentages.',
        dontDoThis: 'Print "Flat 10% Off Storewide" banners that give away margin on oil, sugar, and milk.',
      },
      {
        doThis: 'Use 2-tier quality options (e.g., Grade-1 Sorted Dal at Rs. 176 + Regular Grade at Rs. 162) so price-sensitive buyers stay.',
        dontDoThis: 'Argue when a customer says a corner shop is Rs. 10 cheaper—calmly show both grades.',
      },
      {
        doThis: 'Counter Quick-Commerce (Blinkit/Zepto) by highlighting zero delivery/handling fees & loose-gram flexibility.',
        dontDoThis: 'Try to out-burn venture-funded apps on single-item flash discounts.',
      },
    ],
    referenceTitle: 'Discount Impact Reality Table (On 16% Gross Margin)',
    referenceRows: [
      { label: '0% Discount (Normal)', value: '16.0% Margin Left', note: 'Baseline 1.0x volume needed' },
      { label: '5% Flat Discount', value: '11.0% Margin Left', note: 'Must sell 1.45x volume just to earn the same profit' },
      { label: '10% Flat Discount', value: '6.0% Margin Left', note: 'Must sell 2.67x volume just to break even on rupee profit' },
      { label: 'Rs. 699 Basket Perk (Rs. 25 cost)', value: '~12.4% Net Margin', note: 'Raises average bill + grows profit safely' },
    ],
    workedExample: {
      title: 'Why a "Rs. 699 Basket Gift" Beats "Flat 10% Off"',
      scenario: 'A store sells Rs. 30,000/day at 16% gross margin (Rs. 4,800 daily gross profit).',
      calculationSteps: [
        'Option A (Flat 10% Discount): Sales stay Rs. 30,000, discount costs Rs. 3,000 -> Gross profit crashes from Rs. 4,800 to Rs. 1,800/day.',
        'Option B (Free 100g House Sambar Powder costing Rs. 22 on bills >= Rs. 699): Average bill jumps from Rs. 260 to Rs. 420 across 40% of shoppers.',
        'Revenue rises to Rs. 36,000 -> Gross profit = Rs. 5,760 minus Rs. 660 gift cost = Rs. 5,100 net gross profit (+Rs. 300/day extra profit, happier customers!).',
      ],
      takeaway: 'Customers value tangible kitchen perks ("free 100g masala + free doorstep drop") more than thin 5% math cuts—and you protect cash.',
    },
    edgeCases: [
      {
        situation: 'Competitor across the road drops 1L Sunflower Oil Rs. 8 below your cost for 3 days',
        action: 'Do not panic-match below cost on bulk crates. Limit match to "1 pouch per family bill above Rs. 499" so cherry-pickers cannot drain your cash.',
      },
      {
        situation: 'Shopper asks for an unadvertised discount at billing',
        action: 'Never cut random cash on single items; point to today’s combo board ("Sir, if you add 1kg Toor Dal, you save Rs. 28 cleanly on the combo!").',
      },
    ],
    scripts: {
      english: '“On baskets above Rs. 699, we give free local delivery plus a complimentary 100g masala pack—no extra delivery fees!”',
      tanglish: '“Rs. 699-ku mela vaangina free home delivery + bonus 100g masala pack kidaikkum ma’am—delivery fee illa!”',
      tamil: '“ரூ.699-க்கு மேல் வாங்கினால் இலவச ஹோம் டெலிவரி மற்றும் 100 கிராம் மசாலா பாக்கெட் இலவசம்!”',
    },
    youtubeTopics: [
      { title: 'Markup vs Margin & Discount Trap in Retail', language: 'English', searchQuery: 'retail pricing markup vs margin discount trap' },
      { title: 'Smart Offer Ideas for Supermarkets Without Losing Profit', language: 'Tamil', searchQuery: 'supermarket offer ideas profit tamil' },
    ],
    liveActionSteps: [
      'Identify your 10 KVI anchor items and verify their prices match local expectations.',
      'Launch 1 minimum-basket offer (e.g., Free Delivery above Rs. 599) to replace flat percentage cuts.',
    ],
    matchRules: {
      moneyWorries: ['Thin margins', 'Blanket discounts hurting profit'],
      competition: ['Quick-commerce (Blinkit / Zepto / Instamart)', 'Big chains (Reliance / DMart / More)'],
      goals: ['Increase average bill value'],
    },
  },
  {
    id: 'ch-05-tn-compliance-gst',
    chapterNumber: '05',
    pillar: 'Tax & Compliance',
    title: 'Retail Compliance, FSSAI, Udyam & GST Primer',
    subtitle: 'Replacing street rumors with exact rules for FSSAI, GST slabs, Composition vs Regular, State Shops Act, and Legal Metrology.',
    readMinutes: 7,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Fear and misinformation around taxes cause more bad business decisions than almost anything else. Shop owners hear neighbors say *"If you put a billing machine, the government takes 18% on everything!"*—which is completely false. Unbranded loose essentials (rice, dals, fresh milk, vegetables, salt) carry **0% GST**. Only packaged/branded staples are 5%, and snacks/detergents/cosmetics sit at 12% or 18%.',
      'Even better: when you register properly (FSSAI, free Udyam MSME, State Shops & Establishments, and clean GST when applicable), you stop worrying about surprise inspections, claim supplier Input Tax Credit (ITC) instead of paying double tax, and qualify for low-interest bank working capital loans instead of costly private finance.',
    ],
    howToSteps: [
      {
        stepTitle: 'Step 1: Get FSSAI License (Mandatory for All Food Sellers)',
        detail: 'Turnover under Rs. 12 Lakh/yr -> FSSAI Basic Registration (~Rs. 100/yr). Turnover Rs. 12 Lakh to Rs. 20 Cr -> FSSAI State License. Display the 14-digit FSSAI number clearly at your counter.',
      },
      {
        stepTitle: 'Step 2: Register Free Udyam MSME + State Shops & Establishments',
        detail: 'Udyam registration on the govt portal is 100% free and takes 15 minutes with Aadhaar + PAN. Keep your State Labour Dept Shops & Establishments certificate renewed and framed.',
      },
      {
        stepTitle: 'Step 3: Understand Your GST Path Clearly',
        detail: 'Below Rs. 40 Lakh annual goods turnover: GST registration is generally optional for intra-state B2C. Above Rs. 40L (up to Rs. 1.5 Cr): you can pick GST Composition (flat 1% on taxable goods, simple quarterly filing, no ITC) OR Regular GST (collect slab-wise tax, claim full supplier Input Tax Credit).',
      },
      {
        stepTitle: 'Step 4: Legal Metrology Weighing Scale Stamping',
        detail: 'Every commercial weighing scale used in a provision store or supermarket must carry a valid State Legal Metrology verification seal/certificate renewed annually.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Separate 0% unbranded loose goods from 5%/12%/18% packaged SKUs inside your POS/billing sheet.',
        dontDoThis: 'Charge or file a single blended GST % across all items—that causes notices and margin leaks.',
      },
      {
        doThis: 'Collect GST invoices from every wholesale distributor if you are on Regular GST so you claim Input Tax Credit.',
        dontDoThis: 'Take informal "kacha" wholesale slips when you are already billing customers on Regular GST.',
      },
      {
        doThis: 'Pay a local CA Rs. 1,000–1,500 once a quarter to review your books calmly.',
        dontDoThis: 'Follow unverified WhatsApp forwards or competitor rumors on tax thresholds.',
      },
    ],
    referenceTitle: 'Retail Compliance & GST Quick Reference',
    referenceRows: [
      { label: 'FSSAI Basic vs State', value: '< Rs. 12L vs > Rs. 12L', note: 'Mandatory for every Maligai Kadai & Supermarket' },
      { label: 'Udyam MSME Certificate', value: 'Free (Online)', note: 'Unlocks Mudra / bank OD working capital loans' },
      { label: 'GST Turnover Threshold (Goods)', value: 'Rs. 40 Lakh / yr', note: 'Composition (1%, up to 1.5 Cr) vs Regular (with ITC)' },
      { label: 'Common Grocery GST Slabs', value: '0% / 5% / 12% / 18%', note: 'Loose staples 0% · Branded grain/oil 5% · Snacks/care 12–18%' },
      { label: 'Legal Metrology Scale Seal', value: 'Annual Renewal', note: 'Mandatory on all counter digital weighing scales' },
    ],
    workedExample: {
      title: 'Regular GST Input Tax Credit (ITC) vs. Composition Scheme',
      scenario: 'A Supermarket crosses Rs. 55 Lakh annual turnover: 40% loose 0% staples (Rs. 22L) + 60% packaged 5%/12%/18% FMCG (Rs. 33L).',
      calculationSteps: [
        'Under Composition (1% flat on total turnover): Annual tax outflow = 1% of Rs. 55L = Rs. 55,000 (cannot collect GST on bill or claim supplier ITC; super simple quarterly return).',
        'Under Regular GST (claiming supplier ITC): If you buy Rs. 28L taxable FMCG with Rs. 3.10L GST paid to distributors and sell for Rs. 33L collecting Rs. 3.65L GST, your net cash GST paid to govt = Rs. 3.65L - Rs. 3.10L = Rs. 55,000 (tax only on your margin!).',
        'If 100% of your shoppers are retail B2C families and you want zero monthly invoice stress below Rs. 1.5 Cr, Composition saves CA fees. If you sell B2B to hotels/hostels who demand tax invoices, Regular GST is mandatory.',
      ],
      takeaway: 'You never pay 18% out of pocket on your full sales—Input Tax Credit ensures tax applies only to your retail margin.',
    },
    edgeCases: [
      {
        situation: 'Distributor offers "without bill" stock 3% cheaper when you are on Regular GST',
        action: 'Refuse it—if you lose the 5% or 12% Input Tax Credit, you end up paying 2%–9% MORE tax out of your own pocket plus audit risk.',
      },
      {
        situation: 'Mixed festive gift basket containing 0% rice + 5% ghee + 18% chocolates',
        action: 'Print itemized components on the bill (or check mixed-supply highest-rate rule with your CA) rather than bundling blindly under a single code.',
      },
    ],
    scripts: {
      english: '“Our 0% loose staples and 5%–12% packaged items are mapped cleanly, and all licenses are displayed at the counter.”',
      tanglish: '“Loose items 0% GST, packed items 5%–12% GST-nu POS-la clear-aa pirichirukkom—FSSAI & scale seal counter-la ready!”',
      tamil: '“தளர்வான பொருட்கள் 0% GST மற்றும் பாக்கெட் பொருட்கள் 5%–12% எனப் பிரித்துள்ளோம்—FSSAI மற்றும் எடை முத்திரை தயாராக உள்ளது.”',
    },
    youtubeTopics: [
      { title: 'GST Registration, Composition vs Regular for Grocery Shops', language: 'Tamil', searchQuery: 'gst for grocery shop composition scheme tamil' },
      { title: 'FSSAI License & Shops Act Explained for Retail', language: 'Tamil', searchQuery: 'fssai license shops and establishment tamil' },
    ],
    liveActionSteps: [
      'Check your FSSAI, Udyam MSME, and weighing scale Legal Metrology seal expiry dates this week.',
      'Audit top 50 SKUs with a CA or POS vendor to verify 0% loose vs 5%/12%/18% tax mapping.',
    ],
    matchRules: {
      registrations: ['Unregistered / informal', 'Not sure / confused about rules', 'GST Regular', 'GST Composition'],
      moneyWorries: ['Confusion on GST slabs for groceries'],
      goals: ['Fix GST / margin hygiene'],
    },
  },
  {
    id: 'ch-06-billing-speed-pos',
    chapterNumber: '06',
    pillar: 'Operations & Billing',
    title: 'Billing Speed, POS Hygiene & Zero-Queue Checkout',
    subtitle: 'How to speed up manual Maligai counters and streamline Supermarket POS queues without rushing customers.',
    readMinutes: 5,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Customers do not mind spending 4 minutes picking fresh vegetables—they hate standing idle for 4 minutes waiting to pay. In a manual Maligai Kadai, delays happen when the storekeeper scribbles weights on paper and adds numbers manually. In a Supermarket, delays happen when loose pre-packed items have no barcodes or cashiers search codes one by one.',
      'You do not need expensive enterprise software to double checkout speed. Fixing two bottlenecks—**laminated weight-rate grids / barcode stickers on pre-packs** and **parallel UPI scanning while bagging**—cuts wait time by 40%–50% immediately.',
    ],
    howToSteps: [
      {
        stepTitle: 'Eliminate Mental Math at Manual Counters',
        detail: 'Laminate a clean table beside the scale showing exact 100g, 250g, 500g, and 1kg prices for your top 25 loose items—or use a simple tap-and-sum tablet sheet.',
      },
      {
        stepTitle: 'Pre-Barcode Loose Supermarket Packs',
        detail: 'Print store-generated weight stickers (or fixed 500g/1kg barcodes) on every house-packed dal, masala, and dry-fruit pouch.',
      },
      {
        stepTitle: 'Run Parallel Bagging & UPI Payment',
        detail: 'Call out the total before tying the final bag knot and point calmly to the UPI QR standee + Soundbox facing the customer.',
      },
      {
        stepTitle: 'Split Roles During 6–9 PM Peak Rush',
        detail: 'Never let 1 person pick, weigh, pack, AND collect cash if 2 staff are present. Person A picks & weighs; Person B totals & collects payment.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Place the UPI Soundbox and QR standee at eye level facing the customer, never hidden behind jars.',
        dontDoThis: 'Wait until the bag is handed over to start reading out prices or pulling out the calculator.',
      },
      {
        doThis: 'Test barcode scanner & thermal paper roll levels at 8:30 AM before rush starts.',
        dontDoThis: 'Run out of thermal receipt paper in the middle of a Saturday evening queue.',
      },
    ],
    referenceTitle: 'Checkout Speed Benchmarks',
    referenceRows: [
      { label: 'Manual Paper Slip (Unoptimized)', value: '3.5 – 5.0 min / customer', note: 'High math error & queue abandonment risk' },
      { label: 'Maligai Pre-Weighed + Rate Grid', value: '1.2 – 1.8 min / customer', note: 'Keeps personal service while cutting wait >50%' },
      { label: 'Supermarket POS + Loose Barcodes', value: '45 – 75 sec / customer', note: 'Parallel UPI payment while bagging' },
    ],
    scripts: {
      english: '“Total is Rs. 420—you can scan the UPI QR right in front while I double-knot the oil bag!”',
      tanglish: '“Total Rs. 420 aachu sir—naan oil bag tie panra nerathula neenga front QR scan pannidalam!”',
      tamil: '“மொத்தம் ரூ.420 ஆகிறது—நான் எண்ணெய் பையைக் கட்டும் நேரத்தில் நீங்கள் முன்புற QR-ஐ ஸ்கேன் செய்யலாம்!”',
    },
    youtubeTopics: [
      { title: 'How to Print Barcodes for Loose Grocery Items in POS', language: 'English', searchQuery: 'pos barcode printing loose grocery items kirana' },
      { title: 'Best Billing System Setup for Maligai & Mini Mart', language: 'Tamil', searchQuery: 'pos billing machine grocery shop tamil' },
    ],
    liveActionSteps: [
      'Create a laminated 250g/500g/1kg rate chart (or barcode stickers) for your top 20 loose items.',
      'Position UPI QR + Soundbox facing the customer and practice calling out totals before final bagging.',
    ],
    matchRules: {
      billingTech: ['Manual slip & calculator', 'No digital tools', 'UPI soundbox only', 'Active POS with barcode'],
      headaches: ['Long evening queues', 'Billing / math errors'],
      goals: ['Cut queue & billing time'],
    },
  },
  {
    id: 'ch-07-maligai-preweigh-labels',
    chapterNumber: '07',
    pillar: 'Operations & Billing',
    title: 'Maligai Pre-Weighing, Dual-Language Jar Labels & Yield Control',
    subtitle: 'Keep traditional personal service while eliminating scooping bottlenecks, mix-ups, and loose shrinkage.',
    readMinutes: 5,
    targetStoreTypes: ['maligai'],
    overviewParagraphs: [
      'In a Maligai Kadai, customers love being served personally—they tell you their kitchen list and trust your hands. The mistake is doing **all mechanical weighing during 6–9 PM rush** and keeping jar labels faded or in only one language.',
      'By moving 70% of repetitive 500g and 1kg weighing to quiet afternoon hours (2–4 PM) and putting bold **Tamil + English jar labels with daily rate tags**, any new helper can pick accurately on Day 1 without constantly shouting to ask the owner.',
    ],
    howToSteps: [
      {
        stepTitle: 'Run the 2–4 PM Pre-Weigh Power Hour',
        detail: 'Weigh 15–20 sealed pouches each of 500g & 1kg Toor Dal, Urad Dal, Moong Dal, Sugar, Tamarind, Idli Rice, and Jaggery. Mark weights boldly on the pouch.',
      },
      {
        stepTitle: 'Label All Front Jars in Bold Tamil + English',
        detail: 'Print large waterproof labels showing English Name, Tamil Name (e.g., உளுத்தம் பருப்பு), and a clip slot for today’s 1kg/500g price.',
      },
      {
        stepTitle: 'Enforce the Tare-Zero Habit',
        detail: 'Train every helper to place the scoop/cup on the digital scale, press TARE (0.000), and only then scoop—preventing silent over-giving or under-weighing.',
      },
      {
        stepTitle: 'Run a Monthly 25kg Sack Yield Check',
        detail: 'Track how many 1kg + 500g pouches come out of one 25kg dal sack. If you only get 23.8kg out, fix spillage and scoop habits immediately.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Use transparent food-grade pouches for pre-weighed dals so customers see grain cleanliness right away.',
        dontDoThis: 'Pre-weigh loose items into opaque bags that hide quality and make shoppers ask you to open and show them.',
      },
      {
        doThis: 'Update jar clip rate tags every Monday morning when wholesale prices shift.',
        dontDoThis: 'Leave 3-month-old faded price stickers on jars that confuse new staff.',
      },
    ],
    referenceTitle: 'Top 8 Maligai Pre-Pack Standards',
    referenceRows: [
      { label: 'Toor / Urad / Moong Dal', value: '500g & 1kg pouches', note: 'Pre-pack 15 pouches each daily at 2:30 PM' },
      { label: 'White Sugar & Jaggery', value: '500g & 1kg pouches', note: 'Double-seal to prevent monsoon moisture/ants' },
      { label: 'Seedless Tamarind', value: '250g & 500g packs', note: 'High demand; sticky to weigh during peak rush' },
      { label: 'Whole Spices (Mustard, Cumin, Pepper)', value: '50g & 100g small pouches', note: 'Hang on counter strip for instant 2-second grab' },
    ],
    scripts: {
      english: '“Our pre-weighed 500g & 1kg packs are sealed fresh every afternoon—want 500g or 1kg today?”',
      tanglish: '“Afternoon fresh-aa seal panna 500g & 1kg packs ready-aa irukku ma’am—500g podava illa 1kg-aa?”',
      tamil: '“மதியம் புதிதாக எடை போட்டு சீல் செய்த 500 கிராம் மற்றும் 1 கிலோ பாக்கெட்டுகள் தயார்—எது வேண்டும்?”',
    },
    youtubeTopics: [
      { title: 'Maligai Kadai Pre-Packing & Jar Organization Tips', language: 'Tamil', searchQuery: 'maligai kadai organization packing tamil' },
      { title: 'How to Control Loose Grain Wastage in Grocery Shop', language: 'English', searchQuery: 'loose grain shrinkage weight control kirana' },
    ],
    liveActionSteps: [
      'Print bold Tamil + English labels with price slots for all front spice and dal jars.',
      'Pre-weigh 15 pouches each of your top 8 fast-moving loose items between 2 PM and 4 PM.',
    ],
    matchRules: {
      headaches: ['Messy shelves / unlabeled jars', 'Loose item pilferage / shrinkage', 'Long evening queues'],
      categories: ['Loose staples / dals / rice'],
    },
  },
  {
    id: 'ch-08-new-staff-psychology',
    chapterNumber: '08',
    pillar: 'Staff & Psychology',
    title: 'Zero-Knowledge Staff Onboarding & Counter Confidence Psychology',
    subtitle: 'Helping brand-new hires with zero business background overcome customer fear, speak warmly, and pack accurately.',
    readMinutes: 7,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'When someone with zero retail background joins a Maligai Kadai or Supermarket, their biggest problem is not laziness—it is **fear**. They fear forgetting prices, picking the wrong dal, getting scolded by an impatient customer during evening rush, or looking foolish in front of the owner.',
      'If you throw a nervous newcomer straight onto the evening counter without a structured 7-day ramp and simple psychological safety scripts, they freeze or quit within two weeks. Give them **word-for-word scripts**, the **"Helpful Neighbor" mindset**, and a predictable **5-step picking routine** so confidence grows from Day 1.',
    ],
    howToSteps: [
      {
        stepTitle: 'Install the "Helpful Neighbor" Mindset (Drop Salesman Fear)',
        detail: 'Tell new staff clearly: "You are not trying to trick anyone into buying. You are simply helping a neighbor finish their kitchen list with fresh items."',
      },
      {
        stepTitle: 'Practice the 3-Second Warm Greeting & Queue Nod',
        detail: 'Look up, smile, and say "Vanakkam / Good morning, tell me your list." When 3 customers wait, nod to the next person: "Just 1 minute sir, I’ll take your list right next!" (An acknowledged wait feels half as long.)',
      },
      {
        stepTitle: 'Use the "Honesty Shield" (Never Guess Prices)',
        detail: 'Teach them never to bluff. Say calmly: "10 seconds, let me check the exact fresh rate so I don’t overcharge you." Customers respect accuracy far more than fake speed.',
      },
      {
        stepTitle: 'Follow the 5-Step Zero-Mistake Picking & Packing Sequence',
        detail: '1) Repeat list & weight aloud -> 2) Grab heavy rice/flour first -> 3) Tare & weigh loose items cleanly -> 4) Tap/read total aloud -> 5) Pack heavy at bottom, oils upright in inner bag, eggs/bread on top.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Pair a brand-new hire to shadow a senior for 2 days (picking & bagging) before handling cash or rush queues alone.',
        dontDoThis: 'Scold a new employee in front of customers when they mix up Moong Dal and Toor Dal—correct gently after rush.',
      },
      {
        doThis: 'Repeat the customer’s exact weight ("500g Toor Dal, right?") aloud before scooping.',
        dontDoThis: 'Scoop silently and risk packing 250g when the customer wanted 500g.',
      },
      {
        doThis: 'Keep a laminated "Local Names & Dal Visual Guide" tucked beside the scale for Week 1.',
        dontDoThis: 'Expect a newcomer to memorize 800 items and rates in 48 hours.',
      },
    ],
    referenceTitle: '7-Day New Employee Confidence Ramp',
    referenceRows: [
      { label: 'Days 1–2 · Orientation & Shadowing', value: 'Zero solo pressure', note: 'Learn 3 shelf zones, Tamil/English names & smart bag packing' },
      { label: 'Days 3–4 · Assisted Weighing', value: 'Repeat aloud + Tare', note: 'Pick items & weigh using jar labels; senior handles billing' },
      { label: 'Days 5–6 · Counter Greeting & Scripts', value: '3-Second Smile + Pairs', note: 'Greet customers, handle out-of-stock politely & suggest 1 kitchen pair' },
      { label: 'Day 7+ · Independent Counter Flow', value: 'Full confidence', note: 'Handles full pick-pack-bill cycle calmly even during rush' },
    ],
    edgeCases: [
      {
        situation: 'An impatient evening customer speaks harshly to a brand-new shy salesperson',
        action: 'The owner steps in warmly for 30 seconds ("Sir, he joined this week—let me pack your rice right away while he grabs your oil"), protecting the hire’s dignity while keeping speed high.',
      },
      {
        situation: 'New staff repeatedly forgets prices of loose spices',
        action: 'Never test memory under rush—attach 1 laminated price grid right next to the weighing pan and update only Monday mornings.',
      },
    ],
    scripts: {
      english: '“Just 10 seconds ma’am—let me double-check the exact fresh rate and pack your 500g cleanly!”',
      tanglish: '“10 seconds ma’am—exact fresh rate check panni ungaluku clean-aa 500g pack panni tharen!”',
      tamil: '“10 வினாடிகள் அம்மா—சரியான இன்றைய விலையைப் பார்த்துச் சுத்தமாக 500 கிராம் பேக் செய்து தருகிறேன்!”',
    },
    youtubeTopics: [
      { title: 'How to Handle Difficult or Impatient Customers Calmly', language: 'Tamil', searchQuery: 'customer handling confidence skills tamil' },
      { title: 'First Day Retail Salesperson Greeting & Body Language', language: 'English', searchQuery: 'retail associate confidence greeting customers' },
    ],
    liveActionSteps: [
      'Print the 5-step picking/packing order and post it inside the counter for new hires.',
      'Roleplay 2 tough counter moments (price question + rush queue) for 10 minutes with your helper today.',
    ],
    matchRules: {
      staffExperiences: ['Zero experience / brand-new hires', 'Can pack/weigh but shy to speak', 'Mix of old & new staff'],
      staffGaps: ['Fear of facing customers', 'Doesn’t know Tamil/English product names or prices', 'Frequent leave / turnover'],
      goals: ['Train confident new staff'],
    },
  },
  {
    id: 'ch-09-kitchen-pairing-sales',
    chapterNumber: '09',
    pillar: 'Staff & Psychology',
    title: 'Product Knowledge & Helpful "Kitchen Pairing" Upsells',
    subtitle: 'How shy staff recognize dals/rices at a glance, handle out-of-stock gracefully, and gently boost average bills.',
    readMinutes: 5,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'New staff avoid suggesting additional items because they think upselling means being pushy. In neighborhood groceries, the exact opposite is true: **reminding a shopper of a missing cooking companion saves them a second trip to the shop** and feels like thoughtful care.',
      'Pair simple product identification rules (Ponni / Matta / Sona Masoori Rice; Toor vs. Moong vs. Urad) with **one natural kitchen pairing question per basket** and ready-to-use **pack-size substitution lines** whenever a brand or weight is temporarily out of stock.',
    ],
    howToSteps: [
      {
        stepTitle: 'Master the 4 Core Staple Distinctions',
        detail: 'Boiled / Parboiled Rice (everyday meals) vs. Raw Rice (pongal/festival dishes). Toor Dal (medium warm yellow, Sambar/Pappu) vs. Moong Dal (tiny bright yellow, Payasam/Kootu) vs. Urad Dal (creamy white, Idli/Dosa batter).',
      },
      {
        stepTitle: 'Never Say "No, Out of Stock" Dead-End',
        detail: 'Always offer an immediate bridge: "25kg pack is out right now—I can pack two 10kg + one 5kg at the exact same rate!" or "200g box is out, shall I give two 100g packs?"',
      },
      {
        stepTitle: 'Ask 1 Natural Kitchen Pairing Question',
        detail: 'Idli Rice -> Urad Dal / Fenugreek · Sambar Powder -> Tamarind / Hing · Tea Dust -> Milk / Sugar / Jaggery · Wheat Flour -> Cooking Oil.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Suggest only items directly related to what is already in the customer’s basket.',
        dontDoThis: 'Ask every customer randomly "Do you want chocolates and shampoo on offer today?"—it feels robotic.',
      },
      {
        doThis: 'Check oil pouch seals before bagging and place oils upright in a separate inner cover.',
        dontDoThis: 'Toss a 1L oil pouch sideways on top of eggs, bread, or loose sugar.',
      },
    ],
    referenceTitle: 'Product Cheat Sheet & Natural Companion Pairings',
    referenceRows: [
      { label: 'Idli Rice / Dosa Rice', value: 'Pair: Urad Dal + Fenugreek', note: '“Do you have enough Ulundhu & Vendhayam for grinding?”' },
      { label: 'Sambar Powder / Chilli', value: 'Pair: Seedless Tamarind + Toor', note: '“Shall I check if you need Tamarind or Hing along with this?”' },
      { label: 'Tea / Coffee Powder', value: 'Pair: Milk + Sugar / Jaggery', note: '“Need fresh milk or cane jaggery for morning coffee?”' },
      { label: 'Out-of-Stock 1kg Pack', value: 'Substitute: 2 × 500g', note: 'Match the 1kg rate where possible to save the sale' },
    ],
    glossaryTerms: [
      { tamilName: 'துவரம் பருப்பு', englishName: 'Toor Dal (Split Pigeon Pea)', tanglishHint: 'Thuvaram Paruppu', visualCue: 'Flat round warm yellow dal', commonPacks: '500g, 1kg, 2kg (Daily Sambar)' },
      { tamilName: 'உளுத்தம் பருப்பு', englishName: 'Urad Dal (Split/Whole White)', tanglishHint: 'Ulundhu (Gundu / Udaitha)', visualCue: 'Creamy white (round whole or flat split)', commonPacks: '500g, 1kg (Idli, Dosa, Vada)' },
      { tamilName: 'பாசிப் பருப்பு', englishName: 'Moong Dal (Yellow Split)', tanglishHint: 'Paasi Paruppu', visualCue: 'Small bright yellow ovals', commonPacks: '250g, 500g (Pongal, Kootu, Payasam)' },
      { tamilName: 'கடலைப் பருப்பு', englishName: 'Chana Dal (Bengal Gram Split)', tanglishHint: 'Kadalai Paruppu', visualCue: 'Thick rich golden halves', commonPacks: '250g, 500g (Vada, Chutney, Sundal)' },
      { tamilName: 'பொட்டுக்கடலை', englishName: 'Roasted Gram (Dalia)', tanglishHint: 'Pottukadalai', visualCue: 'Light matte yellow crunchy halves', commonPacks: '100g, 250g, 500g (Coconut Chutney)' },
      { tamilName: 'வெந்தயம்', englishName: 'Fenugreek Seeds', tanglishHint: 'Vendhayam', visualCue: 'Hard tiny amber diamond seeds', commonPacks: '50g, 100g (Idli batter, Kara Kulambu)' },
      { tamilName: 'கடுகு', englishName: 'Black Mustard Seeds', tanglishHint: 'Kadugu', visualCue: 'Tiny dark round tempering seeds', commonPacks: '50g, 100g (Thalippu / Tempering)' },
      { tamilName: 'சீரகம்', englishName: 'Cumin Seeds', tanglishHint: 'Seeragam', visualCue: 'Slender brown aromatic ridged seeds', commonPacks: '50g, 100g (Rasam, Jeera Rice)' },
      { tamilName: 'சோம்பு', englishName: 'Fennel Seeds', tanglishHint: 'Sombu / Perunjeeragam', visualCue: 'Larger greenish-brown sweet seeds', commonPacks: '50g, 100g (Gravy, Kurma, Mouth Freshener)' },
      { tamilName: 'பெருங்காயம்', englishName: 'Asafoetida (Hing)', tanglishHint: 'Perungayam (Katti / Powder)', visualCue: 'Strong aroma resin block or yellow jar', commonPacks: '50g, 100g (Sambar, Rasam)' },
      { tamilName: 'புளி', englishName: 'Tamarind (Seedless)', tanglishHint: 'Puli (Kottai Illadhathu)', visualCue: 'Dark sticky pressed pulp block', commonPacks: '250g, 500g, 1kg (Sambar, Rasam)' },
      { tamilName: 'வெல்லம் / கருப்பட்டி', englishName: 'Cane Jaggery / Palm Jaggery', tanglishHint: 'Vellam (Urundai/Achuvellam) / Karupatti', visualCue: 'Golden cube/ball or dark palm block', commonPacks: '500g, 1kg (Pongal, Sweets, Coffee)' },
      { tamilName: 'புழுங்கல் / பச்சரிசி', englishName: 'Boiled Rice / Raw Rice', tanglishHint: 'Ponni Puzhungal / Pacharisi', visualCue: 'Plump golden-cream vs slender chalky white', commonPacks: '5kg, 10kg, 25kg (Daily Meals vs Pongal)' },
      { tamilName: 'ரவை / சேமியா', englishName: 'Semolina (Sooji) / Vermicelli', tanglishHint: 'Rava / Semiya', visualCue: 'Granular wheat vs thin dry noodles', commonPacks: '500g, 1kg (Upma, Kesari, Payasam)' },
    ],
    scripts: {
      english: '“Idli rice is packed! Do you have enough Urad Dal at home for grinding, or should I weigh 500g fresh?”',
      tanglish: '“Idli rice pack panniten ma’am—veetla Ulundhu irukka, illa 500g fresh-aa sethu podava?”',
      tamil: '“இட்லி அரிசி பேக் பண்ணியாச்சு—வீட்டில் உளுத்தம் பருப்பு உள்ளதா, அல்லது 500 கிராம் சேர்த்துத் தரட்டுமா?”',
    },
    youtubeTopics: [
      { title: 'Types of Rice & Dals Explained for Store Staff', language: 'Tamil', searchQuery: 'types of rice and dal in tamil maligai' },
      { title: 'How to Upsell Naturally in Retail Without Being Pushy', language: 'English', searchQuery: 'natural suggestive selling retail grocery' },
    ],
    liveActionSteps: [
      'Pick 3 kitchen pairs for your counter and train every helper to ask 1 natural pairing question per 3 customers.',
      'Write a 1-line out-of-stock substitution rule (e.g., 2×500g at 1kg rate) so no sale walks out.',
    ],
    matchRules: {
      staffGaps: ['Zero upselling / cross-selling', 'Doesn’t know Tamil/English product names or prices'],
      staffExperiences: ['Zero experience / brand-new hires', 'Can pack/weigh but shy to speak'],
      goals: ['Increase average bill value'],
    },
  },
  {
    id: 'ch-10-fifo-inventory',
    chapterNumber: '10',
    pillar: 'Operations & Billing',
    title: 'FIFO Shelf Rotation, Expiry Rescue & Shrinkage Control',
    subtitle: 'Stopping the silent Rs. 10,000/month cash leak from expired dairy, snacks, and unrotated back shelves.',
    readMinutes: 5,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Every expired Rs. 100 biscuit or curd packet costs far more than Rs. 100: at a 5% net store profit margin, you must sell **Rs. 2,000 of groceries just to recover one Rs. 100 expired item**. Worse, expired goods spotted by a regular customer destroy trust in your entire shop.',
      'Fixing shrinkage requires zero complex software—just two unbreakable store habits: **FIFO (First-In, First-Out)** whenever fresh stock is shelved, and a **Saturday 15-Minute Near-Expiry Sweep** that moves 30-day packs to a front quick-use combo basket before they ever expire.',
    ],
    howToSteps: [
      {
        stepTitle: 'Enforce FIFO on Every Delivery Unload',
        detail: 'Never push old packs back to put shiny new cartons in front. Pull existing stock forward, load new manufacturing dates behind.',
      },
      {
        stepTitle: 'Run the Saturday Morning 15-Minute Expiry Check',
        detail: 'Check Dairy, Bread, Paneer, Masala boxes, Biscuits, and Baby Food every Saturday 9:00 AM. Separate anything expiring within 30 days.',
      },
      {
        stepTitle: 'Create a "Quick-Use Value Basket" at Counter',
        detail: 'Bundle valid 20–30 day packs into weekend tea-time or breakfast combos at cost+5% so they convert cleanly into cash before expiry.',
      },
      {
        stepTitle: 'Audit Top 20% Fast Movers vs Dead Stock',
        detail: 'Once a month, mark any item with zero sales in 45 days. Stop re-ordering it and discount or return it to free up shelf space.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Check manufacturing & best-before dates on delivery cartons BEFORE signing the distributor invoice.',
        dontDoThis: 'Accept already 4-month-old biscuit or oil cartons dumped by a distributor salesman.',
      },
      {
        doThis: 'Keep dairy chillers set cleanly at 2°C–4°C and never over-stuff airflow vents.',
        dontDoThis: 'Switch off the dairy/curd chiller overnight to save Rs. 40 electricity—sour curd loses lifelong customers.',
      },
    ],
    referenceTitle: 'Category Rotation & Shelf Audit Cadence',
    referenceRows: [
      { label: 'Milk, Curd, Bread, Paneer', value: 'Check Daily at 8 AM', note: 'Strict 1–5 day shelf life; keep chiller 2–4°C continuously' },
      { label: 'Biscuits, Noodles, Snacks', value: 'Check Every Saturday', note: 'Flag items within 30 days for quick-move combo' },
      { label: 'Masalas, Flours, Atta', value: 'Check Every 2 Weeks', note: 'Watch for monsoon humidity & weevils in atta/suji' },
      { label: 'Slow-Moving SKUs (>45 days)', value: 'Clear Monthly', note: 'Convert dead stock back into cash for fast movers' },
    ],
    scripts: {
      english: '“Fresh stock goes behind existing packs—let’s pull older dates to the front before opening rush.”',
      tanglish: '“Pudhu stock eppovum back-la vainga—pazhaya date front-la irundha dhaan expiry loss varaadhu.”',
      tamil: '“புதிய சரக்கை எப்போதும் பின்னால் வையுங்கள்—பழைய தேதி முன்னால் இருந்தால் காலாவதி நஷ்டம் வராது.”',
    },
    youtubeTopics: [
      { title: 'FIFO Inventory Management & Expiry Reduction in Supermarkets', language: 'English', searchQuery: 'fifo inventory supermarket reduce expiry' },
      { title: 'How to Clear Dead Stock in Grocery Shop', language: 'Tamil', searchQuery: 'dead stock grocery business tamil' },
    ],
    liveActionSteps: [
      'Do a 15-minute expiry sweep across dairy, snacks, and masalas right now and pull older dates forward.',
      'Set a fixed Saturday 9 AM reminder for weekly FIFO & near-expiry bundle checks.',
    ],
    matchRules: {
      headaches: ['Dead or expired stock', 'Loose item pilferage / shrinkage'],
      categories: ['Dairy & eggs', 'Bakery / snacks', 'Packaged FMCG'],
      goals: ['Clear dead stock'],
    },
  },
  {
    id: 'ch-11-cash-upi-udhar',
    chapterNumber: '11',
    pillar: 'Tax & Compliance',
    title: 'Nightly 3-Line Cash Tally, UPI Hygiene & Udhar Control',
    subtitle: 'Ending month-end cash confusion and recovering neighborhood credit politely via WhatsApp.',
    readMinutes: 5,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'One of the biggest daily frustrations owners report is: *"My shop is busy all day, yet at the end of the month I don’t see where the cash went!"* Usually, cash leaks from three invisible places: **unrecorded personal/home withdrawals from the drawer**, **unreconciled UPI payments**, and **forgotten handwritten udhar (credit) slips**.',
      'A strict 5-minute **9:30 PM 3-Line Closing Tally** solves 90% of cash confusion within one week—without needing accounting degrees.',
    ],
    howToSteps: [
      {
        stepTitle: 'Write the 9:30 PM 3-Line Closing Tally',
        detail: 'Line 1: Physical Drawer Cash (minus Opening Float + Cash Expenses). Line 2: UPI Soundbox App Total for today. Line 3: Total Written Udhar Slips issued today.',
      },
      {
        stepTitle: 'Pay Yourself a Fixed Weekly Store Salary',
        detail: 'Never pull Rs. 300–500 silently from the till for household snacks or petrol. Write a "Home Draw" slip or transfer yourself once a week.',
      },
      {
        stepTitle: 'Move Udhar to a Salary-Week 5th Settlement Rule',
        detail: 'Cap credit limits cleanly (e.g., max Rs. 2,000 or 1 month) and send a polite itemized WhatsApp photo + UPI QR on the 2nd and 5th of every month.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Confirm every UPI transfer via Soundbox voice alert or your merchant app screen—never rely only on a customer showing a screenshot.',
        dontDoThis: 'Accept edited fake payment screenshots during crowded evening rush.',
      },
      {
        doThis: 'Keep one bound notebook or simple digital ledger solely for credit customers with phone numbers.',
        dontDoThis: 'Write udhar amounts on loose paper scraps that blow away behind the counter.',
      },
    ],
    referenceTitle: '9:30 PM Daily Closing Ledger Template',
    referenceRows: [
      { label: '1. Opening Cash Float', value: 'Fixed Rs. 2,000', note: 'Keep loose Rs. 10/20/50 change ready for next morning' },
      { label: '2. Net Cash Sales', value: 'Closing Cash - Float + Paid Outs', note: 'Record every tea, auto, or milk-crate cash payout' },
      { label: '3. UPI Soundbox Settlement', value: 'Match App Total', note: 'Verify zero fake-screenshot or failed pending txns' },
      { label: '4. Credit (Udhar) Issued', value: 'Sum Written Slips', note: 'Send friendly WhatsApp reminder on 2nd–5th salary week' },
    ],
    scripts: {
      english: '“Sharing your monthly provision total for settlement by the 5th—tap our UPI QR below anytime!”',
      tanglish: '“Indha maasam account total anuppirukken sir—5th-kulla keela irukura UPI QR-la settle pannikonga, thank you!”',
      tamil: '“இந்த மாதக் கணக்கு விவரம் அனுப்பியுள்ளேன்—5-ஆம் தேதிக்குள் கீழே உள்ள UPI QR மூலம் செலுத்தவும்!”',
    },
    youtubeTopics: [
      { title: 'Daily Cash Register & UPI Reconciliation for Small Shops', language: 'English', searchQuery: 'kirana shop daily cash tally upi management' },
      { title: 'How to Manage & Collect Customer Credit Politely', language: 'Tamil', searchQuery: 'how to avoid udhar credit loss business tamil' },
    ],
    liveActionSteps: [
      'Start a 5-minute 9:30 PM 3-line tally notebook tonight (Cash + UPI + Credit + Paid Outs).',
      'Send polite itemized WhatsApp UPI reminders to any pending credit accounts over 15 days.',
    ],
    matchRules: {
      headaches: ['Heavy udhar / credit pending'],
      moneyWorries: ['Cash / UPI drawer mismatch at night', 'Uncollected customer credit'],
    },
  },
  {
    id: 'ch-12-google-maps-photos',
    chapterNumber: '12',
    pillar: 'Digital & Growth',
    title: 'Google Business Profile, 8-Angle Store Photo Guide & Review QR',
    subtitle: 'Showing up #1 when nearby families search "Grocery near me", "Maligai / Kirana near me", or "Supermarket near me" on Google Maps.',
    readMinutes: 6,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Going online does **not** mean building a Rs. 1 Lakh mobile app. When someone moves into a new apartment or runs out of rice at 7 PM, the very first thing they open is **Google Maps**. A store with a claimed profile, bright daylight photos, accurate phone number, and 50+ recent reviews gets steady free walk-ins every single week.',
      'Most local shops either never claim their Google Business Profile or upload blurry nighttime photos with messy cartons. Follow the exact **8-Angle Morning Photo SOP** and place a checkout Review QR standee so your digital storefront looks clean and trustworthy.',
    ],
    howToSteps: [
      {
        stepTitle: 'Claim & Optimize Your Google Business Profile',
        detail: 'Verify exact shop pin on Maps, set Primary Category ("Grocery Store" or "Supermarket"), add accurate opening/closing hours (e.g., 7 AM – 10 PM), and add landmark keywords in the description.',
      },
      {
        stepTitle: 'Shoot 8 Exact Angles Between 8:00 AM and 10:00 AM',
        detail: 'Clean floors & wipe shelves first. Shoot: (1) Full exterior & name board with road landmark, (2) Clean entrance view, (3) Rice & grain section, (4) Dal & spice jars, (5) Fresh produce/dairy, (6) Tidy billing counter, (7) Packed WhatsApp delivery basket, (8) Smiling owner/team.',
      },
      {
        stepTitle: 'Place a Checkout Review QR Standee',
        detail: 'Generate your direct Google Review link QR, print on a crisp A5 counter card, and ask 3 happy regular shoppers each day to leave a 10-second rating.',
      },
      {
        stepTitle: 'Post 1 Weekly Photo Update on Google Maps',
        detail: 'Every Friday morning, upload 1 fresh photo of weekend produce or a festival combo pack—Google rewards active profiles with higher local visibility.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Shoot photos horizontally (landscape) in bright morning daylight with zero people blocking the shelves.',
        dontDoThis: 'Upload dark nighttime photos showing half-closed shutters or cardboard piles on the floor.',
      },
      {
        doThis: 'Reply politely to every Google review (even 3-star feedback) within 48 hours.',
        dontDoThis: 'Buy fake bulk reviews from spam agencies—Google suspends profiles for sudden fake review spikes.',
      },
    ],
    referenceTitle: 'The 8-Angle Storefront Photography Checklist',
    referenceRows: [
      { label: 'Best Shooting Window', value: '8:00 AM – 10:00 AM', note: 'Crisp natural daylight + freshly stocked morning shelves' },
      { label: 'Photos 1–2 (Outside & Entry)', value: 'Name board + Landmark', note: 'Helps two-wheeler shoppers spot your exact building' },
      { label: 'Photos 3–5 (Core Stock)', value: 'Grains, Dals, Fresh Veg/Dairy', note: 'Proves cleanliness, hygiene & full variety' },
      { label: 'Photos 6–8 (Trust & Service)', value: 'Counter, Team, Delivery Bag', note: 'Human warmth builds instant neighborhood confidence' },
    ],
    scripts: {
      english: '“Thank you for shopping! If you liked our fresh quality, a quick 10-second scan on this Google Review QR helps our local store grow.”',
      tanglish: '“Thank you ma’am! Enga quality pidichirundha indha Google Review QR-la oru 10-second rating podunga, romba help-aa irukkum!”',
      tamil: '“நன்றி! எங்கள் பொருட்கள் பிடித்திருந்தால் இந்த Google Review QR-ல் 10 வினாடி மதிப்பீடு கொடுங்கள்!”',
    },
    youtubeTopics: [
      { title: 'How to Rank Local Shop #1 on Google Maps in Tamil', language: 'Tamil', searchQuery: 'google business profile rank local shop tamil' },
      { title: 'Grocery Store Product & Interior Photography on Phone', language: 'English', searchQuery: 'smartphone retail store photography tips' },
    ],
    liveActionSteps: [
      'Shoot all 8 morning photos between 8–10 AM and upload them to your Google Business Profile.',
      'Print your Google Review QR standee and place it right beside the UPI scanner.',
    ],
    matchRules: {
      missingDigitalAssets: ['Google Business Profile claimed', 'Good store photos on Maps', '50+ Google reviews'],
      goals: ['Increase daily footfall'],
      maturities: ['Marketing & Local Visibility Push', 'Legacy Store (10+ yrs, next-gen)'],
    },
  },
  {
    id: 'ch-13-whatsapp-commerce',
    chapterNumber: '13',
    pillar: 'Digital & Growth',
    title: 'WhatsApp Business Catalog, Quick Replies & Broadcast Engine',
    subtitle: 'Zero-commission online ordering built around how neighborhood families already shop every week.',
    readMinutes: 6,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'You do not need to pay 20%–25% commission to aggregator apps to get online orders. Every neighborhood family already uses WhatsApp every hour. The reason most stores quit WhatsApp ordering is **chaos**: customers send blurry photos or 2-minute voice notes, and the owner wastes 15 minutes typing replies.',
      'With **WhatsApp Business (free)**, a 25-item visual Catalog, 3 pre-saved **Quick Replies**, and disciplined **Broadcast timing** (never spamming daily!), you can process an order in 90 seconds and build a predictable weekly online revenue stream.',
    ],
    howToSteps: [
      {
        stepTitle: 'Set Up WhatsApp Business & 25-Item Catalog',
        detail: 'Add store name, Maps pin, business hours, and load your top 25–30 staples (Rice bags, Dals, Oils, Milk, Combos) with clear unit weights and current prices.',
      },
      {
        stepTitle: 'Create 3 Time-Saving Quick Replies',
        detail: 'Save `/hi` (Clean order template), `/ready` ("Your bag is packed! Total Rs. __, ready for pickup/dispatch"), and `/upi` (Store UPI ID & delivery slot window).',
      },
      {
        stepTitle: 'Build Permission-Based Broadcast Lists (Not Noisy Groups!)',
        detail: 'Always ask customers at billing before saving their number. Use WhatsApp Broadcasts (one-to-one private delivery, not noisy public groups where people mute or leave).',
      },
      {
        stepTitle: 'Follow the Neighborhood Broadcast Clock',
        detail: 'Send only 1–2 useful messages per week: Monthly Salary-Week Basket (30th/2nd) + Thursday 5:30 PM Weekend Essentials. Never spam daily!',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Use WhatsApp Broadcast Lists so customer phone numbers stay private and replies come straight to you.',
        dontDoThis: 'Add 200 neighbors into a public WhatsApp Group where strangers see each other’s numbers and mute the chat.',
      },
      {
        doThis: 'Confirm every WhatsApp order within 10 minutes with exact pack time ("Ready by 6:15 PM").',
        dontDoThis: 'Leave WhatsApp messages unread for 3 hours—the customer will walk out to another shop.',
      },
    ],
    referenceTitle: 'WhatsApp Broadcast & Delivery Timing Matrix',
    referenceRows: [
      { label: 'Salary-Week Provision Push', value: '30th (6 PM) & 2nd (9:30 AM)', note: 'Captures 1st–7th monthly family bulk provision lists' },
      { label: 'Weekend Basket Broadcast', value: 'Thursday 5:30 PM', note: 'Hits families right before Friday–Sunday kitchen shopping' },
      { label: 'Working Couple Express Slot', value: 'Send by 11 AM -> 6 PM Bag', note: 'No-wait evening counter pickup without delivery rider cost' },
      { label: 'Safe Messaging Frequency', value: 'Max 1–2 broadcasts / week', note: 'Protects customer goodwill and avoids WhatsApp blocks' },
    ],
    scripts: {
      english: '“Bag packed & checked! Total is Rs. 640. Ready at our express pickup desk—reply if you need home delivery!”',
      tanglish: '“Bag pack panni check panniyachu ma’am! Total Rs. 640. Express counter-la ready-aa irukku—home delivery venuma sollunga!”',
      tamil: '“உங்கள் பை தயார்! மொத்தம் ரூ.640. கவுண்டரில் காத்திருக்காமல் பெற்றுக்கொள்ளலாம்—வீட்டிற்கு அனுப்ப வேண்டுமா?”',
    },
    youtubeTopics: [
      { title: 'WhatsApp Business Catalog & Quick Replies Tutorial', language: 'Tamil', searchQuery: 'whatsapp business catalog quick reply tamil' },
      { title: 'How Local Stores Take Grocery Orders on WhatsApp', language: 'English', searchQuery: 'whatsapp business grocery store order system' },
    ],
    liveActionSteps: [
      'Set up WhatsApp Business with your store pin, 3 Quick Replies (`/hi`, `/ready`, `/upi`), and top 25 staple Catalog items.',
      'Place a counter card inviting regulars to save your number for "11 AM List -> 6 PM Express Pickup".',
    ],
    matchRules: {
      missingDigitalAssets: ['WhatsApp Business active', 'WhatsApp Catalog built'],
      goals: ['Launch WhatsApp / online orders', 'Build repeat loyal customers'],
      maturities: ['Online, WhatsApp & Hyperlocal Scale', 'Growing / Crowded (4–10 yrs)'],
    },
  },
  {
    id: 'ch-14-tn-seasonal-festivals',
    chapterNumber: '14',
    pillar: 'Digital & Growth',
    title: 'Festival, Salary-Week & Locality Merchandising Calendar',
    subtitle: 'Planning regional harvest festivals, Vishu/Ugadi/Pongal/Onam, Deepavali, monsoon rushes, and monthly salary-week baskets like organized retail chains.',
    readMinutes: 5,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Big retail chains do not wait until the morning of a festival to decide what to sell—they stock and pre-pack seasonal kits **10–14 days in advance** and take pre-bookings from neighborhood families.',
      'Across your calendar, you have predictable high-volume surges: **1st–7th Salary Week**, harvest festivals (**Pongal / Sankranti / Onam**), **School Reopening & Monsoon Prep (June–Aug)**, regional seasonal peaks (**Vishu / Ugadi / Purattasi**), and **Dasara / Deepavali (Oct–Nov)**. Pre-packing ready kits turns festival chaos into smooth, high-margin cash days.',
    ],
    howToSteps: [
      {
        stepTitle: 'Prepare Seasonal Stock 14 Days Ahead',
        detail: 'Two weeks before major state festivals, confirm cane jaggery, ghee/coconut oil, cardamom, cashews, besan, and regional flours so you never run out on peak day.',
      },
      {
        stepTitle: 'Pre-Pack Ready-to-Grab Festival Kits',
        detail: 'Assemble 1 neat cloth/paper kit (e.g., Harvest Kit or Sadhya/Pindi Vantalu Kit) with an all-in price tag right at the front display.',
      },
      {
        stepTitle: 'Open 5-Day WhatsApp Pre-Booking',
        detail: 'Send 1 clear photo of the kit on WhatsApp 5 days early so loyal families reserve theirs for instant pickup without standing in festival queues.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Keep ready festival kits at the front entrance with clear item lists printed on a small slip inside.',
        dontDoThis: 'Force shoppers to stand 25 minutes while staff weigh 6 separate festival ingredients during peak evening rush.',
      },
      {
        doThis: 'Tailor combos to your locality: hosteler snack/tiffin kits near colleges, full family provision packs in residential colonies.',
        dontDoThis: 'Order heavy sweet-making bulk packs if your catchment is mostly single working professionals.',
      },
    ],
    referenceTitle: 'Annual Regional Retail Surge Calendar',
    referenceRows: [
      { label: 'Every 1st–7th (Salary Week)', value: 'Monthly Provision Kits', note: '10kg Rice + Dals + Oil combos + doorstep delivery' },
      { label: 'Jan / Apr / Aug–Sep', value: 'Pongal · Sankranti · Vishu · Onam', note: 'Raw/Matta/Sona Masoori rice, jaggery, ghee/coconut oil & festive kits' },
      { label: 'June–August (School & Monsoon)', value: 'Tiffin & Dry-Pantry Bundles', note: 'Breakfast staples, lunchbox snacks, moisture-safe refills' },
      { label: 'Oct–Nov (Dasara & Deepavali)', value: 'Sweets & Home Care Prep', note: 'Besan, groundnut/sesame oil, dry fruits & home cleaning combos' },
    ],
    scripts: {
      english: '“Pre-book our ready festival & monthly family kit on WhatsApp—packed fresh and waiting at express pickup!”',
      tanglish: '“Enga festival & monthly family kit WhatsApp-la pre-book pannunga—queue illama fresh-aa ready panni vachiruppom!”',
      tamil: '“எங்கள் பண்டிகை மற்றும் மாதாந்திர குடும்பத் தொகுப்பை வாட்ஸ்அப்பில் முன்பதிவு செய்யுங்கள்—வரிசை இல்லாமல் பெற்றுக்கொள்ளலாம்!”',
    },
    youtubeTopics: [
      { title: 'Festival Combo & Seasonal Retail Marketing Ideas', language: 'English', searchQuery: 'festival bundle offer ideas grocery store' },
      { title: 'How to Double Sales During Regional Festivals', language: 'Tamil', searchQuery: 'festival sales ideas grocery business india' },
    ],
    liveActionSteps: [
      'Pick the next upcoming calendar surge (Salary Week or nearest regional festival) and assemble 1 ready-to-grab kit.',
      'Send 1 WhatsApp Broadcast pre-booking message using the ready hook in your Live Execution tab.',
    ],
    matchRules: {
      goals: ['Increase daily footfall', 'Increase average bill value', 'Build repeat loyal customers'],
      categories: ['Loose staples / dals / rice', 'Bakery / snacks', 'Household / cleaning'],
    },
  },
  {
    id: 'ch-15-fresh-veg-dairy',
    chapterNumber: '15',
    pillar: 'Operations & Billing',
    title: 'Fresh Vegetables, Fruits & Cold-Chain Dairy Operations',
    subtitle: 'Turning low-margin daily essentials into a 4x/week store traffic engine without losing profit to morning rot or evening shrinkage.',
    readMinutes: 7,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'A family buys 25kg Ponni rice once a month, but buys **milk, curd, onions, tomatoes, coriander, and bananas 3–5 times a week**. Stores that carry crisp fresh produce and reliable cold-chain dairy see shoppers walking in every 48 hours—which automatically drives high-margin FMCG, snack, and spice add-ons.',
      'However, fresh produce runs on brutal perishability math: tomatoes lose 5% water weight by evening, leafy greens wilt within 8 hours, and sour milk destroys store reputation. Running produce profitably requires strict **5:30 AM buying ratios**, **plastic slatted crate airflow**, **7:00 PM clearance markdowns**, and **zero overnight chiller power-offs**.',
    ],
    workedExample: {
      title: 'Evening Markdown Math (Tomatoes & Leafy Greens)',
      scenario: 'You buy 20kg Tomatoes at Rs. 24/kg wholesale (Cost = Rs. 480) and sell 14kg at Rs. 36/kg by 6:30 PM (Cash Collected = Rs. 504). 6kg remain at 7:00 PM.',
      calculationSteps: [
        'If you hold rigid at Rs. 36/kg: 4kg spoil overnight -> Tomorrow morning only 2kg remain worth Rs. 15/kg (Total Cash = Rs. 534 - Rs. 480 = Rs. 54 profit, plus rotting crate smell).',
        'If you drop a clean "Evening Fresh Clearance: Rs. 22/kg" board at 7:15 PM -> All 6kg clear cleanly before 9 PM closing for Rs. 132.',
        'Total Cash Collected = Rs. 504 + Rs. 132 = Rs. 636 -> Net Cash Profit = Rs. 156 (nearly 3x higher profit AND empty clean crates for fresh 6 AM stock!).',
      ],
      takeaway: 'Perishables must turn into cash the same night—never let pride hold stale greens until tomorrow morning.',
    },
    howToSteps: [
      {
        stepTitle: 'Split Produce Into Anchor Staples vs. Fast Perishables',
        detail: '70% of your veg budget goes to durable daily anchors (Onion, Potato, Garlic, Ginger, Carrot, Beans). Only 30% goes to 1-day greens (Coriander, Curry Leaves, Keerai, Tomato, Banana) sized to 1 day’s demand.',
      },
      {
        stepTitle: 'Display in Ventilated Slatted Crates (Zero Wet Newspaper Piles)',
        detail: 'Avoid deep closed tubs that trap heat and rot bottom layers. Use shallow ventilated crates lined with dry kraft paper, misting only leafy tops lightly in summer.',
      },
      {
        stepTitle: 'Run the 7:15 PM Perishable Clearance Rule',
        detail: 'Every evening at 7:15 PM, inspect greens, tomatoes, bananas, and 1-day bakery buns. Price down 25%–35% cleanly at a front basket so crates empty before 9:30 PM.',
      },
      {
        stepTitle: 'Protect Dairy Cold-Chain Continuously (2°C–4°C)',
        detail: 'Unload morning milk crates straight into the chiller within 10 minutes of delivery. Never turn off dairy chillers overnight—save electricity using strip curtains or solid night covers instead.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Keep bananas, tomatoes, and onions in separate dry zones (onions/garlic release moisture and ethylene that spoil potatoes and tomatoes faster).',
        dontDoThis: 'Dump potatoes, onions, and ripe tomatoes in touching wooden bins.',
      },
      {
        doThis: 'Use fresh curry leaves / coriander as a Rs. 5–10 convenience bunch right near the weighing counter.',
        dontDoThis: 'Switch off the curd/paneer fridge at 10 PM—sour curd causes angry returns the next morning.',
      },
    ],
    referenceTitle: 'Produce & Dairy Shrinkage Control Benchmarks',
    referenceRows: [
      { label: 'Root Anchors (Onion, Potato, Carrot)', value: '18% – 25% Margin', note: 'Allow 4%–6% natural moisture/skin loss in cost calculation' },
      { label: 'Fast Greens & Tomatoes', value: '25% – 40% Markup', note: 'High spoilage risk; clear remaining stock nightly after 7:15 PM' },
      { label: 'Milk & Curd Pouches', value: '3% – 6% Margin', note: 'Zero-profit traffic magnet; keep ice-cold 2°C–4°C 24/7' },
      { label: 'Acceptable Total Veg Shrinkage', value: 'Under 7% of Cost', note: 'Above 10% means you are over-buying slow varieties' },
    ],
    edgeCases: [
      {
        situation: 'Heavy monsoon rain cuts evening walk-ins by 40% while fresh greens sit unsold',
        action: 'Send a single 5:30 PM WhatsApp Status/Broadcast ("Fresh Keerai & Tomato Rain-Evening Basket Ready for Free Drop on Rs. 399 orders") so stock moves indoors.',
      },
      {
        situation: 'Milk delivery arrives with 3 leaking pouches in the crate',
        action: 'Inspect and isolate leaking pouches immediately while the morning route boy is still at the door—log replacement credit on the spot before wiping the crate dry.',
      },
    ],
    scripts: {
      english: '“Fresh morning greens and chilled curd are stocked—our evening fresh-produce clearance basket is also out right now!”',
      tanglish: '“Morning fresh keerai & chilled curd vandhirukku ma’am—evening fresh clearance basket-um counter pakkathula irukku!”',
      tamil: '“காலை புதிய கீரை மற்றும் குளிர்ந்த தயிர் வந்துள்ளது—மாலை சிறப்பு விலை காய்கறி கூடையையும் பாருங்கள்!”',
    },
    youtubeTopics: [
      { title: 'How to Run Vegetable & Fruit Section Profitably in Supermarket', language: 'Tamil', searchQuery: 'vegetable shop profit margin wastage control tamil' },
      { title: 'Fresh Produce Shrinkage Control & Display Tips', language: 'English', searchQuery: 'grocery produce department shrinkage management' },
    ],
    liveActionSteps: [
      'Separate onions, potatoes, and tomatoes into airy ventilated crates away from each other.',
      'Implement a 7:15 PM clearance basket for same-day greens and verify your dairy chiller stays 2°C–4°C continuously.',
    ],
    matchRules: {
      categories: ['Fresh vegetables / fruits', 'Dairy & eggs'],
      headaches: ['Dead or expired stock'],
      goals: ['Increase daily footfall'],
    },
  },
  {
    id: 'ch-16-pnl-working-capital',
    chapterNumber: '16',
    pillar: 'Sourcing & Pricing',
    title: 'Store P&L Statement, Markup vs. Margin Math & Working Capital',
    subtitle: 'Understanding exact monthly fixed burn, real take-home net profit, stock turnover days, and par-level reordering.',
    readMinutes: 8,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Many shopkeepers confuse **daily cash in the drawer** with **net profit**—or confuse **Markup** with **Margin**. If you buy an item for Rs. 100 and add 20% (selling at Rs. 120), your markup is 20%, but your retail margin on selling price is **16.67%** (Rs. 20 ÷ Rs. 120). Pricing GST-inclusive packaged goods using sloppy markup math silently eats 2%–3% of total sales.',
      'Every store owner should maintain a 1-page monthly **Store P&L (Profit & Loss)** scorecard tracking 5 lines: Monthly Sales, Gross Profit (~15%–18%), Fixed Operating Burn (Rent + Staff Salaries + EB/Chiller Power + Packaging/Transport), Shrinkage/Spoilage (~1%), and Real Take-Home Net Profit (~4%–7%).',
    ],
    workedExample: {
      title: 'Full Monthly P&L Math: Rs. 25,000/day Provision Store vs. Rs. 80,000/day Supermarket',
      scenario: 'Comparing actual rupee cash flow after all store expenses (not just gross sales).',
      calculationSteps: [
        'Provision Store (Rs. 25,000/day × 30 = Rs. 7,50,000/mo sales @ 15.5% Gross Margin): Gross Profit = Rs. 1,16,250.',
        'Provision Store Fixed Burn: Rent Rs. 22,000 + 2 Staff Salaries Rs. 26,000 + EB & Bags Rs. 9,000 + Shrinkage Rs. 7,500 = Rs. 64,500 -> Owner Net Take-Home = Rs. 51,750/month (6.9% Net).',
        'Supermarket (Rs. 80,000/day × 30 = Rs. 24,00,000/mo sales @ 17.5% Gross Margin): Gross Profit = Rs. 4,20,000.',
        'Supermarket Fixed Burn: Rent Rs. 85,000 + 6 Staff Rs. 96,000 + AC/Chiller EB & POS Rs. 38,000 + Shrinkage Rs. 24,000 = Rs. 2,43,000 -> Owner Net Take-Home = Rs. 1,77,000/month (7.3% Net).',
      ],
      takeaway: 'Never spend from Gross Sales—your true monthly salary comes strictly from that 5%–8% Net Margin left after Rent, Staff, EB, and Shrinkage.',
    },
    howToSteps: [
      {
        stepTitle: 'Calculate Selling Price Correctly from Target Margin',
        detail: 'Use Margin Formula: Selling Price = Cost ÷ (1 - Target Margin %). To earn 18% real margin on a Rs. 100 landed item: Rs. 100 ÷ 0.82 = Rs. 121.95 (not Rs. 118!).',
      },
      {
        stepTitle: 'Set Par Levels (Minimum Stock Trigger) on Top 50 SKUs',
        detail: 'Par Level = (Average Daily Units Sold × Supplier Delivery Days) + 3-Day Safety Buffer. Re-order automatically the evening a bin drops below its Par line.',
      },
      {
        stepTitle: 'Measure Inventory Turnover Ratio Monthly',
        detail: 'Monthly Cost of Goods Sold ÷ Average Stock Value. Healthy neighborhood groceries turn inventory 1.5x–2.2x per month (every 14–20 days). If stock sits 45+ days, cash gets locked on shelves.',
      },
      {
        stepTitle: 'Separate Store Working Capital from Personal Bank Account',
        detail: 'Pay yourself a fixed monthly draw on the 1st. Re-invest surplus cash above 30 days of restock reserve into higher-margin spice/dry-fruit packs or debt reduction.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Include transport coolie, loading charges, and bag cost inside your true Landed Cost before pricing.',
        dontDoThis: 'Price items purely on the wholesaler’s base invoice rate while paying Rs. 1,200 auto transport out of pocket.',
      },
      {
        doThis: 'Audit electricity bills quarterly—clean condenser coils on chillers cut power bills by 10%–15%.',
        dontDoThis: 'Expand store area or hire extra staff until your Rent stays <4% and Total Payroll stays <4.5% of sales.',
      },
    ],
    referenceTitle: 'Healthy Grocery Retail Financial Ratios',
    referenceRows: [
      { label: 'Blended Gross Margin', value: '14% – 19%', note: 'Maligai ~15% · Supermarket with FMCG/veg ~18%' },
      { label: 'Store Rent Ceiling', value: '2.5% – 4.0% of Sales', note: 'Never cross 5% in neighborhood grocery' },
      { label: 'Staff Payroll Budget', value: '3.5% – 5.0% of Sales', note: 'Measure Sales per Staff Member (> Rs. 3L/mo each)' },
      { label: 'Electricity, Bags & Maintenance', value: '1.2% – 1.8% of Sales', note: 'Higher in AC supermarkets with open chillers' },
      { label: 'Target Net Profit (Before Owner Time)', value: '5.5% – 8.0% of Sales', note: 'Protected by FIFO, fair KVIs, and zero cash leaks' },
    ],
    edgeCases: [
      {
        situation: 'Cash feels tight even though daily sales grew 20% this month',
        action: 'Check two silent traps: (1) Growth came from 0%–6% margin items (Milk/Sugar/25kg Rice) while slow-moving FMCG cash is trapped on back shelves, OR (2) Uncollected udhar/credit jumped.',
      },
      {
        situation: 'Need working capital to stock up ahead of Deepavali or Pongal',
        action: 'Use your Udyam MSME certificate for a clean bank Overdraft (OD) paying interest only on used days—never borrow high-interest daily meter finance ("Kandhu vatti").',
      },
    ],
    scripts: {
      english: '“Every rupee above our Rs. 64,500 monthly store burn builds store reserve—let’s keep fast stock turning every 15 days.”',
      tanglish: '“Monthly fixed expense Rs. 64,500 cover aanadhukku appuram dhaan real profit—stock 15 days-kulla cash-aa maaranum.”',
      tamil: '“மாதாந்திர நிலையான செலவு ரூ.64,500 கழிந்த பிறகே உண்மையான லாபம்—சரக்கு 15 நாட்களுக்குள் பணமாக மாற வேண்டும்.”',
    },
    youtubeTopics: [
      { title: 'Supermarket Profit & Loss Calculation & Working Capital Guide', language: 'Tamil', searchQuery: 'supermarket net profit calculation monthly expense tamil' },
      { title: 'Markup vs Margin Formula & Inventory Turnover for Retail', language: 'English', searchQuery: 'retail gross margin markup inventory turnover calculation' },
    ],
    liveActionSteps: [
      'Write a 5-line P&L sheet for last month (Sales, Est. Gross Profit, Rent, Payroll, EB/Bags, Net Cash Left).',
      'Check if Rent + Payroll combined stays under 9% of monthly sales.',
    ],
    matchRules: {
      moneyWorries: ['Thin margins', 'Wholesale price swings', 'Blanket discounts hurting profit'],
      maturities: ['Stabilizing (2–3 yrs)', 'Multi-Branch / Process Standardization', 'Product & Category Expansion'],
      goals: ['Fix GST / margin hygiene', 'Increase average bill value'],
    },
  },
  {
    id: 'ch-17-theft-shrinkage-controls',
    chapterNumber: '17',
    pillar: 'Operations & Billing',
    title: 'Anti-Pilferage, CCTV Placement, Billing Lockouts & Internal Controls',
    subtitle: 'Quietly plugging the invisible 2%–3% profit leak from shoplifting, cash-drawer errors, fake voids, and receiving short-weights.',
    readMinutes: 6,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'In a store earning 6% net profit, losing just **2% of sales to internal or external pilferage wipes out one-third of your entire yearly income**. Shrinkage rarely happens as dramatic midnight burglaries—it happens quietly through **4 everyday leaks**: vendor unloading short-weights, unchecked aisle shoplifting of small high-value items (cosmetics, dry fruits, chocolates), cashier "No-Sale" drawer openings or fake bill voids, and unauthorized staff/friend discounts.',
      'Good controls do not mean accusing loyal staff—they mean building **transparent, respectful store systems** where honest employees feel protected from false suspicion and tempted behavior is cleanly prevented by design.',
    ],
    howToSteps: [
      {
        stepTitle: 'Place 4 Strategic CCTV Angles (Zero Blind Spots)',
        detail: 'Camera 1: Directly above billing drawer & hands (high-res to read notes & screen). Camera 2: Entrance face-level shot. Camera 3: High-value cosmetic/dry-fruit aisle. Camera 4: Back unloading/receiving gate.',
      },
      {
        stepTitle: 'Lock POS Bill Voids, Manual Price Edits & Drawer Opens',
        detail: 'Configure your billing software so staff can scan and bill freely, but **deleting scanned items, editing item prices, or applying manual discounts requires an Owner PIN/OTP**.',
      },
      {
        stepTitle: 'Verify Receiving Counts at Back Door Before Signing',
        detail: 'Count every 25kg rice bag, oil tin, and biscuit carton physically against the distributor’s invoice BEFORE stamping/signing. Spot-weigh 1 in 5 loose sacks on your scale.',
      },
      {
        stepTitle: 'Run Weekly 10-Item High-Value Blind Cycle Counts',
        detail: 'Every Wednesday afternoon, pick 10 high-theft/high-value SKUs (cashews, almonds, ghee tins, deodorants, razor blades, saffron) and compare physical shelf count vs POS book stock.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Put high-value tiny SKUs (razors, saffron, dry fruits, luxury soaps, batteries) near the counter or right in clear camera sightlines.',
        dontDoThis: 'Hide tiny Rs. 250–600 cosmetics inside dark unmonitored back-corner aisles.',
      },
      {
        doThis: 'Keep staff personal bags/tiffin boxes in a designated front locker and check out calmly together at closing.',
        dontDoThis: 'Leave empty supplier cartons near the back exit where sealed packs can accidentally or intentionally slip out.',
      },
      {
        doThis: 'Give staff an official transparent employee purchase rule (billed at cost or fixed 5% perk, signed by owner).',
        dontDoThis: 'Turn a blind eye to staff taking "just one biscuit or soap" unbilled—small unlogged habits grow quickly.',
      },
    ],
    referenceTitle: 'Top 5 Store Leakage Points & Quick Prevention Checks',
    referenceRows: [
      { label: 'Vendor Short-Weight / Missing Cartons', value: '0.5% – 1.0% Risk', note: 'Spot-weigh loose sacks & count cartons BEFORE signing invoice' },
      { label: 'Aisle Shoplifting (Dry Fruits/Cosmetics)', value: '0.5% – 1.2% Risk', note: 'Convex aisle mirrors + clear eye-line shelves near counter' },
      { label: 'Cashier Fake Voids / Friend Freebies', value: '0.4% – 1.0% Risk', note: 'Owner-only POS void PIN + overhead cash-drawer CCTV' },
      { label: 'Loose Weighing Over-Give (Zero Tare)', value: '0.3% – 0.8% Risk', note: 'Mandatory TARE button habit + monthly 25kg sack yield test' },
    ],
    edgeCases: [
      {
        situation: 'Cash drawer consistently comes up Rs. 150–400 short twice in one week',
        action: 'Review the POS "Cancelled / Voided Bills" log + overhead CCTV around peak rush first before blaming anyone—often it is wrong change math or a missed UPI confirmation.',
      },
      {
        situation: 'Customer is suspected of slipping a cosmetic item into a bag in a Supermarket',
        action: 'Never grab or accuse loudly in the aisle; step close politely and say, "Excuse me ma’am, let me get you a shopping basket for those items—our scanner is right at the front." 95% put it quietly into the basket without confrontation.',
      },
    ],
    scripts: {
      english: '“Our clean POS PIN rule and receiving count protect everyone on the team—no guesswork at night tally!”',
      tanglish: '“Delivery count check & POS bill lock ellam team safety-kaga dhaan—night tally-la yaarukkum confusion varaadhu!”',
      tamil: '“டெலிவரி எண்ணிக்கை மற்றும் POS பாதுகாப்பு விதி அனைவரின் பாதுகாப்பிற்கும்—இரவு கணக்கில் குழப்பம் வராது!”',
    },
    youtubeTopics: [
      { title: 'How to Prevent Theft & Shrinkage in Supermarkets', language: 'English', searchQuery: 'supermarket theft shrinkage control cctv pos' },
      { title: 'Retail Shop Internal Control & Staff Billing Audit', language: 'Tamil', searchQuery: 'supermarket stock theft control tips tamil' },
    ],
    liveActionSteps: [
      'Check if all 4 critical zones (billing drawer, entrance, high-value aisle, back door) have clear CCTV coverage.',
      'Enable Owner-only approval for bill voids/manual discounts in your POS (or verify written void slips nightly).',
    ],
    matchRules: {
      headaches: ['Loose item pilferage / shrinkage', 'Billing / math errors'],
      moneyWorries: ['Cash / UPI drawer mismatch at night'],
      teamSizes: ['3–6 staff', '7+ staff'],
      maturities: ['Multi-Branch / Process Standardization', 'Growing / Crowded (4–10 yrs)', 'Product & Category Expansion'],
    },
  },
  {
    id: 'ch-18-delivery-packaging-recovery',
    chapterNumber: '18',
    pillar: 'Digital & Growth',
    title: 'Hyperlocal Delivery Economics, Plastic Compliance & Complaint Recovery',
    subtitle: 'Running profitable 1.5km doorstep delivery, complying with state single-use plastic bans, and turning angry complaints into lifelong regulars.',
    readMinutes: 6,
    targetStoreTypes: ['maligai', 'supermarket'],
    overviewParagraphs: [
      'Promising "Free Home Delivery on Any Order" is the fastest way to lose money on petrol and staff time. Carrying one Rs. 120 milk-and-bread bag 2km away costs Rs. 35 in rider salary and fuel—more than double your gross profit on the order! Smart local stores copy milk-route logic: **strict 1.5km radius, Rs. 499+ minimum basket for free delivery, and two fixed batch dispatch slots (11:30 AM and 6:00 PM)**.',
      'Equally important is **packaging compliance** and **complaint recovery**. Avoid municipal fines under state single-use plastic carry-bag bans by switching smoothly to reusable non-woven, cotton, kraft paper, or certified compostable bags (and incentivizing bring-your-own-bag loyalty). And when a delivery goes wrong—spoilt curd, broken eggs, or missing dal—your **15-minute L.A.S.T. recovery response** determines whether that family stays for 10 years or leaves forever.',
    ],
    workedExample: {
      title: 'Delivery Route Batching Math (Single Drop vs. 4-Basket Loop)',
      scenario: 'A part-time boy on a scooter costs Rs. 300 for 3 hours evening shift + Rs. 80 fuel (Total Rs. 380).',
      calculationSteps: [
        'Unbatched instant drops (1 order per trip, Rs. 250 avg bill): Rider finishes 6 trips -> Rs. 1,500 sales -> Gross margin Rs. 240 vs Rider cost Rs. 380 = Rs. 140 LOSS.',
        'Batched 1.5km neighborhood loop (Min Rs. 500 basket, 4 homes per apartment/street trip at 5:30 PM & 7:30 PM): Rider drops 12 orders -> Rs. 7,200 sales -> Gross margin Rs. 1,152 vs Cost Rs. 380 = Rs. 772 NET PROFIT (+ zero store congestion!).',
      ],
      takeaway: 'Never dispatch one rider for one small order—batch orders by street slot and enforce a Rs. 499 free-delivery floor.',
    },
    howToSteps: [
      {
        stepTitle: 'Set Clear Delivery Zones & Minimum Basket Rules',
        detail: 'Within 1.5 km: Free above Rs. 499 (Rs. 20 fee below Rs. 499). Dispatch in 2 predictable waves (11:30 AM Morning Wave & 6:00 PM Evening Wave) or 45-min Express for urgent seniors.',
      },
      {
        stepTitle: 'Double-Check Every Delivery Bag With a 3-Point Tag',
        detail: 'Before the rider leaves: (1) Count total items vs WhatsApp list/bill, (2) Seal oils upright inside an inner bag, (3) Tape the printed/handwritten bill onto the outer handle so nothing goes missing.',
      },
      {
        stepTitle: 'Follow State Single-Use Plastic Ban Safely',
        detail: 'Never hand out banned thin plastic carry bags. Stock plain kraft paper bags for dry items, reusable stitched cloth/non-woven bags (charge Rs. 10–15 or give free on Rs. 1,200+ baskets), and certified CPCB compostable pouches where needed.',
      },
      {
        stepTitle: 'Execute the 15-Minute L.A.S.T. Complaint Recovery Rule',
        detail: 'Listen without interrupting -> Apologize sincerely ("Our mistake ma’am") -> Solve immediately (instant free replacement or UPI refund within 15 mins) -> Thank them for telling you instead of silently switching stores.',
      },
    ],
    dosAndDonts: [
      {
        doThis: 'Reward shoppers who bring their own cloth bag (e.g., "Eco Stamp / Rs. 5 off on Rs. 500+" or extra coriander bunch)—customers love it and you save bag cost.',
        dontDoThis: 'Hide banned thin plastic covers under the counter—municipal raids carry heavy fines and seal risks.',
      },
      {
        doThis: 'Replace a leaking oil pouch or spoilt curd within 20 minutes with zero debate.',
        dontDoThis: 'Argue "Our stock was fine, maybe your fridge was off"—you win the argument and lose Rs. 60,000/year in family spend.',
      },
    ],
    referenceTitle: 'Hyperlocal Delivery & Packaging Rules',
    referenceRows: [
      { label: 'Free Delivery Threshold', value: 'Rs. 499+ within 1.5 km', note: 'Rs. 20 flat convenience fee on small baskets under Rs. 499' },
      { label: 'Batch Dispatch Windows', value: '11:30 AM & 6:00 PM', note: 'Pools 4–6 apartment drops per scooter loop' },
      { label: 'Carry-Bag Compliance', value: 'Cloth / Paper / Compostable', note: 'Strictly avoid banned single-use plastic carry bags' },
      { label: 'Complaint Replacement SLA', value: 'Under 20 Minutes', note: 'Immediate no-questions replacement locks 5-year trust' },
    ],
    edgeCases: [
      {
        situation: 'Regular customer orders 1 single Rs. 35 milk packet on WhatsApp asking for free home delivery',
        action: 'Handle gently: "Morning boy already left for that street, ma’am—if you add daily staples up to Rs. 499 we drop free at 11:30 AM, or it’s Rs. 20 urgent drop charge!"',
      },
      {
        situation: 'Apartment security guard refuses riders entering upstairs during afternoon hours',
        action: 'Build a friendly relationship with the gate desk, use neat labeled cloth baskets, and text the resident 5 mins prior ("Rider reaching Main Gate at 6:10 PM").',
      },
    ],
    scripts: {
      english: '“So sorry for the missing item—our delivery boy is already on his way with a fresh replacement right now, thank you for letting us fix it!”',
      tanglish: '“Romba sorry ma’am, miss aayiduchu—inga paiyan ippo-ve fresh replacement eduthuttu varaan, 15 mins-la vandhudum!”',
      tamil: '“மன்னிக்கவும் அம்மா, தவறுதலாக விடுபட்டுவிட்டது—உடனடியாகப் புதிய பொருளை 15 நிமிடங்களில் அனுப்புகிறோம்!”',
    },
    youtubeTopics: [
      { title: 'How to Start Local Grocery Home Delivery Profitably', language: 'Tamil', searchQuery: 'grocery home delivery business model retail india' },
      { title: 'Eco-Friendly Bag Alternatives for Grocery Stores', language: 'English', searchQuery: 'plastic ban alternatives cloth kraft bag grocery store india' },
    ],
    liveActionSteps: [
      'Write down your clear delivery policy (1.5 km radius, Rs. 499 free threshold, 2 batch slots) and pin it on WhatsApp Business.',
      'Replace any banned thin carry bags with kraft paper, cloth, or certified compostable bags and train staff on the 15-min complaint replacement rule.',
    ],
    matchRules: {
      missingDigitalAssets: ['Delivery boy / rider available'],
      goals: ['Launch WhatsApp / online orders', 'Build repeat loyal customers'],
      maturities: ['Online, WhatsApp & Hyperlocal Scale', 'Marketing & Local Visibility Push'],
      competition: ['Quick-commerce (Blinkit / Zepto / Instamart)'],
    },
  },
];
