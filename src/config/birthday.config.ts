/**
 * ============================================================================
 * WISHLINK EVENTS — BIRTHDAY PARTY DIGITAL INVITATION CONFIG
 * Project ID: WLE-2026-0001 (Luxury Rose-Gold & Midnight Velvet Edition)
 *
 * All photography lives in /public/images/ — swap any image or text here to
 * customize for a paying client in minutes.
 * ============================================================================
 */

export interface MemoryItem {
  id: string;
  dateMy: string;
  dateEn: string;
  titleMy: string;
  titleEn: string;
  captionMy: string;
  imageUrl: string;
  palette: string;
  tag: string;
}

export interface WishItem {
  id: string;
  sender: string;
  role: string;
  message: string;
  timestamp: string;
}

export interface ScheduleSlot {
  time: string;
  titleMy: string;
  titleEn: string;
  descMy: string;
}

export interface DressSwatch {
  name: string;
  hex: string;
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const BIRTHDAY_CONFIG = {
  // Set to `false` before delivering to a real paying client
  isShowcaseDemo: true,
  showcaseNoticeMy:
    'WishLink Events ၏ Luxury Birthday Party Invitation Showcase ဖြစ်ပါသည် — မည်သည့် Creator နှင့်မျှ တရားဝင်သက်ဆိုင်ခြင်းမရှိပါ။',
  showcaseNoticeEn: 'Luxury Birthday Party Invitation Showcase by WishLink Events',

  // Celebrant Profile
  monogram: 'SMN',
  nameMy: 'ဆုမြတ်နိုး',
  nameEn: 'Su Myat Noe',
  handle: '@sumyatnoe.velvet24',
  ageOrMilestoneEn: 'THE VELVET ROSE • 24TH BIRTHDAY SOIREE',
  birthdayDateDisplayMy: 'စနေနေ့၊ ဒီဇင်ဘာ ၂၆၊ ၂၀၂၆',
  birthdayDateDisplayEn: 'Saturday, December 26, 2026',
  targetIsoDate: '2026-12-26T12:00:00Z', // 2026-12-26 6:30 PM MMT (+06:30)
  avatarImageUrl: `${BASE}/images/hero-portrait.jpg`,

  // Envelope Intro Gate
  intro: {
    badgeEn: 'YOU ARE CORDIALLY INVITED',
    titleMy: '၂၄ နှစ်ပြည့် မွေးနေ့ညစာစားပွဲ ဖိတ်စာ',
    subtitleMy:
      'အထူးဖိတ်ကြားထားသော ဧည့်သည်တော်များအတွက် — ဖိတ်စာဖွင့်ကြည့်ရန် Rose-Gold တံဆိပ်လေးကို ထိနှိပ်ပါ',
    buttonMy: 'ဖိတ်စာ ဖွင့်ကြည့်မည်',
    buttonEn: 'Unseal Invitation',
  },

  // Hero Section
  hero: {
    eyebrowEn: 'PRIVATE ROOFTOP BIRTHDAY INVITATION',
    greetingMy: 'ပျော်ရွှင်ဖွယ် ၂၄ နှစ်ပြည့် မွေးနေ့ပါတီ ဖိတ်ကြားလွှာ',
    taglineMy:
      'ကြယ်စင်တွေအောက်က Rooftop ညချမ်းလေးမှာ ဂီတသံစဉ်၊ ညစာစားပွဲနဲ့ အမှတ်တရအခိုက်အတန့်တွေကို အတူတူ မျှဝေဖို့ လှိုက်လှဲစွာ ဖိတ်ကြားအပ်ပါတယ်။',
    fireworkBtnMy: 'မီးရှူးမီးပန်းများ ပစ်ဖောက်မည် 🎆',
    fireworkBtnEn: 'Launch Fireworks',
  },

  // Real Birthday Party Event & Venue Details
  party: {
    venueNameMy: 'Skyline Velvet Rooftop Lounge (၁၈ ထပ်)',
    venueNameEn: 'Skyline Velvet Rooftop Lounge • Level 18',
    venueImageUrl: `${BASE}/images/venue-rooftop.jpg`,
    dateMy: 'စနေနေ့၊ ဒီဇင်ဘာ ၂၆၊ ၂၀၂၆',
    dateEn: 'SAT, DEC 26, 2026',
    timeMy: 'ညနေ ၆:၃၀ နာရီ မှ ည ၁၀:၃၀ နာရီ အထိ',
    timeEn: '6:30 PM – 10:30 PM MMT',
    addressMy: 'အမှတ် ၈၈၊ ကမ္ဘာအေးဘုရားလမ်း၊ ဗဟန်းမြို့နယ်၊ ရန်ကုန်မြို့',
    addressEn: 'No. 88, Kabar Aye Pagoda Road, Bahan Township, Yangon',
    parkingNoteMy: 'VIP Valet Car Parking အခမဲ့ စီစဉ်ပေးထားပါသည် • ညနေ ၆:၁၅ မှစတင်ဝင်ရောက်နိုင်ပါသည်။',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kabar+Aye+Pagoda+Road+Bahan+Township+Yangon',
    googleCalendarUrl:
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Su+Myat+Noe+24th+Velvet+Rose+Birthday+Party&dates=20261226T120000Z/20261226T160000Z&details=You+are+invited+to+Su+Myat+Noe%27s+24th+Birthday+Rooftop+Soiree.+Dress+Code%3A+Midnight+Black%2C+Blush+Rose+%26+Champagne+Gold.&location=Skyline+Velvet+Rooftop+Lounge%2C+Kabar+Aye+Pagoda+Road%2C+Bahan+Township%2C+Yangon',
    dressCodeEn: 'Formal Evening Chic • Black, Rose-Gold & Champagne',
    dressCodeMy:
      'ညနေခင်း ဖက်ရှင်ဝတ်စုံ (အနက်ရောင်၊ ပန်းရောင်ဖျော့၊ Rose-Gold သို့မဟုတ် Champagne Gold အရောင်များ ဝတ်ဆင်လာပေးပါရန်)',
    dressSwatches: [
      { name: 'Midnight Black', hex: '#140c1a' },
      { name: 'Rose Gold', hex: '#e5a49b' },
      { name: 'Champagne', hex: '#f6e0b5' },
      { name: 'Velvet Wine', hex: '#7e2948' },
    ] as DressSwatch[],
    schedule: [
      {
        time: '6:30 PM',
        titleMy: 'Red Carpet ကြိုဆိုပွဲနှင့် Welcome Cocktails',
        titleEn: 'Red Carpet Arrival & Sparkler Welcome',
        descMy: 'Photo Booth အမှတ်တရဓာတ်ပုံရိုက်ကူးခြင်းနှင့် Signature Rose Mocktail / Cocktail များဖြင့် ဧည့်ခံကြိုဆိုပါမည်။',
      },
      {
        time: '7:15 PM',
        titleMy: 'ဖယောင်းတိုင်အလင်းရောင်အောက် Rooftop ညစာစားပွဲ',
        titleEn: 'Candlelit Rooftop Gourmet Dinner',
        descMy: 'ရန်ကုန်ညရှုခင်းကို ခံစားရင်း 4-Course Western & Asian Fusion ညစာစားပွဲကို Acoustic ဂီတဖြင့် သုံးဆောင်ပါမည်။',
      },
      {
        time: '8:15 PM',
        titleMy: '၃ ထပ် Rose-Gold မွေးနေ့ကိတ်ခွဲခြင်းနှင့် မီးရှူးမီးပန်း',
        titleEn: 'Grand Birthday Cake Cutting & Toast',
        descMy: 'မွေးနေ့သီချင်း အတူတူသီဆိုပြီး ဖယောင်းတိုင်မှုတ်ခြင်း၊ Champagne Tower ဖွင့်လှစ်ခြင်း အစီအစဉ်။',
      },
      {
        time: '9:00 PM',
        titleMy: 'Live Acoustic ဖျော်ဖြေမှုနှင့် Lucky Draw အစီအစဉ်',
        titleEn: 'Live Music, Fan Tribute & Lucky Draw',
        descMy: 'အထူးဧည့်သည်တော်များအတွက် အမှတ်တရလက်ဆောင် Lucky Draw နှင့် TikTok Live နှုတ်ဆက်အစီအစဉ်။',
      },
      {
        time: '9:45 PM',
        titleMy: 'Rooftop DJ Afterparty နှင့် ညချမ်းအမှတ်တရ',
        titleEn: 'Starlight Rooftop DJ Afterparty',
        descMy: 'Sparkler မီးပန်းများဖြင့် အုပ်စုလိုက် ဓာတ်ပုံရိုက်ကူးပြီး ပျော်ရွှင်စွာ ပိတ်သိမ်းပါမည်။',
      },
    ] as ScheduleSlot[],
  },

  // Interactive Birthday Cake Section
  cake: {
    eyebrowEn: 'MAKE A BIRTHDAY WISH',
    titleMy: 'မွေးနေ့ဆုတောင်းပြီး ဖယောင်းတိုင်များကို မှုတ်လိုက်ပါ',
    instructionMy: 'မီးတောက်လေးတစ်ခုချင်းစီကို ထိနှိပ်ပြီး ဖယောင်းတိုင် (၅) တိုင်လုံးကို ငြှိမ်းလိုက်ပါ',
    blowAllBtnMy: 'ဖယောင်းတိုင်အားလုံး တစ်ခါတည်းမှုတ်မည်',
    unlockedTitleMy: 'မွေးနေ့ဆုတောင်းအားလုံး ပြည့်ဝပါစေ ✨',
    unlockedMessageMy:
      'ဒီနှစ်သစ် မွေးနေ့ကစပြီး စိတ်ကူးထားသမျှ အိပ်မက်တိုင်း အမှန်တကယ်ဖြစ်မြောက်ပြီး ချစ်ခင်သူများနဲ့အတူ ပိုမိုတောက်ပနိုင်ပါစေ။',
    relightBtnMy: 'ဖယောင်းတိုင် ပြန်ထွန်းမည်',
    realCakeImageUrl: `${BASE}/images/memory-cake.jpg`,
  },

  // Heartfelt Birthday Letter
  letter: {
    eyebrowEn: 'A PERSONAL INVITATION NOTE',
    titleMy: 'မွေးနေ့ရှင်၏ ဖိတ်ကြားစာလွှာ',
    salutationMy: 'ချစ်ခင်လေးစားရပါသော မိတ်ဆွေ၊ သူငယ်ချင်းများနှင့် ချစ်ရသူများသို့ —',
    paragraphsMy: [
      'ကျွန်မ၏ အသက် ၂၄ နှစ်ပြည့် မွေးနေ့အထိမ်းအမှတ် ညစာစားပွဲလေးသို့ အတူတူပါဝင်ဆင်နွှဲပေးဖို့ နှလုံးသားထဲကနေ လှိုက်လှိုက်လှဲလှဲ ဖိတ်ကြားအပ်ပါတယ်။',
      'တစ်နှစ်တာလုံး ဘေးနားမှာ အမြဲအားပေးကူညီပေးခဲ့ကြတဲ့ သူငယ်ချင်းတွေ၊ မိသားစုဝင်တွေနဲ့ ချစ်ခင်ရသူအားလုံးကို ကျေးဇူးတင်စကားပြောရင်း ပျော်ရွှင်စရာ ညချမ်းလေးတစ်ခု ဖန်တီးချင်ပါတယ်။',
      'လက်ဆောင်ထက် သင်တို့ရဲ့ တက်ရောက်မှုနဲ့ အပြုံးတွေက ကျွန်မအတွက် အကောင်းဆုံး မွေးနေ့လက်ဆောင်ပါပဲ။ စနေနေ့ည Rooftop မှာ ဆုံကြမယ်နော်!',
    ],
    closingMy: 'ချစ်ခင်နွေးထွေးစွာဖြင့် —',
    signatureMy: 'ဆုမြတ်နိုး (Su Myat Noe)',
    signatureEn: 'Can’t Wait to Celebrate With You ♥',
  },

  // Photo Memory Gallery (100% Real High-Resolution Photography)
  memories: [
    {
      id: 'm1',
      dateMy: 'ဒီဇင်ဘာ ၂၀၂၆',
      dateEn: 'PORTRAIT',
      titleMy: '၂၄ နှစ်ပြည့် Rose-Gold Studio ဓာတ်ပုံ',
      titleEn: '24th Velvet Editorial',
      captionMy: 'မွေးနေ့အမှတ်တရ အထူးရိုက်ကူးထားသော Champagne Rose-Gold Sparkler Portrait။',
      imageUrl: `${BASE}/images/hero-portrait.jpg`,
      palette: 'from-[#6b2149] via-[#b76e79] to-[#2a1026]',
      tag: 'COVER SHOOT',
    },
    {
      id: 'm2',
      dateMy: 'ဒီဇင်ဘာ ၂၆၊ ၂၀၂၆',
      dateEn: 'VENUE',
      titleMy: 'Skyline Velvet Rooftop ညစာစားပွဲခန်းမ',
      titleEn: 'Rooftop Banquet Setting',
      captionMy: 'ဖယောင်းတိုင်အလင်းရောင်နဲ့ နှင်းဆီပန်းများအလှဆင်ထားသော ၁၈ ထပ် Rooftop ညစာစားပွဲ။',
      imageUrl: `${BASE}/images/venue-rooftop.jpg`,
      palette: 'from-[#854d0e] via-[#d4956a] to-[#3b1528]',
      tag: 'ROOFTOP VENUE',
    },
    {
      id: 'm3',
      dateMy: 'ည ၈:၁၅ နာရီ',
      dateEn: 'BESPOKE CAKE',
      titleMy: '၃ ထပ် Rose-Gold & Macaron မွေးနေ့ကိတ်',
      titleEn: 'Artisan Velvet Birthday Cake',
      captionMy: 'ရွှေပြားအလှဆင်မှု၊ ပြင်သစ် Macaron နှင့် နှင်းဆီပန်းများဖြင့် အထူးမှာယူထားသော ကိတ်မုန့်။',
      imageUrl: `${BASE}/images/memory-cake.jpg`,
      palette: 'from-[#9f1239] via-[#e11d48] to-[#451a03]',
      tag: 'SIGNATURE CAKE',
    },
    {
      id: 'm4',
      dateMy: 'ည ၈:၃၀ နာရီ',
      dateEn: 'CHAMPAGNE TOAST',
      titleMy: 'Champagne Tower နှင့် ဂုဏ်ပြုညချမ်း',
      titleEn: 'Golden Champagne Tower',
      captionMy: 'ရွှေရောင်မီးဆိုင်းများအောက်မှာ ၂၄ နှစ်ပြည့် အောင်ပွဲခံ ခွက်ချင်းတိုက် ဂုဏ်ပြုမည့်အခိုက်အတန့်။',
      imageUrl: `${BASE}/images/memory-gala.jpg`,
      palette: 'from-[#78350f] via-[#d97706] to-[#1e1b4b]',
      tag: 'GALA TOAST',
    },
    {
      id: 'm5',
      dateMy: 'နိုဝင်ဘာ ၂၀၂၆',
      dateEn: 'GOLDEN HOUR',
      titleMy: 'နေဝင်ချိန် နှင်းဆီပန်းစည်း အမှတ်တရ',
      titleEn: 'Sunset Terrace Roses',
      captionMy: 'နွေးထွေးသော Golden Hour အလင်းတန်းလေးနဲ့ မှတ်တမ်းတင်ထားသော နေ့လယ်ခင်းအမှတ်တရ။',
      imageUrl: `${BASE}/images/memory-portrait.jpg`,
      palette: 'from-[#4c1d95] via-[#a855f7] to-[#be185d]',
      tag: 'GOLDEN HOUR',
    },
    {
      id: 'm6',
      dateMy: 'ည ၉:၄၅ နာရီ',
      dateEn: 'AFTERPARTY',
      titleMy: 'သူငယ်ချင်းများနှင့် Sparkler ညချမ်း',
      titleEn: 'Starlight Friends Toast',
      captionMy: 'ချစ်ခင်ရသူအားလုံးနဲ့အတူ ကြယ်ရောင်အောက်မှာ ခွက်ချင်းတိုက် ဆင်နွှဲမည့် ညချမ်း။',
      imageUrl: `${BASE}/images/memory-friends.jpg`,
      palette: 'from-[#831843] via-[#f472b6] to-[#312e81]',
      tag: 'FRIENDS NIGHT',
    },
  ] as MemoryItem[],

  // Interactive Tap-3-Times Surprise Gift Box
  gift: {
    eyebrowEn: 'EXCLUSIVE GUEST PERK',
    titleMy: 'ဧည့်သည်တော်များအတွက် အထူး Surprise လက်ဆောင်',
    subtitleMy: 'လက်ဆောင်ဘူးလေးကို (၃) ကြိမ် ထိနှိပ်ပြီး ပါတီအတွက် အထူးအစီအစဉ်ကို ဖွင့်ကြည့်ပါ',
    revealBadgeEn: 'VIP GUEST SURPRISE UNLOCKED',
    revealTitleMy: 'Instant Polaroid Portrait & Luxury Rose Favor Box 🎁',
    revealBodyMy:
      'တက်ရောက်လာသော ဧည့်သည်တော်တိုင်းအတွက် Red Carpet တွင် Professional Polaroid ဓာတ်ပုံအမှတ်တရနှင့် Rose-Gold Candle Favor Box တစ်ဘူးစီ လက်ဆောင်ပေးအပ်ပါမည်!',
    voucherCode: 'VELVET-ROSE-VIP-24',
  },

  // Initial Fan & Friends Wishes
  initialWishes: [
    {
      id: 'w1',
      sender: 'May Thu Aung',
      role: 'Best Friend',
      message: 'Happy 24th Birthday ဆုလေးရေ! စနေနေ့ည Rooftop မှာ Rose-Gold ဝတ်ပြီး အပြည့်အဝ လာကဲမယ်နော် ♥🥂',
      timestamp: '10 mins ago',
    },
    {
      id: 'w2',
      sender: 'Ko Min Khant',
      role: 'University Squad',
      message: 'ပျော်ရွှင်ဖွယ် မွေးနေ့ဖြစ်ပါစေ! ဒီနှစ်ထဲမှာ အောင်မြင်မှုတွေ အများကြီးပိုင်ဆိုင်နိုင်ပါစေ။ RSVP တင်ပြီးပြီနော်!',
      timestamp: '1 hour ago',
    },
    {
      id: 'w3',
      sender: 'Hnin Wai & Friends',
      role: 'VIP Guests',
      message: 'Invitation website လေးက အရမ်းလှပြီး cool ဖြစ်နေတယ်! Can’t wait for the champagne tower & cake cutting ✨',
      timestamp: 'Today',
    },
  ] as WishItem[],
};
