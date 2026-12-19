export type StoryThemeId =
  | 'making-a-living'
  | 'leading-from-the-ground'
  | 'queer-joy-culture'
  | 'small-wins-big-changes'
  | 'what-remains-unseen';

export type CollectiveId =
  | 'baruipur-asraoi'
  | 'malda-parichay'
  | 'bongaon-prantik'
  | 'teaser'
  | 'uttorer-rongdhonu'
  | 'prothom-aalo'
  | 'swapnapuran';

export interface StoryTheme {
  id: StoryThemeId;
  numEn: string;
  numBn: string;
  titleEn: string;
  titleBn: string;
  linesEn: string[];
  linesBn: string[];
  accentHex: string;
}

export interface CollectiveInfo {
  id: CollectiveId;
  nameEn: string;
  nameBn: string;
  districtEn: string;
  districtBn: string;
  taglineEn: string;
  taglineBn: string;
  accentHex: string;
}

export const STORY_THEMES: StoryTheme[] = [
  {
    id: 'making-a-living',
    numEn: '01',
    numBn: '০১',
    titleEn: 'Making a Living',
    titleBn: 'রোজগার ও নিজের পায়ে দাঁড়ানো',
    accentHex: '#FB923C',
    linesEn: [
      'For trans and queer leaders, livelihood is survival, dignity, and refusal to shrink in spaces never built for them.',
      'They turn lived wisdom into leadership, building income that protects both self and community.',
      'Every earned step is a claim to freedom, power, and a future on their own terms.',
    ],
    linesBn: [
      'আমাদের ট্রান্স ও কুইয়ার বন্ধুদের কাছে রোজগার মানে শুধু বেঁচে থাকা নয়—সম্মান নিয়ে মাথা উঁচু করে দাঁড়ানো।',
      'যে জায়গাগুলো আমাদের জন্য তৈরি ছিল না, সেখানেই নিজেদের অভিজ্ঞতা আর হাতের কাজ দিয়ে আমরা পথ তৈরি করি।',
      'প্রতিদিনের উপার্জন আমাদের স্বাধীনতা, নিরাপত্তা আর নিজের মতো করে বাঁচার সাহস দেয়।',
    ],
  },
  {
    id: 'leading-from-the-ground',
    numEn: '02',
    numBn: '০২',
    titleEn: 'Leading from the Ground',
    titleBn: 'মাটির মানুষ, মাটির নেতৃত্ব',
    accentHex: '#2DD4BF',
    linesEn: [
      'Across small towns, railway junctions, and village courtyards, grassroots leaders hold space before anyone arrives to help.',
      'They answer midnight phone calls, mediate family storms, and walk peers safely to clinics and offices.',
      'Real leadership here is not a title on paper—it is showing up again and again with steady hands.',
    ],
    linesBn: [
      'মফস্বল স্টেশন, গ্রামের উঠোন আর পাড়ার চায়ের দোকানের পাশে থেকেই আমাদের দলের মানুষেরা প্রথম হাত বাড়ায়।',
      'মাঝরাতে বিপদের ফোন ধরা, হাসপাতালের লাইনে পাশে দাঁড়ানো আর পরিবারের সাথে কথা বলা—সবই করে তারা।',
      'আমাদের নেতৃত্ব কোনো বড় পদের নাম নয়, বরং প্রতিদিন সবার পাশে অটল থাকার অঙ্গীকার।',
    ],
  },
  {
    id: 'queer-joy-culture',
    numEn: '03',
    numBn: '০৩',
    titleEn: 'Queer Joy & Culture',
    titleBn: 'আনন্দ, গান ও নিজেদের সংস্কৃতি',
    accentHex: '#F472B6',
    linesEn: [
      'Even in the hardest seasons, music, folk theatre, dance, and shared meals keep our spirit unbroken.',
      'Gatherings turn borrowed rooms into bright worlds of laughter, poetry, saree drapes, and fearless rhythm.',
      'Joy is not an escape from struggle—it is how we remember who we are and heal together.',
    ],
    linesBn: [
      'সবচেয়ে কঠিন সময়েও গান, নাচ, নাটক আর একসাথে রান্না করে খাওয়ার আনন্দ আমাদের বাঁচিয়ে রাখে।',
      'ভাড়া নেওয়া ছোট ঘরগুলোই হাসি, গল্প, কবিতা আর মাদলের তালে আলোয় ভরে ওঠে।',
      'আমাদের আনন্দ শুধু উৎসব নয়—এটাই আমাদের ভালোবাসা, স্মৃতি আর নতুন করে বাঁচার শক্তি।',
    ],
  },
  {
    id: 'small-wins-big-changes',
    numEn: '04',
    numBn: '০৪',
    titleEn: 'Small Wins, Big Changes',
    titleBn: 'ছোট জয়, বড় বদল',
    accentHex: '#FACC15',
    linesEn: [
      'Change begins in quiet breakthroughs: a first bank passbook in a chosen name, a TG ID card, or a respectful doctor.',
      'When one person finishes college or opens a tailoring stall, ten younger friends dare to imagine tomorrow.',
      'Bit by bit, patient everyday victories reshape neighbourhoods that once felt closed.',
    ],
    linesBn: [
      'বড় বদল আসে ছোট ছোট জয়ের হাত ধরে—নিজের নামে প্রথম ব্যাঙ্ক অ্যাকাউন্ট, টিজি কার্ড কিংবা ডাক্তারের ভালো ব্যবহার।',
      'দলের একজন যখন সেলাইয়ের দোকান খোলে বা পরীক্ষা পাশ করে, তখন আরো দশজন স্বপ্ন দেখার সাহস পায়।',
      'এই ছোট ছোট এগিয়ে চলাই ধীরে ধীরে পুরো পাড়া আর এলাকার চেহারা বদলে দেয়।',
    ],
  },
  {
    id: 'what-remains-unseen',
    numEn: '05',
    numBn: '০৫',
    titleEn: 'What Remains Unseen',
    titleBn: 'না-বলা কথা, আড়ালের লড়াই',
    accentHex: '#A855F7',
    linesEn: [
      'Far from city spotlights, many battles are fought silently behind closed shutters and long bus rides home.',
      'Loneliness in rural wards, unspoken grief, and invisible caregiving rarely make it into reports or headlines.',
      'Holding space for what stays unseen lets every unheard voice know it never walks alone.',
    ],
    linesBn: [
      'বড় শহরের আলোর বাইরে, গ্রামের বন্ধ দরজা আর দূরপাল্লার বাসের পথে অনেক লড়াই নীরবেই থেকে যায়।',
      'একাকীত্ব, না-বলা কষ্ট আর চুপচাপ অন্যের সেবা করে যাওয়ার কথাগুলো কোনো খবরের কাগজে আসে না।',
      'আড়ালে থাকা সেই সব অনুভূতির কথা শোনাই আমাদের কাজ—যাতে কেউ কখনো একা না ভাবে।',
    ],
  },
];

