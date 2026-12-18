import type {
  StateRegion,
  StoreIntakeProfile,
  StoreType,
} from '../types';

export const STATE_REGION_OPTIONS: {
  id: StateRegion;
  label: string;
  localStoreTerm: string;
  languageLabel: string;
  mixLanguageLabel: string;
  hint: string;
  shopsActName: string;
  plasticRuleNote: string;
  mandiHubsNote: string;
}[] = [
  {
    id: 'Tamil Nadu',
    label: 'Tamil Nadu',
    localStoreTerm: 'Maligai Kadai / Provision Store',
    languageLabel: 'Tamil',
    mixLanguageLabel: 'Tanglish (Tamil + English)',
    hint: 'Chennai, Coimbatore, Madurai, Trichy, Salem, Tier-2/3 & Rural',
    shopsActName: 'Tamil Nadu Shops & Establishments Certificate',
    plasticRuleNote: 'Single-use plastic carry bag ban enforced strictly — stock cloth, kraft paper, or certified compostable bags.',
    mandiHubsNote: 'Ponni / Idli Rice, Gingelly Oil & Dindigul/Erode spice sourcing cycles',
  },
  {
    id: 'Kerala',
    label: 'Kerala',
    localStoreTerm: 'Palacharakku Kada / Provision Store',
    languageLabel: 'Malayalam',
    mixLanguageLabel: 'Manglish (Malayalam + English)',
    hint: 'Kochi, Trivandrum, Kozhikode, Thrissur, Palakkad & High-Range',
    shopsActName: 'Kerala Shops & Commercial Establishments Registration',
    plasticRuleNote: 'Strict Suchitwa Mission & local-body single-use plastic ban — display cloth, paper, or approved compostable carry bags.',
    mandiHubsNote: 'Matta / Jaya Rice, Cold-pressed Coconut Oil, Puttu/Appam flours & Supplyco price benchmarking',
  },
  {
    id: 'Andhra Pradesh',
    label: 'Andhra Pradesh',
    localStoreTerm: 'Kirana & General Store',
    languageLabel: 'Telugu',
    mixLanguageLabel: 'Tenglish (Telugu + English)',
    hint: 'Visakhapatnam, Vijayawada, Guntur, Tirupati, Rajahmundry & Mandals',
    shopsActName: 'AP Shops & Establishments License',
    plasticRuleNote: 'Municipal single-use plastic bag restrictions active — encourage cloth/non-woven totes & kraft dry pouches.',
    mandiHubsNote: 'Sona Masoori / BPT Rice, Guntur Chilli/Tamarind, Groundnut Oil & bulk wedding/mandal trade',
  },
];

export const DISTRICT_TIERS_BY_STATE: Record<
  StateRegion,
  { label: string; hint: string }[]
> = {
  'Tamil Nadu': [
    { label: 'Metro City Hub', hint: 'Chennai, Tambaram, Velachery, Anna Nagar, OMR' },
    { label: 'Major Urban City', hint: 'Coimbatore, Madurai, Trichy, Salem, Tiruppur' },
    { label: 'Tier-2 / 3 Town', hint: 'Tirunelveli, Erode, Vellore, Chengalpattu, Thanjavur' },
    { label: 'Rural / Semi-Urban Belt', hint: 'Taluk road, weekly market junction & panchayat hub' },
  ],
  Kerala: [
    { label: 'Metro City Hub', hint: 'Kochi, Ernakulam, Thiruvananthapuram city corridors' },
    { label: 'Major Urban City', hint: 'Kozhikode, Thrissur, Kannur, Kollam municipal belts' },
    { label: 'Tier-2 / Town & High-Range', hint: 'Kottayam, Palakkad, Alappuzha, Malappuram, Idukki' },
    { label: 'Rural / Panchayat Junction', hint: 'Township crossroads, NRI residential belt & local market' },
  ],
  'Andhra Pradesh': [
    { label: 'Metro / Coastal Port Hub', hint: 'Visakhapatnam, Vijayawada, Guntur-Amaravati corridor' },
    { label: 'Major Urban City', hint: 'Tirupati, Rajahmundry, Kakinada, Nellore, Kurnool' },
    { label: 'Tier-2 / Mandal Town', hint: 'Ongole, Anantapur, Kadapa, Eluru, Vizianagaram' },
    { label: 'Rural / Mandal Bazaar', hint: 'Panchayat center, agri-mandi road & highway junction' },
  ],
};

export const DISTRICT_TIERS = DISTRICT_TIERS_BY_STATE['Tamil Nadu'];

export const MATURITY_OPTIONS: Record<StoreType, { label: string; hint: string }[]> = {
  maligai: [
    { label: 'Planning / New Starter (0–1 yr)', hint: 'Setting up racks, sourcing & first loyal families' },
    { label: 'Stabilizing (2–3 yrs)', hint: 'Steady walk-ins, manual slips & daily cash worries' },
    { label: 'Growing / Crowded (4–10 yrs)', hint: 'Evening rush queues, staff gaps & WhatsApp demand' },
    { label: 'Legacy Store (10+ yrs, next-gen)', hint: 'Long trust, needs modern speed & digital visibility' },
  ],
  supermarket: [
    { label: 'New Launch Setup', hint: 'Layout, category mix, POS & grand opening push' },
    { label: 'Traditional-to-Supermarket Upgrade', hint: 'Moving from counter service to open-aisle self-service' },
    { label: 'Product & Category Expansion', hint: 'Adding fresh produce, dairy, organic, or impulse bays' },
    { label: 'Marketing & Local Visibility Push', hint: 'Maps ranking, reviews, flyers & neighborhood offers' },
    { label: 'Online, WhatsApp & Hyperlocal Scale', hint: 'Repeatable WhatsApp catalog & local delivery slots' },
    { label: 'Multi-Branch / Process Standardization', hint: 'SOPs, staff accountability & margin audits across stores' },
  ],
};

export const CATCHMENT_TYPES = [
  'Residential apartment belt',
  'Independent house colony',
  'Main bazaar / bus stand',
  'Highway / commuter road',
  'College / hostel / IT hub',
  'Village junction',
];

export const CUSTOMER_SEGMENTS = [
  'Daily-wage / budget families',
  'Salaried middle class',
  'Young working couples',
  'Senior citizens / regular loyalists',
  'Hostelers / bachelors',
  'Bulk / hotel / tea-shop buyers',
];

export const PEAK_RUSH_WINDOWS = [
  'Morning 7–10 AM',
  'Evening 5–9 PM',
  '1st–7th salary week',
  'Weekends (Sat–Sun)',
];

export const COMPETITION_TYPES = [
  'Quick-commerce (Blinkit / Zepto / Instamart)',
  'Big chains (Reliance / DMart / More / Margin Free)',
  'Adjacent neighborhood provision stores',
  'Weekly market / farmer bazaar',
];

export const STORE_AREAS = [
  'Under 250 sq.ft',
  '250–600 sq.ft',
  '600–1,500 sq.ft',
  '1,500+ sq.ft',
];

export const BILLING_TECH_OPTIONS = [
  'Manual slip & calculator',
  'Basic thermal biller',
  'Active POS with barcode',
  'Weighing scale linked to POS',
  'UPI soundbox only',
  'No digital tools',
];

export const PRODUCT_CATEGORIES = [
  'Loose staples / dals / rice',
  'Packaged FMCG',
  'Fresh vegetables / fruits',
  'Dairy & eggs',
  'Bakery / snacks',
  'Household / cleaning',
  'Personal care / cosmetics',
  'Organic / millet / specialty',
  'Frozen / ice cream',
];

export const OPERATIONAL_HEADACHES = [
  'Long evening queues',
  'Billing / math errors',
  'Dead or expired stock',
  'Loose item pilferage / shrinkage',
  'Messy shelves / unlabeled jars',
  'Unorganized supplier buying',
  'Heavy udhar / credit pending',
];