export const COLLECTIVES_LIST: CollectiveInfo[] = [
  {
    id: 'baruipur-asraoi',
    nameEn: 'Baruipur Asraoi',
    nameBn: 'বারুইপুর আশ্রয়ী',
    districtEn: 'South 24 Parganas',
    districtBn: 'দক্ষিণ ২৪ পরগনা',
    taglineEn: 'Safe shelter, livelihoods & local mutual aid',
    taglineBn: 'নিরাপদ আশ্রয়, হাতের কাজ ও পাশে থাকা',
    accentHex: '#F43F5E',
  },
  {
    id: 'malda-parichay',
    nameEn: 'Malda Parichay',
    nameBn: 'মালদা পরিচয়',
    districtEn: 'Malda',
    districtBn: 'মালদা',
    taglineEn: 'Identity cards, rural clinics & peer education',
    taglineBn: 'কাগজপত্র, স্বাস্থ্য সাহায্য ও পড়ার দল',
    accentHex: '#FB923C',
  },
  {
    id: 'bongaon-prantik',
    nameEn: 'Bongaon Prantik',
    nameBn: 'বনগাঁ প্রান্তিক',
    districtEn: 'North 24 Parganas',
    districtBn: 'উত্তর ২৪ পরগনা',
    taglineEn: 'Borderland voices, youth skills & emergency care',
    taglineBn: 'সীমান্ত এলাকার কথা, কাজ শেখা ও জরুরি সাহায্য',
    accentHex: '#2DD4BF',
  },
  {
    id: 'teaser',
    nameEn: 'Teaser',
    nameBn: 'টিজার',
    districtEn: 'Nadia',
    districtBn: 'নদিয়া',
    taglineEn: 'Street theatre, queer arts & community dialogue',
    taglineBn: 'পথনাটক, গান-বাজনা ও খোলামেলা আড্ডা',
    accentHex: '#A855F7',
  },
  {
    id: 'uttorer-rongdhonu',
    nameEn: 'Uttorer Rongdhonu',
    nameBn: 'উত্তরের রংধনু',
    districtEn: 'Jalpaiguri',
    districtBn: 'জলপাইগুড়ি',
    taglineEn: 'Dooars & hill collectives weaving solidarity',
    taglineBn: 'ডুয়ার্স ও পাহাড়ের মানুষদের একসাথে পথচলা',
    accentHex: '#38BDF8',
  },
  {
    id: 'prothom-aalo',
    nameEn: 'Prothom Aalo',
    nameBn: 'প্রথম আলো',
    districtEn: 'Bankura',
    districtBn: 'বাঁকুড়া',
    taglineEn: 'Red-soil collectives lighting education & dignity',
    taglineBn: 'রাঢ় বাংলার আলো, পড়াশোনা ও নিজের পায়ে দাঁড়ানো',
    accentHex: '#FACC15',
  },
  {
    id: 'swapnapuran',
    nameEn: 'Swapnapuran',
    nameBn: 'স্বপ্নপূরণ',
    districtEn: 'Purulia',
    districtBn: 'পুরুলিয়া',
    taglineEn: 'Craft guilds, folk culture & grassroots hope',
    taglineBn: 'হাতের কাজ, লোকসংস্কৃতি ও নতুন দিনের স্বপ্ন',
    accentHex: '#34D399',
  },
];