export const TEAM_SIZES = [
  'Owner only',
  '1–2 helpers',
  '3–6 staff',
  '7+ staff',
];

export const STAFF_EXPERIENCE_LEVELS = [
  'Zero experience / brand-new hires',
  'Can pack/weigh but shy to speak',
  'Experienced but resists new tech/POS',
  'Mix of old & new staff',
];

export const STAFF_GAPS = [
  'Fear of facing customers',
  'Doesn’t know local/English product names or prices',
  'Zero upselling / cross-selling',
  'Slow packing / weighing',
  'Frequent leave / turnover',
];

export const DAILY_LEARNING_TIMES = [
  '15 min/day',
  '30–45 min/day',
  '1+ hr/day',
  'Weekend intensive bootcamp',
];

export const REGISTRATION_STATUSES = [
  'Unregistered / informal',
  'FSSAI Basic / State',
  'GST Regular',
  'GST Composition',
  'Udyam MSME',
  'Shops & Establishments license',
  'Not sure / confused about rules',
];

export const MONEY_WORRIES = [
  'Thin margins',
  'Blanket discounts hurting profit',
  'Cash / UPI drawer mismatch at night',
  'Confusion on GST slabs for groceries',
  'Wholesale price swings',
  'Uncollected customer credit',
];

export const OFFER_WILLINGNESS_OPTIONS = [
  'Margin-safe bundles only',
  'Weekend flash deals',
  'Monthly provision combos',
  'Loyalty points / free delivery threshold',
  'No discounts—focus on trust & service',
];

export const DIGITAL_ASSETS = [
  'Google Business Profile claimed',
  'Good store photos on Maps',
  '50+ Google reviews',
  'WhatsApp Business active',
  'WhatsApp Catalog built',
  'Instagram / Facebook page',
  'Delivery boy / rider available',
];

export const TOP_90_DAY_GOALS = [
  'Increase daily footfall',
  'Increase average bill value',
  'Cut queue & billing time',
  'Launch WhatsApp / online orders',
  'Train confident new staff',
  'Fix GST / margin hygiene',
  'Clear dead stock',
  'Build repeat loyal customers',
];

export const DEFAULT_INTAKE_PROFILE: StoreIntakeProfile = {
  storeName: 'Sri Lakshmi Provisions',
  ownerName: '',
  storeType: 'maligai',
  maturityLevel: 'Stabilizing (2–3 yrs)',
  stateRegion: 'Tamil Nadu',
  districtTier: 'Tier-2 / 3 Town',
  localityName: '',
  catchment: 'Independent house colony',
  customerSegments: ['Salaried middle class', 'Senior citizens / regular loyalists'],
  peakRush: ['Evening 5–9 PM', '1st–7th salary week'],
  competition: ['Adjacent neighborhood provision stores'],
  storeArea: '250–600 sq.ft',
  dailyBills: 110,
  avgBillValue: 260,
  billingTech: ['Manual slip & calculator', 'UPI soundbox only'],
  categories: ['Loose staples / dals / rice', 'Packaged FMCG', 'Dairy & eggs', 'Bakery / snacks'],
  headaches: ['Long evening queues', 'Messy shelves / unlabeled jars', 'Billing / math errors'],
  teamSize: '1–2 helpers',
  staffExperience: 'Zero experience / brand-new hires',
  staffGaps: ['Fear of facing customers', 'Doesn’t know local/English product names or prices'],
  dailyLearningTime: '30–45 min/day',
  registrations: ['Not sure / confused about rules'],
  moneyWorries: ['Thin margins', 'Cash / UPI drawer mismatch at night', 'Confusion on GST slabs for groceries'],
  offerWillingness: 'Margin-safe bundles only',
  digitalAssets: ['WhatsApp Business active'],
  topGoals: ['Cut queue & billing time', 'Train confident new staff', 'Launch WhatsApp / online orders'],
  languageTone: 'tanglish',
  deliveryPace: '5-day',
};