interface CollectiveStoryContent {
  headlineEn: string;
  headlineBn: string;
  linesEn: string[];
  linesBn: string[];
}

const COLLECTIVE_STORIES: Record<CollectiveId, CollectiveStoryContent> = {
  'baruipur-asraoi': {
    headlineEn: 'A Warm Roof & Sewing Machines Near Baruipur Station',
    headlineBn: 'বারুইপুর স্টেশনের কাছে আশ্রয় ও সেলাইয়ের নতুন সকাল',
    linesEn: [
      'Ten minutes past the crowded Baruipur railway crossing, a lime-washed courtyard opens onto three sewing machines and a steaming kettle of tea.',
      'Four years ago, Baruipur Asraoi began when three trans sisters refused to watch younger friends sleep on station benches after family rejection.',
      'They pooled small daily savings from tailoring blouses and bridal embroidery to rent two modest ground-floor rooms near the market.',
      'Every morning starts with skill practice—pattern cutting, cotton handloom repair, and ledger keeping so no member relies on unpredictable work.',
      'When someone arrives late at night with only a cloth bag, the collective first offers hot rice, fresh clothes, and quiet rest before asking any questions.',
      'By noon, local peer coordinators sit with newcomers to fill out Transgender ID applications and link them with friendly doctors at the sub-divisional hospital.',
      'Two neighbours who once whispered across the lane now bring school uniforms to Baruipur Asraoi because the stitching never fails.',
      'On Sunday evenings, the sewing tables are pushed aside for poetry readings, folk songs, and shared planning for the coming month.',
      'Last winter, six members launched their own festive saree stall at the district fair and sent home half their first profits.',
      'For everyone in South 24 Parganas who knows this courtyard, Asraoi means more than shelter—it is where livelihood becomes a lifelong home.',
    ],
    linesBn: [
      'বারুইপুর রেলগেট পেরিয়ে দশ মিনিট হাঁটলেই চুনকাম করা একটা ছোট উঠোন, ভেতরে তিনটি সেলাই মেশিন আর চায়ের কেটলি।',
      'চার বছর আগে মাত্র তিনজন বন্ধু মিলে ঠিক করেছিলেন, বাড়ি থেকে বের হয়ে যাওয়া কোনো ভাই-বোনকে আর স্টেশনের বেঞ্চে রাত কাটাতে দেবেন না।',
      'ব্লাউজ আর শাড়ির কাজ করে জমানো অল্প অল্প টাকা একসাথে করে বাজারের কাছেই দুটি ছোট ঘর ভাড়া নেওয়া হলো।',
      'প্রতিদিন সকাল শুরু হয় কাজ শেখা দিয়ে—মাপ নেওয়া, কাপড় কাটা আর আয়-ব্যয়ের খাতা লেখা, যাতে কারো ওপর নির্ভর করতে না হয়।',
      'রাতে কেউ শুধু একটা কাপড়ের ব্যাগ হাতে এসে পৌঁছালে আগে তাকে গরম ভাত, পরিষ্কার পোশাক আর নিশ্চিন্ত ঘুমের জায়গা দেওয়া হয়।',
      'দুপুরের দিকে দলের বন্ধুরা বসে নতুন মানুষদের টিজি আইডি কার্ডের ফর্ম আর কাছের হাসপাতালের আপন ডাক্তারদের ঠিকানা গুছিয়ে দেয়।',
      'পাড়ার যে প্রতিবেশীরা একসময় আড়চোখে তাকাতেন, এখন তারাই স্কুলের পোশাক বানাতে আশ্রয়ীর উঠোনে আসেন।',
      'রবিবার বিকেলে মেশিনগুলো সরিয়ে চলে গান, কবিতা আর সামনের মাসের কাজের নানা পরিকল্পনা।',
      'গত শীতে জেলা মেলায় দলের ছয়জন মিলে নিজেদের শাড়ির স্টল দিয়েছিলেন, আর প্রথম লাভের টাকা দিয়ে গ্রামের বাড়িতেও সাহায্য পাঠিয়েছেন।',
      'দক্ষিণ ২৪ পরগনার মানুষের কাছে বারুইপুর আশ্রয়ী মানে শুধু থাকার ঘর নয়—নিজের রোজগার আর সম্মানের ঠিকানা।',
    ],
  },
  'malda-parichay': {
    headlineEn: 'Walking Together Through Orchards & District Offices in Malda',
    headlineBn: 'মালদার আমবাগান পেরিয়ে নিজের পরিচয় খুঁজে পাওয়ার গল্প',
    linesEn: [
      'Along the dusty roads beside Malda mango orchards, bicycle bells announce Malda Parichay’s weekly peer check-in.',
      'Formed by six trans and non-binary friends from rural blocks, the collective started under a shade tree with a single folder of legal forms.',
      'Many members had left school early because roll calls and missing documents turned classrooms into places of daily fear.',
      'Malda Parichay built an informal bridge—pairing older learners with youth preparing for open-school exams and college admissions.',
      'During mango harvest months, members also organize pickle-making and bamboo craft batches to ensure steady seasonal earnings.',
      'Every Tuesday, two companions travel together to the district collectorate so nobody stands alone in long bureaucratic queues.',
      'Over two years, more than forty members received updated identity cards, ration links, and bank passbooks bearing their chosen names.',
      'Local health workers slowly began inviting Parichay leaders to village wellness camps after seeing how calmly they explained clinic care.',
      'At dusk, stories are recorded on simple phones in local Bangla dialect so elders and youth alike can hear their own truth spoken with pride.',
      'Across Malda, Parichay proved that when one person holds a lantern in an administrative corridor, the whole district walks taller.',
    ],
    linesBn: [
      'মালদার আমবাগানের ধার ঘেঁষে কাঁচা রাস্তায় সাইকেলের ঘণ্টি বাজলেই বোঝা যায় মালদা পরিচয়ের সাপ্তাহিক আড্ডা বসতে চলেছে।',
      'দূরের গ্রাম থেকে আসা ছয়জন বন্ধু মিলে একটা গাছের ছায়ায় কাগজপত্রের ফাইল নিয়ে এই দল শুরু করেছিলেন।',
      'নাম আর পরিচয়ের ভয়ে অনেকেরই স্কুল-কলেজের পড়া মাঝপথে থেমে গিয়েছিল, সেই ভয় কাটানোই ছিল প্রথম লক্ষ্য।',
      'দলের বড়রা ছোটদের হাত ধরে ওপেন স্কুলের ফর্ম পূরণ আর পরীক্ষার পড়াশোনায় সাহায্য করতে শুরু করেন।',
      'আম পাকার মৌসুমে সবাই মিলে আচার তৈরি আর বাঁশের কাজের ছোট উদ্যোগ চালায়, যাতে ঘরে দু-পয়সা রোজগার আসে।',
      'প্রতি মঙ্গলবার দুজন করে বন্ধু একসাথে জেলা অফিসে যায়, যাতে সরকারি লাইনে কোনো বন্ধুকে একা দাঁড়িয়ে থাকতে না হয়।',
      'গত দুই বছরে চল্লিশ জনেরও বেশি বন্ধু নিজেদের পছন্দের নামে পরিচয়পত্র, রেশন আর ব্যাঙ্ক অ্যাকাউন্ট হাতে পেয়েছেন।',
      'এলাকার স্বাস্থ্যকর্মীরাও এখন দলের কথা শোনেন, আর গ্রামের স্বাস্থ্য শিবিরে তাদের সাথে নিয়েই কাজ করেন।',
      'সন্ধ্যায় ফোনে আঞ্চলিক বাংলায় নিজেদের গল্প রেকর্ড করে রাখা হয়, যাতে আগামী দিনের মানুষেরাও সাহস পায়।',
      'মালদার মাটিতে এই দল দেখিয়ে দিয়েছে—একজন হাত ধরলে পুরো জেলার পথ কতটা সহজ হয়ে যায়।',
    ],
  },
  'bongaon-prantik': {
    headlineEn: 'Holding the Line of Care Along the Borderland Tracks',
    headlineBn: 'সীমান্তের রেললাইন ঘেঁষে ভালোবাসা আর সাহসের ঠিকানা',
    linesEn: [
      'Where local trains slow down toward Bongaon’s border markets, Bongaon Prantik keeps its small blue gate unlocked until ten every night.',
      'Living near border towns often means sudden police questioning, precarious daily wages, and long journeys to reach safe hospitals.',
      'Prantik’s founders began by mapping safe pharmacies, friendly nurses, and honest legal voices across North 24 Parganas.',
      'They created a rapid community phone tree—if a member faces harassment on a late train or street corner, two peers reach them within minutes.',
      'Inside their modest hall, youth learn mobile repair, spoken confidence, and small-shop bookkeeping around one long wooden table.',
      'Several mothers from neighbouring lanes quietly started dropping off home-cooked vegetables after attending an open tea evening at Prantik.',
      'During monsoon floods, Prantik volunteers packed dry food kits for isolated trans elders living along the Ichamati riverbanks.',
      'Music nights held after full-day workshops bring back old folk melodies mixed with joyful new verses written by young members.',
      'Every milestone—whether a rented room without threats or a first steady salary—is celebrated with sweet curd and shared applause.',
      'In North 24 Parganas, Bongaon Prantik stands firm as proof that those pushed to the edge often build the strongest centre.',
    ],
    linesBn: [
      'বনগাঁর সীমান্ত বাজারের কাছে লোকাল ট্রেনের হুইসেল থামলেই দেখা যায় প্রান্তিকের নীল গেট, যা রাত দশটা অবধি খোলা থাকে।',
      'সীমান্ত এলাকায় কাজকর্মের অভাব, রাস্তায় নানা প্রশ্নের ভয় আর ভালো হাসপাতালের দূরত্ব ছিল প্রতিদিনের চিন্তা।',
      'দলের শুরু হয়েছিল উত্তর ২৪ পরগনার নিরাপদ ওষুধের দোকান, আপন নার্স আর ভালো মানুষদের ঠিকানা খুঁজে একত্র করে।',
      'দলের ভেতর একটা জরুরি ফোন চেইন আছে—রাতের ট্রেনে বা রাস্তায় কেউ বিপদে পড়লে কয়েক মিনিটের মধ্যেই বন্ধুরা পৌঁছে যায়।',
      'ছোট ঘরের একটা লম্বা কাঠের টেবিল ঘিরে চলে মোবাইল সারাই শেখা, কথা বলার সাহস আর দোকানের হিসাব-নিকাশ।',
      'দলের চায়ের আড্ডায় এসে পাড়ার কয়েকজন মা-মাসি এখন মাঝেমাঝেই বাড়ির রান্না করা খাবার দিয়ে যান।',
      'বর্ষায় ইছামতীর পাড়ে জল জমলে প্রান্তিকের তরুণেরা বয়স্ক ট্রান্স গুরুজনদের ঘরে ঘরে শুকনো খাবার পৌঁছে দিয়েছে।',
      'সারাদিনের কাজের শেষে চলে লোকগান আর তরুণ বন্ধুদের নিজের লেখা নতুন সুরের আসর।',
      'ভয় ছাড়া একটা ঘর ভাড়া পাওয়া হোক বা প্রথম মাসের বেতন—সব ছোট জয়ই মিষ্টি দই আর হাততালিতে উদযাপিত হয়।',
      'উত্তর ২৪ পরগনায় বনগাঁ প্রান্তিক প্রমাণ করেছে—যাদের প্রান্তে ঠেলে দেওয়া হয়, তারাই সবচেয়ে শক্ত ভিত গড়তে পারে।',
    ],
  },
  teaser: {
    headlineEn: 'Street Drums, Painted Masks & Fearless Theatre in Nadia',
    headlineBn: 'নদিয়ার পথে নাটক, মাদলের আওয়াজ আর বদলের গল্প',
    linesEn: [
      'Before dusk settles over Nadia’s riverbank ghats, a sudden beat of the dhol gathers students, weavers, and shopkeepers in a circle.',
      'Teaser began as five queer artists tired of seeing themselves turned into cruel jokes on commercial stages.',
      'They wrote short twenty-minute plays drawn straight from their own families, hostel corridors, and bus-stand conversations.',
      'Props cost almost nothing—borrowed dupattas, hand-painted cardboard moons, and melodies sung without microphones.',
      'At first, crowds watched in puzzled silence; by the third scene, grandmothers nodded along to questions about respect and home.',
      'After every performance, Teaser stays back under streetlamps to answer questions honestly, turning curiosity into warm conversation.',
      'Rehearsal spaces also double as safe study rooms where nervous school-leavers practice reading and prepare creative portfolios.',
      'Local handloom weavers in Shantipur even began gifting spare fabric scraps that Teaser stitches into vibrant stage backdrops.',
      'Young artists who once hid their sketchbooks under mattresses now lead workshops across neighbouring districts.',
      'Across Nadia, Teaser shows that when art speaks in everyday voices, hearts open faster than any speech could manage.',
    ],
    linesBn: [
      'নদিয়ার নদীর ঘাটে সন্ধ্যা নামার আগেই হঠাৎ মাদলের আওয়াজ শোনা যায়, আর গোল হয়ে জমে ওঠে পথনাটকের আসর।',
      'পাঁচজন কুইয়ার ও ট্রান্স শিল্পী মিলে টিজার শুরু করেছিলেন—মঞ্চে নিজেদের নিয়ে হাসাহাসি বন্ধ করে আসল গল্প বলার জন্য।',
      'তাদের নাটকের কথাগুলো আসে নিজের পরিবার, মেসবাড়ি আর বাসস্ট্যান্ডের প্রতিদিনের সত্যিকারের অভিজ্ঞতা থেকে।',
      'সাজসজ্জায় খরচ প্রায় নেই—বাড়ির পুরনো ওড়না, হাতে আঁকা কাগজের চাঁদ আর মাইক ছাড়াই খালি গলার গান।',
      'প্রথমে দর্শকেরা অবাক হয়ে তাকাতেন, কিন্তু তৃতীয় দৃশ্যের পর বয়স্ক মানুষদের চোখেও সম্মানের প্রশ্নগুলো ধরা পড়ত।',
      'নাটক শেষে রাস্তার আলোর নিচে দাঁড়িয়েই চলে খোলামেলা কথা—অচেনা কৌতূহল বদলে যায় বন্ধুত্বে।',
      'মহড়ার ঘরটাই আবার পড়াশোনার জায়গা, যেখানে স্কুল-কলেজের পড়ুয়ারা ছবি আঁকা আর লেখালিখির চর্চা করে।',
      'শান্তিপুরের তাঁতিরাও ভালোবাসা থেকে বাঁচে থাকা সুন্দর কাপড়ের টুকরো দেন মঞ্চের পর্দা বানানোর জন্য।',
      'যারা একসময় আঁকার খাতা বালিশের নিচে লুকিয়ে রাখত, আজ তারাই আশেপাশের জেলায় নাটকের কর্মশালা করায়।',
      'নদিয়ার বুকে টিজার দেখিয়েছে—নিজের ভাষায় শিল্প কথা বললে মানুষের মন কত তাড়াতাড়ি খুলে যায়।',
    ],
  },
  'uttorer-rongdhonu': {
    headlineEn: 'Rainbows Across Tea Gardens & Misty Rivers in Jalpaiguri',
    headlineBn: 'জলপাইগুড়ির চা বাগান আর কুয়াশা ভেদ করে রংধনুর আলো',
    linesEn: [
      'Where morning mist lifts above Jalpaiguri’s tea estates, Uttorer Rongdhonu connects voices separated by steep hills and long bus routes.',
      'For queer and trans people working near plantations and small forest towns, isolation often felt heavier than open hostility.',
      'Three childhood friends launched a bilingual monthly circle, travelling by shared autos to meet peers who thought they were the only ones.',
      'Because district hospitals lie hours away from remote blocks, the collective started simple health navigation kits and accompaniment teams.',
      'During winter rains, they run community craft kitchens—roasting local spices, weaving woolens, and selling directly at town haats.',
      'Meetings flow comfortably between Bangla, Sadri, and Nepali so nobody has to translate their feelings before being understood.',
      'When a young member from a tea garden line faced eviction, twelve friends arrived before noon to speak calmly with elders and secure peace.',
      'They also maintain a small lending library of queer poetry, school textbooks, and colourful picture zines packed inside two waterproof trunks.',
      'Every spring gathering ends around a courtyard fire where songs from Dooars and the plains blend under clear mountain stars.',
      'In northern Bengal, Uttorer Rongdhonu reminds every distant valley that distance cannot break a circle woven with care.',
    ],
    linesBn: [
      'জলপাইগুড়ির চা বাগানের ওপর থেকে সকালের কুয়াশা সরতেই শুরু হয় উত্তরের রংধনুর বন্ধুদের খোঁজখবর নেওয়ার পালা।',
      'পাহাড় আর দূরের বাগানের লাইনে থাকা ট্রান্স ও কুইয়ার মানুষদের কাছে একাকীত্বই ছিল সবচেয়ে বড় বোঝা।',
      'তিনজন ছোটবেলার বন্ধু মিলে ঠিক করলেন, শেয়ার অটো ধরে দূরের গ্রামগুলোতে গিয়ে সবার সাথে জুড়ে থাকবেন।',
      'বড় হাসপাতাল অনেক দূরে হওয়ায় দল থেকেই তৈরি হয়েছে সহজ স্বাস্থ্য সহায়তার দল—যারা সাথে গিয়ে ডাক্তার দেখাতে সাহায্য করে।',
      'শীতের দিনে সবাই মিলে মশলা গুঁড়ো করা, উলের কাজ আর স্থানীয় হাটে নিজেদের তৈরি জিনিস বিক্রির কাজ করে।',
      'আড্ডায় কথা চলে বাংলা, সাদরি আর নেপালি ভাষায়—যাতে নিজের মনের কথা বলতে কারো অনুবাদের দরকার না পড়ে।',
      'চা বাগানের এক তরুণ বন্ধুকে ঘরছাড়া করার চেষ্টা হলে দুপুরের আগেই বারোজন বন্ধু গিয়ে বড়দের সাথে শান্তভাবে কথা বলে সমাধান করেছে।',
      'দুটি ওয়াটারপ্রুফ ট্রাঙ্কে রয়েছে দলের ছোট্ট লাইব্রেরি—পড়ার বই, কবিতা আর রঙিন ছবির ম্যাগাজিন।',
      'প্রতি বসন্তের মিলনে উঠোনের আগুনের চারপাশে বসে ডুয়ার্স আর সমতলের গান মিলেমিশে যায় তারার নিচে।',
      'উত্তরের মাটিতে এই রংধনু দেখিয়ে দিয়েছে—পাহাড় বা দূরত্ব কখনো ভালোবাসার সেতু ভাঙতে পারে না।',
    ],
  },
  'prothom-aalo': {
    headlineEn: 'Morning Study Circles on the Red Earth of Bankura',
    headlineBn: 'বাঁকুড়ার রাঢ় মাটিতে ভোরের পড়ার আসর ও প্রথম আলো',
    linesEn: [
      'Before summer heat rises across Bankura’s red laterite paths, Prothom Aalo unlocks a shaded verandah lined with woven mats.',
      'Started by a first-generation graduate who refused to let younger trans students drop out, the collective treats education as shared shelter.',
      'Every morning at seven, ten learners gather with notebooks—practising spoken English, scholarship essays, and computer basics on two donated laptops.',
      'Parents who once feared their child had no respectable future quietly visit the verandah to watch mock interviews and art classes.',
      'Beyond books, Prothom Aalo links members with terracotta artisans and eco-tourism collectives to build dignified local livelihoods.',
      'One member who feared entering any bank now helps village women and queer youth open zero-balance accounts with total ease.',
      'When power cuts hit during exam week, everyone reads aloud beneath rechargeable solar lanterns kept specifically for study nights.',
      'Each month closes with an open-mic letter session where members read notes written to their younger selves without shame.',
      'Three students from this small Bankura verandah now study nursing, law, and design—sending back guides for the next batch.',
      'On Bankura’s quiet red earth, Prothom Aalo shines softly as a promise that morning always finds a way through.',
    ],
    linesBn: [
      'বাঁকুড়ার লাল মাটিতে দুপুরের রোদ চড়ার আগেই একটা ছায়াঘেরা বারান্দায় মাদুর পেতে বসে প্রথম আলোর পড়ার আসর।',
      'প্রথম প্রজন্মের এক গ্র্যাজুয়েট বন্ধু ঠিক করেছিলেন, তার মতো আর কাউকে যেন ভয় পেয়ে পড়াশোনা ছাড়তে না হয়।',
      'সকাল সাতটায় দশ-বারোজন বন্ধু খাতা নিয়ে বসে—ইংরেজি বলা, বৃত্তির ফর্ম লেখা আর পুরনো ল্যাপটপে কম্পিউটার শেখা চলে।',
      'যে বাবা-মায়েরা একসময় সন্তানের ভবিষ্যৎ নিয়ে ভয়ে থাকতেন, তারাও এখন বারান্দায় এসে ছেলেমেয়েদের শেখা দেখেন।',
      'পড়াশোনার পাশাপাশি দলের সদস্যরা স্থানীয় টেরাকোটা শিল্পী আর হাতের কাজের দলের সাথে জুড়ে গিয়ে কাজের সুযোগ তৈরি করছে।',
      'একজন বন্ধু যে নিজে ব্যাঙ্কে ঢুকতে ভয় পেত, আজ সে-ই গ্রামের মানুষ ও বন্ধুদের ব্যাঙ্ক অ্যাকাউন্ট খুলতে সাহায্য করে।',
      'পরীক্ষার আগে লোডশেডিং হলে সৌর লণ্ঠনের আলোয় গোল হয়ে বসে চলে একসাথে জোরে জোরে পড়া।',
      'মাসের শেষে নিজেদের ছোটবেলার কাছে খোলা চিঠি পড়ার আড্ডায় সবার মন হালকা হয়, লজ্জা কাটে।',
      'এই ছোট বারান্দা থেকে পড়াশোনা করে এখন তিনজন বন্ধু নার্সিং, আইন আর ডিজাইন নিয়ে পড়ছে—আর ছোটদের গাইড পাঠাচ্ছে।',
      'বাঁকুড়ার লাল মাটির বুকে প্রথম আলো আজ সবার কাছেই ভরসার নাম—অন্ধকার পেরিয়ে সকাল ঠিকই আসে।',
    ],
  },
  swapnapuran: {
    headlineEn: 'Woven Dreams, Chhau Rhythms & Craft Guilds in Purulia',
    headlineBn: 'পুরুলিয়ার ছৌয়ের তাল, হাতের কাজ আর স্বপ্নপূরণের গল্প',
    linesEn: [
      'Beneath Purulia’s wide palash-lit sky, Swapnapuran grew out of five friends determined to turn hidden artistry into steady pride.',
      'For decades, rural queer folk performers carried local festivals on their shoulders while being pushed aside once the stage lights faded.',
      'Swapnapuran created a member-run craft and performance guild—painting masks, weaving palash-dyed scarves, and setting fair performance fees.',
      'Half of every guild order feeds a shared health and emergency fund tucked safely inside the collective’s ledger.',
      'Younger members learn traditional storytelling alongside digital skills so village makers can sell crafts without middlemen taking half.',
      'Every full moon, artists from three neighbouring blocks gather to mend costumes, share herbal remedies, and check on isolated elders.',
      'Last autumn, a local school invited Swapnapuran’s team to teach papier-mâché craft to forty children—with warm tea served to all.',
      'What moved members most was not the applause alone, but walking down the village market beside families with quiet confidence.',
      'Even members who travel to cities for seasonal jobs return here during festivals knowing their circle waits unbroken.',
      'Across Purulia, Swapnapuran proves that dreams kept alive in rural courtyards can colour an entire sky.',
    ],
    linesBn: [
      'পুরুলিয়ার পলাশ রাঙা আকাশের নিচে পাঁচজন শিল্পী বন্ধু মিলে শুরু করেছিলেন স্বপ্নপূরণ—নিজেদের শিল্পকে সম্মানের জীবিকা করার আশায়।',
      'বহুদিন ধরে গ্রামের লোকউৎসবে কুইয়ার ও ট্রান্স শিল্পীরা প্রাণ ঢেলে দিলেও, মেলা ভাঙলে তাদের কথাই কেউ মনে রাখত না।',
      'স্বপ্নপূরণ তাই তৈরি করল নিজেদের হাতের কাজের দল—মুখোশ আঁকা, পলাশ রঙে ওড়না রাঙানো আর ন্যায্য পারিশ্রমিক ঠিক করা।',
      'প্রতিটি কাজের আয়ের একটা অংশ জমা থাকে দলের যৌথ স্বাস্থ্য ও বিপদ-আপদের তহবিলে।',
      'দলের নতুন বন্ধুরা পুরনো লোকগল্পের পাশাপাশি ফোনে ছবি তুলে সরাসরি ক্রেতাদের কাছে কাজ পৌঁছে দেওয়ার কৌশল শেখে।',
      'প্রতি পূর্ণিমায় আশেপাশের তিনটি ব্লকের বন্ধুরা একসাথে বসে সাজপোশাক মেরামত করে আর বড়দের খোঁজখবর নেয়।',
      'গত শরতে এলাকার একটি স্কুল স্বপ্নপূরণের শিল্পীদের ডেকেছিল চল্লিশজন বাচ্চাকে কাগজের মুখোশ গড়া শেখানোর জন্য।',
      'সেদিন হাততালির চেয়েও বড় পাওয়া ছিল—গ্রামের হাটে সবার পরিবারের সাথে মাথা উঁচু করে পাশাপাশি হাঁটা।',
      'কাজের প্রয়োজনে যারা শহরে যান, উৎসবের দিনে তারাও ঠিক ফিরে আসেন—কারণ জানেন এই বৃত্ত কখনো ভাঙে না।',
      'পুরুলিয়ার মাটিতে স্বপ্নপূরণ দেখিয়ে দিয়েছে—গ্রামের উঠোনে লালিত স্বপ্নই একদিন পুরো আকাশ রাঙিয়ে দেয়।',
    ],
  },
};

export function getThemeFilteredStory(
  themeId: StoryThemeId,
  collectiveId: CollectiveId,
  lang: 'en' | 'bn'
): {
  headline: string;
  themeTitle: string;
  lines: string[];
} {
  const base = COLLECTIVE_STORIES[collectiveId];
  const theme = STORY_THEMES.find((t) => t.id === themeId) ?? STORY_THEMES[0];

  if (lang === 'bn') {
    return {
      headline: base.headlineBn,
      themeTitle: `${theme.numBn} · ${theme.titleBn}`,
      lines: base.linesBn,
    };
  }

  return {
    headline: base.headlineEn,
    themeTitle: `${theme.numEn} · ${theme.titleEn}`,
    lines: base.linesEn,
  };
}