export interface RegionalPromoEntry {
  id: string;
  states: StateRegion[];
  occasion: string;
  timingHint: string;
  categoriesNeeded: string[];
  bundleName: string;
  offerMechanic: string;
  whatsappHook: {
    english: string;
    tanglish: string;
    tamil: string;
  };
}

export const REGIONAL_FESTIVAL_PROMOS: RegionalPromoEntry[] = [
  {
    id: 'promo-salary-week',
    states: ['Tamil Nadu', 'Kerala', 'Andhra Pradesh'],
    occasion: '1st–7th Salary Week Monthly Provision Pack',
    timingHint: 'Launch 30th evening to 5th of every month',
    categoriesNeeded: ['Loose staples / dals / rice', 'Packaged FMCG'],
    bundleName: 'Monthly Family Provision Basket (10kg Rice + 2kg Toor + 2L Oil + Spices)',
    offerMechanic: 'Fixed bundle price + Free home delivery + 1 complimentary 200g spice pack',
    whatsappHook: {
      english: 'Monthly groceries sorted in 1 message! Order our Salary-Week Family Pack before the 5th for free doorstep delivery + bonus spice pack.',
      tanglish: 'Monthly provision list oru WhatsApp-la mudichidunga! 5th-kulla Salary-Week Family Pack order panna free delivery + bonus masala!',
      tamil: 'மாதாந்திர மளிகைப் பொருட்கள் ஒரே செய்தியில்! 5-ஆம் தேதிக்குள் குடும்ப தொகுப்பு ஆர்டர் செய்தால் இலவச டெலிவரி + இலவச மசாலா!',
    },
  },
  // Tamil Nadu specific seasonal combos
  {
    id: 'promo-tn-pongal',
    states: ['Tamil Nadu'],
    occasion: 'Pongal Harvest & Sweet Combo',
    timingHint: 'Jan 10–15 seasonal surge',
    categoriesNeeded: ['Loose staples / dals / rice'],
    bundleName: 'Sakkarai Pongal Kit (Raw Rice 1kg + Moong Dal 500g + Cane Jaggery 1kg + Cardamom + Cashews)',
    offerMechanic: 'Ready-packed cloth/paper gift bag with zero counter waiting',
    whatsappHook: {
      english: 'Pre-book your fresh Pongal Sweet Kit today—packed with pure cane jaggery & grade-1 moong dal, ready for quick pickup!',
      tanglish: 'Pongal Sweet Kit ippo pre-book pannunga—pure vellam & grade-1 paasi paruppu-oda queue illama ready-aa vaangikalam!',
      tamil: 'பொங்கல் இனிப்பு தொகுப்பை இன்றே முன்பதிவு செய்யுங்கள்—சுத்தமான வெல்லம் மற்றும் பாசிப்பருப்புடன் காத்திருக்காமல் பெற்றுக்கொள்ளலாம்!',
    },
  },
  {
    id: 'promo-tn-purattasi',
    states: ['Tamil Nadu'],
    occasion: 'Purattasi / Navaratri Satvik Kitchen Push',
    timingHint: 'Mid-September to Mid-October',
    categoriesNeeded: ['Loose staples / dals / rice', 'Dairy & eggs', 'Organic / millet / specialty'],
    bundleName: 'Purattasi Sundal & Ghee Pack (5-Variety Pulses 250g each + Pure Ghee + Millets)',
    offerMechanic: 'Assorted 5-pulse pack ready-weighed at a clean bundle rate',
    whatsappHook: {
      english: 'Saturdays & Navaratri Golu made effortless—5-variety Sundal pulse pack & pure ghee ready in store!',
      tanglish: 'Purattasi Saturday & Golu-ku 5-variety Sundal paruppu pack + pure ghee ready-aa irukku—WhatsApp pannunga!',
      tamil: 'புரட்டாசி சனிக்கிழமை மற்றும் கொலு விழாவிற்கு 5 வகை சுண்டல் பருப்பு தொகுப்பு மற்றும் சுத்தமான நெய் தயாராக உள்ளது!',
    },
  },
  // Kerala specific seasonal combos
  {
    id: 'promo-kl-onam',
    states: ['Kerala'],
    occasion: 'Onam Sadhya & Family Prep Kit',
    timingHint: '10 days before Thiruvonam',
    categoriesNeeded: ['Loose staples / dals / rice', 'Fresh vegetables / fruits', 'Dairy & eggs'],
    bundleName: 'Onam Sadhya Complete Kit (Matta Rice 5kg + Coconut Oil 1L + Jaggery + Ada + Cardamom + Pappadam)',
    offerMechanic: 'Pre-booked 24 items in 1 neat cloth bag + free morning delivery slot',
    whatsappHook: {
      english: 'Order your complete Onam Sadhya dry provisions kit on WhatsApp—Matta rice, pure coconut oil, ada & pappadam packed with zero queue!',
      tanglish: 'Onam Sadhya-kku vendiya 20+ items ore cloth bag-il ready! WhatsApp-il book cheythal queue illathe veetil ethikkam.',
      tamil: 'ഓണം സദ്യയ്ക്ക് വേണ്ട മട്ട അരി, ശുദ്ധമായ വെളിച്ചെണ്ണ, അട, പപ്പടം എന്നിവ ഒരൊറ്റ കിറ്റിൽ—വരിനിൽക്കാതെ വാട്സ്ആപ്പിൽ ബുക്ക് ചെയ്യൂ!',
    },
  },
  {
    id: 'promo-kl-vishu-monsoon',
    states: ['Kerala'],
    occasion: 'Vishu / Monsoon Dry-Pantry & Puttu Breakfast Pack',
    timingHint: 'April Vishu & June–August Monsoon',
    categoriesNeeded: ['Loose staples / dals / rice', 'Bakery / snacks', 'Household / cleaning'],
    bundleName: 'Morning Puttu & Tea-Time Basket (Puttu Podi + Kadala + Coconut Oil + Jaggery + Tea Dust)',
    offerMechanic: '6:30 AM express pickup counter bundle + moisture-sealed zip packs',
    whatsappHook: {
      english: 'Rainy mornings sorted! Grab our Puttu Flour, Black Chickpeas & Strong Tea breakfast pack delivered dry to your gate.',
      tanglish: 'Mazha kaalam breakfast tension illa—Puttu podi, kadala & tea combo pack fresh-aa morning-le ready aakki vechirukku!',
      tamil: 'മഴക്കാല പ്രഭാതഭക്ഷണത്തിന് പുട്ടുപൊടി, കടല, ചായപ്പൊടി കോംബോ പാക്ക് ഈർപ്പമില്ലാതെ രാവിലെ തന്നെ വീട്ടിലെത്തിക്കാം!',
    },
  },
  // Andhra Pradesh specific seasonal combos
  {
    id: 'promo-ap-sankranti',
    states: ['Andhra Pradesh'],
    occasion: 'Sankranti Harvest & Pindi Vantalu Kit',
    timingHint: 'Jan 5–16 harvest festival week',
    categoriesNeeded: ['Loose staples / dals / rice', 'Bakery / snacks'],
    bundleName: 'Sankranti Pindi Vantalu Pack (Sona Masoori / Raw Rice Flour + Bellam + Sesame + Ghee + Groundnut Oil)',
    offerMechanic: 'Fresh stone-milled flours + pure jaggery combo with free snack box above Rs. 1,199',
    whatsappHook: {
      english: 'Make Ariselu & Sakinalu with zero shopping stress—fresh rice flour, pure bellam, sesame & oil packed ready for Sankranti!',
      tanglish: 'Sankranti Pindi Vantalu kosam fresh rice flour, pure bellam, nuvvulu & ghee oka kit-lo ready—WhatsApp cheyandi, door delivery teesukondi!',
      tamil: 'సంక్రాంతి పిండివంటల కోసం ఫ్రెష్ బియ్యప్పిండి, స్వచ్ఛమైన బెల్లం, నువ్వులు & నెయ్యి ఒకే కిట్‌లో సిద్ధంగా ఉన్నాయి—ఇప్పుడే ఆర్డర్ చేయండి!',
    },
  },
  {
    id: 'promo-ap-ugadi',
    states: ['Andhra Pradesh'],
    occasion: 'Ugadi Pachadi & New-Year Pantry Restock',
    timingHint: '3 days before Ugadi',
    categoriesNeeded: ['Loose staples / dals / rice', 'Fresh vegetables / fruits', 'Household / cleaning'],
    bundleName: 'Ugadi Festival & Kitchen Refresh Combo (Tamarind + Jaggery + Sona Masoori + Home Cleaners)',
    offerMechanic: 'Fixed family rate + priority morning delivery slot for festival shoppers',
    whatsappHook: {
      english: 'Celebrate Ugadi effortlessly! Book new-crop tamarind, bellam, Sona Masoori & festival essentials in one WhatsApp message.',
      tanglish: 'Ugadi special new-crop chintapandu, bellam & monthly Sona Masoori rice combo WhatsApp-lo book cheyandi—queue lekunda delivery!',
      tamil: 'ఉగాది పచ్చడికి కొత్త చింతపండు, బెల్లం మరియు నెలవారీ సోనా మసూరి బియ్యం కాంబో వాట్సాప్‌లో బుక్ చేయండి!',
    },
  },
  // Cross-region shared promos
  {
    id: 'promo-shared-deepavali',
    states: ['Tamil Nadu', 'Kerala', 'Andhra Pradesh'],
    occasion: 'Deepavali Sweets & Home Cleaning Push',
    timingHint: '2 weeks before Deepavali',
    categoriesNeeded: ['Bakery / snacks', 'Household / cleaning', 'Personal care / cosmetics'],
    bundleName: 'Festive Home & Kitchen Prep Pack (Cooking Oil + Besan / Gram Flour + Surface Cleaners)',
    offerMechanic: 'Free bonus snack pack on family baskets above Rs. 1,299',
    whatsappHook: {
      english: 'Festival sweets & home cleaning made easy! Order oils, besan & home care together and get a festive snack pack free above Rs. 1,299.',
      tanglish: 'Deepavali kitchen & home cleaning essentials ellam onna order panna Rs. 1,299-ku mela festive snack pack free!',
      tamil: 'దీపావళి / பண்டிகை சமையல் மற்றும் வீட்டு சுத்திகரிப்புப் பொருட்கள் ரூ.1,299-க்கு மேல் வாங்கினால் இனிப்புப் பாக்கெட் இலவசம்!',
    },
  },
  {
    id: 'promo-shared-school',
    states: ['Tamil Nadu', 'Kerala', 'Andhra Pradesh'],
    occasion: 'School & Office Morning Tiffin Express Pack',
    timingHint: 'Weekday 7–9 AM & June reopening',
    categoriesNeeded: ['Dairy & eggs', 'Bakery / snacks', 'Fresh vegetables / fruits'],
    bundleName: 'Morning Tiffin & Lunchbox Combo (Milk / Curd + Batter Staples + Snacks)',
    offerMechanic: '7:30 AM express pickup counter bundle for busy parents & hostelers',
    whatsappHook: {
      english: 'School & office rush? Send your list tonight for 7:30 AM express counter pickup with zero waiting!',
      tanglish: 'Morning school & office rush-aa? Night list WhatsApp pannunga—7:30 AM express bag ready-aa vaangikalam!',
      tamil: 'காலை பள்ளி மற்றும் அலுவலக அவசரமா? இரவே பட்டியல் அனுப்புங்கள்—காலை 7:30 மணிக்கு காத்திருக்காமல் பெற்றுக்கொள்ளலாம்!',
    },
  },
];

