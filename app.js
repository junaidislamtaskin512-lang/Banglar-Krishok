// ==========================================
// 1. FIREBASE CONFIGURATION & INITIALIZATION
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyBCEHw6x5M_pEvysuBMQJTwNmLRmzIkri0",
  authDomain: "banglar-krishok-5a212.firebaseapp.com",
  databaseURL: "https://banglar-krishok-5a212-default-rtdb.firebaseio.com",
  projectId: "banglar-krishok-5a212",
  storageBucket: "banglar-krishok-5a212.firebasestorage.app",
  messagingSenderId: "515567638382",
  appId: "1:515567638382:web:9cb4010975c1a4b8cdd37f",
  measurementId: "G-NM4Z9VBQKC"
};

let db = null;
try {
  if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length === 0) {
    firebase.initializeApp(firebaseConfig);
  }
  if (typeof firebase !== "undefined" && typeof firebase.database === "function") {
    db = firebase.database();
  }
} catch (err) {
  console.warn("Firebase init notice:", err);
}

// ==========================================
// 2. BANGLADESH 8 DIVISIONS & 64 DISTRICTS
// ==========================================
const BD_LOCATIONS = {
  "Dhaka": {
    bn: "ঢাকা",
    lat: 23.8103,
    lon: 90.4125,
    districts: [
      { en: "Dhaka", bn: "ঢাকা", lat: 23.8103, lon: 90.4125 },
      { en: "Faridpur", bn: "ফরিদপুর", lat: 23.6078, lon: 89.8429 },
      { en: "Gazipur", bn: "গাজীপুর", lat: 23.9999, lon: 90.4203 },
      { en: "Gopalganj", bn: "গোপালগঞ্জ", lat: 23.0050, lon: 89.8266 },
      { en: "Kishoreganj", bn: "কিশোরগঞ্জ", lat: 24.4260, lon: 90.7829 },
      { en: "Madaripur", bn: "মাদারীপুর", lat: 23.1641, lon: 90.1896 },
      { en: "Manikganj", bn: "মানিকগঞ্জ", lat: 23.8617, lon: 90.0003 },
      { en: "Munshiganj", bn: "মুন্সীগঞ্জ", lat: 23.5422, lon: 90.5305 },
      { en: "Narayanganj", bn: "নারায়ণগঞ্জ", lat: 23.6238, lon: 90.5000 },
      { en: "Narsingdi", bn: "নরসিংদী", lat: 23.9322, lon: 90.7154 },
      { en: "Rajbari", bn: "রাজবাড়ী", lat: 23.7151, lon: 89.5875 },
      { en: "Shariatpur", bn: "শরীয়তপুর", lat: 23.2423, lon: 90.4348 },
      { en: "Tangail", bn: "টাঙ্গাইল", lat: 24.2513, lon: 89.9167 }
    ]
  },
  "Chattogram": {
    bn: "চট্টগ্রাম",
    lat: 22.3569,
    lon: 91.7832,
    districts: [
      { en: "Chattogram", bn: "চট্টগ্রাম", lat: 22.3569, lon: 91.7832 },
      { en: "Bandarban", bn: "বান্দরবান", lat: 22.1953, lon: 92.2184 },
      { en: "Brahmanbaria", bn: "ব্রাহ্মণবাড়িয়া", lat: 23.9571, lon: 91.1119 },
      { en: "Chandpur", bn: "চাঁদপুর", lat: 23.2333, lon: 90.6712 },
      { en: "Cox's Bazar", bn: "কক্সবাজার", lat: 21.4272, lon: 92.0058 },
      { en: "Cumilla", bn: "কুমিল্লা", lat: 23.4607, lon: 91.1809 },
      { en: "Feni", bn: "ফেনী", lat: 23.0159, lon: 91.3976 },
      { en: "Khagrachhari", bn: "খাগড়াছড়ি", lat: 23.1193, lon: 91.9847 },
      { en: "Lakshmipur", bn: "লক্ষ্মীপুর", lat: 22.9447, lon: 90.8282 },
      { en: "Noakhali", bn: "নোয়াখালী", lat: 22.8696, lon: 91.0995 },
      { en: "Rangamati", bn: "রাঙ্গামাটি", lat: 22.7324, lon: 92.2985 }
    ]
  },
  "Rajshahi": {
    bn: "রাজশাহী",
    lat: 24.3745,
    lon: 88.6042,
    districts: [
      { en: "Rajshahi", bn: "রাজশাহী", lat: 24.3745, lon: 88.6042 },
      { en: "Bogura", bn: "বগুড়া", lat: 24.8465, lon: 89.3773 },
      { en: "Chapainawabganj", bn: "চাঁপাইনবাবগঞ্জ", lat: 24.5965, lon: 88.2775 },
      { en: "Joypurhat", bn: "জয়পুরহাট", lat: 25.0968, lon: 89.0227 },
      { en: "Naogaon", bn: "নওগাঁ", lat: 24.7936, lon: 88.9318 },
      { en: "Natore", bn: "নাটোর", lat: 24.4206, lon: 89.0003 },
      { en: "Pabna", bn: "পাবনা", lat: 24.0064, lon: 89.2372 },
      { en: "Sirajganj", bn: "সিরাজগঞ্জ", lat: 24.4534, lon: 89.7008 }
    ]
  },
  "Khulna": {
    bn: "খুলনা",
    lat: 22.8456,
    lon: 89.5403,
    districts: [
      { en: "Khulna", bn: "খুলনা", lat: 22.8456, lon: 89.5403 },
      { en: "Bagerhat", bn: "বাগেরহাট", lat: 22.6516, lon: 89.7859 },
      { en: "Chuadanga", bn: "চুয়াডাঙ্গা", lat: 23.6402, lon: 88.8418 },
      { en: "Jashore", bn: "যশোর", lat: 23.1664, lon: 89.2081 },
      { en: "Jhenaidah", bn: "ঝিনাইদহ", lat: 23.5450, lon: 89.1726 },
      { en: "Kushtia", bn: "কুষ্টিয়া", lat: 23.9013, lon: 89.1205 },
      { en: "Magura", bn: "মাগুরা", lat: 23.4873, lon: 89.4199 },
      { en: "Meherpur", bn: "মেহেরপুর", lat: 23.7622, lon: 88.6318 },
      { en: "Narail", bn: "নড়াইল", lat: 23.1725, lon: 89.5127 },
      { en: "Satkhira", bn: "সাতক্ষীরা", lat: 22.7185, lon: 89.0705 }
    ]
  },
  "Sylhet": {
    bn: "সিলেট",
    lat: 24.8949,
    lon: 91.8687,
    districts: [
      { en: "Sylhet", bn: "সিলেট", lat: 24.8949, lon: 91.8687 },
      { en: "Habiganj", bn: "হবিগঞ্জ", lat: 24.3749, lon: 91.4155 },
      { en: "Moulvibazar", bn: "মৌলভীবাজার", lat: 24.4829, lon: 91.7666 },
      { en: "Sunamganj", bn: "সুনামগঞ্জ", lat: 25.0658, lon: 91.3950 }
    ]
  },
  "Rangpur": {
    bn: "রংপুর",
    lat: 25.7439,
    lon: 89.2752,
    districts: [
      { en: "Rangpur", bn: "রংপুর", lat: 25.7439, lon: 89.2752 },
      { en: "Dinajpur", bn: "দিনাজপুর", lat: 25.6217, lon: 88.6355 },
      { en: "Gaibandha", bn: "গাইবান্ধা", lat: 25.3288, lon: 89.5281 },
      { en: "Kurigram", bn: "কুড়িগ্রাম", lat: 25.8054, lon: 89.6362 },
      { en: "Lalmonirhat", bn: "লালমনিরহাট", lat: 25.9923, lon: 89.2847 },
      { en: "Nilphamari", bn: "নীলফামারী", lat: 25.9318, lon: 88.8560 },
      { en: "Panchagarh", bn: "পঞ্চগড়", lat: 26.3411, lon: 88.5542 },
      { en: "Thakurgaon", bn: "ঠাকুরগাঁও", lat: 26.0337, lon: 88.4617 }
    ]
  },
  "Barishal": {
    bn: "বরিশাল",
    lat: 22.7010,
    lon: 90.3535,
    districts: [
      { en: "Barishal", bn: "বরিশাল", lat: 22.7010, lon: 90.3535 },
      { en: "Barguna", bn: "বরগুনা", lat: 22.1591, lon: 90.1264 },
      { en: "Bhola", bn: "ভোলা", lat: 22.6859, lon: 90.6482 },
      { en: "Jhalokathi", bn: "ঝালকাঠি", lat: 22.6406, lon: 90.1987 },
      { en: "Patuakhali", bn: "পটুয়াখালী", lat: 22.3596, lon: 90.3298 },
      { en: "Pirojpur", bn: "পিরোজপুর", lat: 22.5841, lon: 89.9720 }
    ]
  },
  "Mymensingh": {
    bn: "ময়মনসিংহ",
    lat: 24.7471,
    lon: 90.4203,
    districts: [
      { en: "Mymensingh", bn: "ময়মনসিংহ", lat: 24.7471, lon: 90.4203 },
      { en: "Jamalpur", bn: "জামালপুর", lat: 24.9375, lon: 89.9378 },
      { en: "Netrokona", bn: "নেত্রকোণা", lat: 24.8709, lon: 90.7279 },
      { en: "Sherpur", bn: "শেরপুর", lat: 25.0205, lon: 90.0153 }
    ]
  }
};

const POPULAR_SUBLOCATIONS = [
  "মিরপুর ১, ঢাকা", "সাভার, ঢাকা", "ধামরাই, ঢাকা", "কেরানীগঞ্জ, ঢাকা", "গাজীপুর সদর, গাজীপুর",
  "শ্রীপুর, গাজীপুর", "নরসিংদী সদর, নরসিংদী", "টাঙ্গাইল সদর, টাঙ্গাইল", "কিশোরগঞ্জ সদর, কিশোরগঞ্জ",
  "বগুড়া সদর, বগুড়া", "শাজাহানপুর, বগুড়া", "পবা, রাজশাহী", "গোদাগাড়ী, রাজশাহী", "নাটোর সদর, নাটোর",
  "পাবনা সদর, পাবনা", "সিরাজগঞ্জ সদর, সিরাজগঞ্জ", "নওগাঁ সদর, নওগাঁ", "যশোর সদর, যশোর",
  "সাতক্ষীরা সদর, সাতক্ষীরা", "কুষ্টিয়া সদর, কুষ্টিয়া", "খুলনা সদর, খুলনা", "বাগেরহাট সদর, বাগেরহাট",
  "রংপুর সদর, রংপুর", "মিঠাপুকুর, রংপুর", "দিনাজপুর সদর, দিনাজপুর", "ঠাকুরগাঁও সদর, ঠাকুরগাঁও",
  "সিলেট সদর, সিলেট", "মৌলভীবাজার সদর, মৌলভীবাজার", "হবিগঞ্জ সদর, হবিগঞ্জ", "সুনামগঞ্জ সদর, সুনামগঞ্জ",
  "কুমিল্লা সদর, কুমিল্লা", "চান্দিনা, কুমিল্লা", "ফেনী সদর, ফেনী", "নোয়াখালী সদর, নোয়াখালী",
  "কক্সবাজার সদর, কক্সবাজার", "চট্টগ্রাম সদর, চট্টগ্রাম", "বরিশাল সদর, বরিশাল", "ভোলা সদর, ভোলা",
  "পটুয়াখালী সদর, পটুয়াখালী", "ময়মনসিংহ সদর, ময়মনসিংহ", "ভালুকা, ময়মনসিংহ", "জামালপুর সদর, জামালপুর"
];

// ==========================================
// 3. AGRICULTURAL & LIVESTOCK KNOWLEDGE BASE
// ==========================================
const AGRICULTURE_GUIDES = [
  {
    id: "rice-boro",
    category: "crops",
    categoryLabel: "ফসল",
    title: "বোরো ধান চাষ (Boro Rice)",
    subtitle: "উচ্চ ফলনশীল (উফশী) ও হাইব্রিড বোরো ধানের পূর্ণাঙ্গ নির্দেশিকা",
    season: "বীজতলা: কার্তিক-অগ্রহায়ণ | রোপণ: পৌষ-মাঘ | কাটা: বৈশাখ-জ্যৈষ্ঠ",
    soilWater: "দোআঁশ বা এঁটেল দোআঁশ মাটি উত্তম। রোপণের পর প্রথম ২-৩ সপ্তাহ ২-৩ সেমি পানি এবং পরবর্তীতে থোড় ও শীষ আসার সময় ৫-৭ সেমি দাঁড়ানো পানি রাখুন; কাটার ১০-১২ দিন আগে পানি শুকিয়ে দিন।",
    nutrition: "বিঘাপ্রতি (৩৩ শতক) গোবর/কম্পোস্ট ৮০০-১০০০ কেজি, ইউরিয়া ৩৫-৪০ কেজি (৩ কিস্তিতে), টিএসপি ১৫-১৮ কেজি, এমওপি ১৬-২০ কেজি, জিপসাম ১২-১৫ কেজি এবং জিংক সালফেট ১.৫ কেজি ব্যবহার করুন।",
    careMedicine: "মাজরা পোকা, বাদামী গাছফড়িং (BPH) ও ব্লাস্ট রোগে নজর রাখুন। আক্রান্ত হলে কৃষি অফিসের পরামর্শ অনুযায়ী অনুমোদিত কার্টাপ/ফিপিনল বা ট্রাইসাইক্লাজল জাতীয় ছত্রাকনাশক ব্যবহার করুন।",
    tips: "চারা রোপণের বয়স ৩০-৪০ দিনের মধ্যে রাখুন এবং সারিবদ্ধভাবে (২০×১৫ সেমি দূরত্বে) রোপণ করলে কুশি বেশি হয়।"
  },
  {
    id: "potato",
    category: "crops",
    categoryLabel: "ফসল",
    title: "আলু চাষ (Potato)",
    subtitle: "রবি মৌসুমে উন্নত জাতের আলু চাষের আধুনিক পদ্ধতি",
    season: "রোপণ: কার্তিক মাসের শেষ থেকে অগ্রহায়ণ | উত্তোলন: মাঘ-ফাল্গুন",
    soilWater: "সুনিষ্কাশিত বেলে-দোআঁশ বা দোআঁশ মাটি সবচেয়ে ভালো। মাটিতে রস কমলে হালকা সেচ দিন; কন্দ গঠনের সময় জলাবদ্ধতা একেবারেই রাখা যাবে না।",
    nutrition: "বিঘাপ্রতি গোবর ১-১.৫ টন, ইউরিয়া ৩০-৩৫ কেজি, টিএসপি ২০-২৫ কেজি, এমওপি ৩০-৩৫ কেজি, জিপসাম ১৫ কেজি ও বোরন ১-১.৫ কেজি প্রয়োগ করুন।",
    careMedicine: "নাবি ধসা (Late Blight) ও কাটুই পোকা বড় ঝুঁকি। কুয়াশাচ্ছন্ন আবহাওয়ায় প্রতিরোধমূলক ম্যানকোজেব বা ফেনামিডন/মেটাল্যাক্সিল জাতীয় ছত্রাকনাশক স্প্রে করুন।",
    tips: "বীজ আলু অঙ্কুরিত করে ৩০-৩৫ গ্রাম ওজনের খণ্ডে কেটে শোধন করে লাগালে চারা দ্রুত গজায়।"
  },
  {
    id: "maize",
    category: "crops",
    categoryLabel: "ফসল",
    title: "ভুট্টা চাষ (Maize)",
    subtitle: "হাইব্রিড ভুট্টা চাষে স্বল্প খরচে অধিক ফলনের কৌশল",
    season: "রবি মৌসুম: কার্তিক-অগ্রহায়ণ | খরিফ: ফাল্গুন-চৈত্র",
    soilWater: "পানি জমে না এমন উর্বর দোআঁশ মাটি। চারা গজানো, হাঁটু সমান উচ্চতা এবং মোচা ও সিল্ক আসার সময় নিয়মিত সেচ দিন।",
    nutrition: "বিঘাপ্রতি জৈব সার ৮০০ কেজি, ইউরিয়া ৬৫-৭৫ কেজি (৩ কিস্তিতে), টিএসপি ২৬-৩০ কেজি, এমওপি ১৬-২০ কেজি, জিপসাম ১৫ কেজি, জিংক ১.৫ কেজি ও বোরন ১ কেজি দিন।",
    careMedicine: "ফল আর্মিওয়ার্ম (Fall Armyworm) ও পাতা ঝলসানো রোগে নিয়মিত ক্ষেত পর্যবেক্ষণ করুন। ফেরোমন ফাঁদ ও সমন্বিত বালাই ব্যবস্থাপনা ব্যবহার করুন।",
    tips: "সারি থেকে সারির দূরত্ব ৬০-৭৫ সেমি এবং গাছ থেকে গাছের দূরত্ব ২০-২৫ সেমি রাখুন।"
  },
  {
    id: "brinjal",
    category: "crops",
    categoryLabel: "ফসল",
    title: "বেগুন চাষ (Brinjal)",
    subtitle: "সারা বছর বা মৌসুমি বেগুন চাষে রোগ-পোকা নিয়ন্ত্রণ ও যত্ন",
    season: "চারা রোপণ: আশ্বিন-কার্তিক ও মাঘ-ফাল্গুন | ফলন: ৬০-৭০ দিন পর থেকে",
    soilWater: "সুনিষ্কাশিত দোআঁশ মাটি। গোড়ায় পানি জমতে না দিয়ে মাটির আর্দ্রতা বুঝে ৭-১০ দিন পরপর হালকা সেচ দিন।",
    nutrition: "বিঘাপ্রতি গোবর ১ টন, ইউরিয়া ২৫-৩০ কেজি, টিএসপি ১৫-২০ কেজি, এমওপি ১৫-২০ কেজি ব্যবহার করুন; ফুল ও ফল ধরার সময় বোরন ও জিংক সহায়ক।",
    careMedicine: "ডগা ও ফল ছিদ্রকারী পোকা এবং ঢলে পড়া (Wilt) রোগের জন্য আক্রান্ত ডগা/গাছ তুলে নষ্ট করুন ও সেক্স ফেরোমন ফাঁদ বসান।",
    tips: "নিয়মিত পরিপক্ব বেগুন তুলে ফেললে নতুন ফুল ও ফলের সংখ্যা দ্রুত বাড়ে।"
  },
  {
    id: "tomato",
    category: "crops",
    categoryLabel: "ফসল",
    title: "টমেটো চাষ (Tomato)",
    subtitle: "শীতকালীন ও গ্রীষ্মকালীন উচ্চফলনশীল টমেটো চাষ",
    season: "চারা রোপণ: কার্তিক-অগ্রহায়ণ | ফল সংগ্রহ: ৭০-৯০ দিন পর",
    soilWater: "সূর্যালোকিত, সুনিষ্কাশিত দোআঁশ মাটি। ফল বড় হওয়ার সময় নিয়মিত পরিমিত সেচ দিন; অতিরিক্ত পানি বা দীর্ঘ খরায় ফল ফাটতে পারে।",
    nutrition: "বিঘাপ্রতি জৈব সার ১ টন, ইউরিয়া ২০-২৫ কেজি, টিএসপি ১৫-১৮ কেজি, এমওপি ১৫-২০ কেজি ও ক্যালসিয়াম/বোরন ব্যবহার করুন।",
    careMedicine: "সাদা মাছি (ভাইরাস বাহক) ও পাতা পচা রোগ দমনে হলুদ আঠালো ফাঁদ ও অনুমোদিত ছত্রাকনাশক/বালাইনাশক ব্যবহার করুন।",
    tips: "গাছ বড় হলে খুঁটি (Staking) ও দড়ি দিয়ে বেঁধে দিলে ফল মাটির সংস্পর্শে এসে পচে না।"
  },
  {
    id: "mustard",
    category: "crops",
    categoryLabel: "ফসল",
    title: "সরিষা চাষ (Mustard)",
    subtitle: "স্বল্পমেয়াদী তেল ফসল সরিষা চাষে বাড়তি লাভের নির্দেশিকা",
    season: "বপন: কার্তিক মাসের মাঝামাঝি থেকে অগ্রহায়ণ | কাটা: মাঘ-ফাল্গুন",
    soilWater: "দোআঁশ বা বেলে-দোআঁশ মাটি উত্তম। ফুল আসার সময় ও শুঁটি গঠনের সময় মাটিতে রস না থাকলে হালকা সেচ দিন।",
    nutrition: "বিঘাপ্রতি গোবর ৭০০-৮০০ কেজি, ইউরিয়া ৩০-৩৫ কেজি, টিএসপি ২০-২২ কেজি, এমওপি ১০-১২ কেজি, জিপসাম ২০ কেজি ও বোরন ১ কেজি দিন।",
    careMedicine: "জাবপোকা (Aphid) ও অল্টারনারিয়া পাতা দাগ রোগে শুঁটির ক্ষতি হতে পারে; সময়মতো ব্যবস্থা নিন।",
    tips: "সরিষা কাটার পর জমিতে বোরো ধান বা ভুট্টা আবাদ করলে শস্যচক্র ভালোভাবে মিলে যায়।"
  },
  {
    id: "mango",
    category: "fruits",
    categoryLabel: "ফল",
    title: "আম চাষ (Mango)",
    subtitle: "আমের মুকুল, গুটি ঝরা রোধ ও বাগানের যত্ন",
    season: "মুকুল: মাঘ-ফাল্গুন | সংগ্রহ: বৈশাখ-আষাঢ় (জাতভেদে শ্রাবণ)",
    soilWater: "উঁচু বা মাঝারি উঁচু দোআঁশ মাটি। মুকুল আসার পর ও গুটি বাঁধার সময় খরা থাকলে হালকা সেচ দিন; বর্ষায় গোড়ায় পানি জমতে দেবেন না।",
    nutrition: "বয়স্ক গাছপ্রতি বছরে ২-৩ কিস্তিতে গোবর ২০-৩০ কেজি, ইউরিয়া ৫০০-১০০০ গ্রাম, টিএসপি ২৫০-৫০০ গ্রাম, এমওপি ২৫০-৫০০ গ্রাম ও বোরন/জিংক প্রয়োগ করুন।",
    careMedicine: "মুকুল অবস্থায় হপার পোকা ও পাউডারি মিলডিউ এবং ফল বড় হলে মাছি পোকা ও অ্যানথ্রাকনোজ রোগের যত্ন নিন।",
    tips: "ফল সংগ্রহের পর শুকনো, রোগাক্রান্ত ও মরা ডাল ছাঁটাই করে বাতাস চলাচলের ব্যবস্থা করুন।"
  },
  {
    id: "banana",
    category: "fruits",
    categoryLabel: "ফল",
    title: "কলা চাষ (Banana)",
    subtitle: "সাগর, সবরি বা চম্পা কলার বাণিজ্যিক বাগান ব্যবস্থাপনা",
    season: "চারা রোপণ: আশ্বিন-কার্তিক ও মাঘ-ফাল্গুন | ছড়া আসে: ৮-১০ মাসে",
    soilWater: "জৈব পদার্থসমৃদ্ধ, পানি জমে না এমন দোআঁশ মাটি। নিয়মিত সেচ ও নিষ্কাশন নালা রাখা জরুরি।",
    nutrition: "গাছপ্রতি গোবর ১০-১৫ কেজি, ইউরিয়া ২০০-২৫০ গ্রাম, টিএসপি ১০০-১৫০ গ্রাম, এমওপি ২০০-২৫০ গ্রাম কয়েক কিস্তিতে প্রয়োগ করুন।",
    careMedicine: "পানামা উইল্ট, সিগাটোকা পাতা দাগ ও বিটল পোকার আক্রমণ হলে আক্রান্ত অংশ পরিষ্কার ও উপযুক্ত ব্যবস্থা নিন।",
    tips: "মূল গাছের পাশে অপ্রয়োজনীয় তেউড় (Sucker) কেটে রেখে ১টি সুস্থ তেউড় রাখলে ছড়া বড় ও ভারী হয়।"
  },
  {
    id: "guava",
    category: "fruits",
    categoryLabel: "ফল",
    title: "পেয়ারা চাষ (Guava)",
    subtitle: "থাই বা দেশি পেয়ারার সারা বছর ফলন ও ব্যাগিং কৌশল",
    season: "চারা রোপণ: বর্ষার শুরু বা শেষ | ফলন: সারা বছর (বিশেষত বর্ষা ও শীত)",
    soilWater: "সব ধরনের দোআঁশ মাটিতে হয়; গোড়ায় দীর্ঘস্থায়ী জলাবদ্ধতা সহ্য করতে পারে না। শুষ্ক মৌসুমে ১০-১৫ দিন পরপর সেচ দিন।",
    nutrition: "গাছের বয়স অনুযায়ী গোবর ১০-২০ কেজি, ইউরিয়া, টিএসপি ও এমওপি সুষম মাত্রায় প্রয়োগ করুন।",
    careMedicine: "ফলের মাছি পোকা ও ক্যানকার রোগের হাত থেকে বাঁচতে ফল মার্বেল বা ডিমের আকারের হলে পলিথিন/কাগজের ব্যাগ দিয়ে ঢেকে দিন।",
    tips: "ফ্রুট ব্যাগিং করলে কীটনাশকের ব্যবহার অনেক কমে এবং পেয়ারার রঙ ও মান চমৎকার থাকে।"
  },
  {
    id: "papaya",
    category: "fruits",
    categoryLabel: "ফল",
    title: "পেঁপে চাষ (Papaya)",
    subtitle: "রেড লেডি বা গ্রিন লেডি পেঁপের দ্রুত ফলন ও পরিচর্যা",
    season: "চারা রোপণ: আশ্বিন-কার্তিক বা ফাল্গুন-চৈত্র | ফলন: ৫-৬ মাসে",
    soilWater: "পানি দাঁড়ায় না এমন উর্বর দোআঁশ মাটি সবচেয়ে উপযোগী। জলাবদ্ধতা হলে গাছ দ্রুত পচে মারা যায়।",
    nutrition: "প্রতি গাছে পচা গোবর ১০ কেজি, ইউরিয়া ১৫০-২০০ গ্রাম, টিএসপি ১৫০ গ্রাম, এমওপি ১৫০-২০০ গ্রাম ও বোরন সামান্য পরিমাণে দিন।",
    careMedicine: "পেঁপের রিং স্পট ভাইরাস (PRSV) ও মিলিবাগ রোধে রোগাক্রান্ত গাছ দ্রুত সরিয়ে ফেলুন এবং আক্রান্ত স্থানে সাবান-পানি বা অনুমোদিত ব্যবস্থা নিন।",
    tips: "চারা লাগানোর সময় প্রতিটি গর্তে ২-৩টি চারা লাগিয়ে সুস্থ স্ত্রী/উভলিঙ্গ গাছ রেখে বাকিগুলো তুলে ফেলুন।"
  },
  {
    id: "marigold",
    category: "flowers",
    categoryLabel: "ফুল",
    title: "গাঁদা ফুল চাষ (Marigold)",
    subtitle: "বাণিজ্যিক মালা ও পূজার গাঁদা ফুল চাষে আধুনিক কৌশল",
    season: "চারা রোপণ: আশ্বিন-কার্তিক (শীত) ও মাঘ-ফাল্গুন (গ্রীষ্ম)",
    soilWater: "সুনিষ্কাশিত দোআঁশ মাটি। গোড়ায় পানি জমতে না দিয়ে প্রয়োজনমতো হালকা সেচ দিন।",
    nutrition: "বিঘাপ্রতি গোবর ৮০০-১০০০ কেজি, ইউরিয়া ২০-২৫ কেজি, টিএসপি ১৫-২০ কেজি ও এমওপি ১৫ কেজি প্রয়োগ করুন।",
    careMedicine: "পাতা সুড়ঙ্গকারী পোকা, জাবপোকা ও ফুল পচা রোগে পরিচ্ছন্নতা ও উপযুক্ত বালাই ব্যবস্থাপনা অনুসরণ করুন।",
    tips: "চারা লাগানোর ৩-৪ সপ্তাহ পর ডগার কচি অংশ (Pinching) কেটে দিলে গাছ ঝোপালো হয় ও বেশি ফুল ধরে।"
  },
  {
    id: "rose",
    category: "flowers",
    categoryLabel: "ফুল",
    title: "গোলাপ চাষ (Rose)",
    subtitle: "বাগান ও বাণিজ্যিক গোলাপের ছাঁটাই, খাদ্য ও যত্ন",
    season: "ছাঁটাই ও রোপণ: আশ্বিন-কার্তিক | ফুল: সারা বছর (শীতে সেরা)",
    soilWater: "হালকা অম্লীয় থেকে নিরপেক্ষ (pH ৬.০-৬.৮) সুনিষ্কাশিত দোআঁশ মাটি। গোড়ায় পানি না জমিয়ে নিয়মিত সেচ দিন।",
    nutrition: "পচা গোবর, হাড়ের গুঁড়ো, সরিষার খৈল ও সুষম NPK সার নির্দিষ্ট সময় অন্তর প্রয়োগ করুন।",
    careMedicine: "ব্ল্যাক স্পট, পাউডারি মিলডিউ, থ্রিপস ও স্কেল পোকা দেখা দিলে আক্রান্ত পাতা/ডাল ছেঁটে সঠিক চিকিৎসা দিন।",
    tips: "অক্টোবরের দিকে হালকা ছাঁটাই (Pruning) করলে নতুন সুস্থ ডগা ও বড় আকারের ফুল আসে।"
  },
  {
    id: "tuberose",
    category: "flowers",
    categoryLabel: "ফুল",
    title: "রজনীগন্ধা চাষ (Tuberose)",
    subtitle: "কন্দ থেকে রজনীগন্ধা ফুলের চাষ ও যত্ন",
    season: "কন্দ রোপণ: চৈত্র-বৈশাখ (প্রধান) বা ফাল্গুন-এপ্রিল | ফুল: ৬৫-৮৫ দিনে",
    soilWater: "রোদেলা, পানি জমে না এমন উর্বর দোআঁশ মাটি। নিয়মিত আর্দ্রতা বজায় রাখতে হালকা সেচ দিন।",
    nutrition: "জৈব সার, ইউরিয়া, টিএসপি ও এমওপি সুষম মাত্রায় ধাপে ধাপে দিন।",
    careMedicine: "কন্দ পচা ও পাতার দাগ রোগ প্রতিরোধে সুস্থ কন্দ নির্বাচন ও ভালো নিষ্কাশন নিশ্চিত করুন।",
    tips: "ভোরবেলা বা সন্ধ্যায় স্টিক কেটে সংগ্রহ করলে ফুল দীর্ঘসময় সতেজ থাকে।"
  },
  {
    id: "cow-fattening",
    category: "livestock",
    categoryLabel: "গবাদি পশু",
    title: "গরু মোটাতাজাকরণ ও পালন (Cattle Care)",
    subtitle: "স্বাস্থ্যসম্মত খাদ্য, বাসস্থান ও রোগ প্রতিরোধ নির্দেশিকা",
    season: "সারা বছর (শীত ও বর্ষায় তাপমাত্রা ও আর্দ্রতা অনুযায়ী বিশেষ যত্ন)",
    soilWater: "শুষ্ক, উঁচু, বাতাস চলাচলকারী ও পরিচ্ছন্ন শেড। সবসময় বিশুদ্ধ খাবার পানি ও প্রয়োজনমতো গোসল/পরিচ্ছন্নতার ব্যবস্থা রাখুন।",
    nutrition: "সবুজ ঘাস (নেপিয়ার, জার্মান ইত্যাদি) ও খড়ের পাশাপাশি ভুষি, খৈল, খনিজ লবণ ও পরিমিত দানাদার খাবার দিন। হরমোন বা ক্ষতিকর স্টেরয়েড ব্যবহার করবেন না।",
    careMedicine: "তড়কা (Anthrax), ক্ষুরা রোগ (FMD), গলাফোলা (HS) ও বাদলা (BQ) টিকা সময়মতো দিন এবং ভেটেরিনারি চিকিৎসকের পরামর্শে কৃমিনাশক খাওয়ান।",
    tips: "হঠাৎ করে বেশি দানাদার খাবার দিলে বদহজম বা পেট ফাঁপার ঝুঁকি বাড়ে—খাদ্যতালিকা ধীরে ধীরে পরিবর্তন করুন।"
  },
  {
    id: "goat-farming",
    category: "livestock",
    categoryLabel: "গবাদি পশু",
    title: "ছাগল পালন (Goat Farming)",
    subtitle: "ব্ল্যাক বেঙ্গল বা উন্নত জাতের ছাগল পালনে সচেতনতা ও যত্ন",
    season: "সারা বছর (বর্ষা ও ঠান্ডায় নিউমোনিয়া/ডায়রিয়া থেকে সুরক্ষা জরুরি)",
    soilWater: "মাচা পদ্ধতি বা শুষ্ক, স্যাঁতসেঁতেমুক্ত ও বাতাস চলাচলকারী ঘর। ভিজে মেঝে ও ঠান্ডা বাতাস এড়িয়ে চলুন।",
    nutrition: "কাঠাঁল পাতা, নেপিয়ার ঘাস, লতাপাতা ও পরিমাণমতো দানাদার খাবার এবং বিশুদ্ধ পানি সরবরাহ করুন।",
    careMedicine: "পিপিআর (PPR) রোগের টিকা নিয়মিত দিন এবং পাতলা পায়খানা, কাশি বা জ্বর হলে দ্রুত রেজিস্টার্ড প্রাণিসম্পদ চিকিৎসকের পরামর্শ নিন।",
    tips: "নতুন ছাগল খামারে আনলে অন্তত ২ সপ্তাহ আলাদা (Quarantine) রেখে পর্যবেক্ষণ করুন।"
  },
  {
    id: "broiler-layer",
    category: "poultry",
    categoryLabel: "হাঁস-মুরগি",
    title: "ব্রয়লার ও লেয়ার মুরগি পালন (Poultry Farming)",
    subtitle: "ব্রুডিং, বায়োসিকিউরিটি ও সঠিক খাদ্য ব্যবস্থাপনা",
    season: "সারা বছর (শীতে ব্রুডিং তাপমাত্রা ও গরমে ভেন্টিলেশন সবচেয়ে গুরুত্বপূর্ণ)",
    soilWater: "পরিষ্কার, জীবাণুমুক্ত ফার্ম ও লিটার (তুষ/কাঠের গুঁড়ো)। পানি ও ফিডের পাত্র প্রতিদিন পরিষ্কার রাখুন।",
    nutrition: "বয়স অনুযায়ী স্টার্টার, গ্রোয়ার ও ফিনিশার/লেয়ার ফিড দিন এবং সবসময় পরিষ্কার পানি ও প্রয়োজনমতো ইলেকট্রোলাইট/ভিটামিন (চিকিৎসকের পরামর্শে) রাখুন।",
    careMedicine: "রানীক্ষেত (ND), গামবোরো (IBD) ও ফাউল পক্সের টিকাদান সূচি মেনে চলুন; অ্যান্টিবায়োটিক শুধু চিকিৎসকের প্রেসক্রিপশন অনুযায়ী দিন।",
    tips: "খামারে বাইরের মানুষের অবাধ যাতায়াত সীমিত রেখে ফুটবাথ ও জীবাণুনাশক ব্যবহার করুন।"
  },
  {
    id: "duck-farming",
    category: "poultry",
    categoryLabel: "হাঁস-মুরগি",
    title: "হাঁস পালন (Duck Farming)",
    subtitle: "ডিম ও মাংসের জন্য হাঁস পালনের সহজ ও লাভজনক নিয়ম",
    season: "সারা বছর (বর্ষা ও হাওর/জলাভূমি এলাকায় বিশেষ উপযোগী)",
    soilWater: "শুষ্ক, পরিষ্কার ও বাতাস চলাচলকারী ঘর; ডিম পাড়ার হাঁসের জন্য আরামদায়ক নেস্ট বক্স ও জলাশয়/পানির সুবিধা রাখুন।",
    nutrition: "হাঁসের সুষম ফিড, শামুক/প্রোটিন উৎস (চিকিৎসক/বিশেষজ্ঞের পরামর্শ অনুযায়ী) ও পর্যাপ্ত পরিষ্কার পানি দিন।",
    careMedicine: "হাঁসের প্লেগ (Duck Plague) ও হাঁসের কলেরা (Duck Cholera) টিকা সময়মতো দিন।",
    tips: "ভেজা ও স্যাঁতসেঁতে লিটার দ্রুত বদলে দিলে পায়ের ও শ্বাসতন্ত্রের সমস্যা কমে।"
  },
  {
    id: "agri-tools",
    category: "tools",
    categoryLabel: "কৃষি যন্ত্রপাতি",
    title: "পাওয়ার টিলার, স্প্রেয়ার ও আধুনিক কৃষি যন্ত্র",
    subtitle: "শ্রমিক সংকট কমাতে ও সময় বাঁচাতে সঠিক যন্ত্র নির্বাচন ও রক্ষণাবেক্ষণ",
    season: "জমি তৈরি, সেচ, বালাই নিয়ন্ত্রণ ও ফসল কাটা-মাড়াইয়ের মৌসুমে",
    soilWater: "পাওয়ার টিলার/ট্রাক্টর দিয়ে দ্রুত ও গভীর চাষ, সেচ পাম্প দিয়ে সাশ্রয়ী পানি বিতরণ এবং ন্যাপস্যাক/পাওয়ার স্প্রেয়ার দিয়ে সুষম স্প্রে করুন।",
    nutrition: "সার ও বীজ বপনে নির্ভুলতা বজায় রাখলে অপচয় কমে এবং চারা সমানভাবে গজায়।",
    careMedicine: "স্প্রে করার পর স্প্রেয়ারের ট্যাংক ও নজেল ভালোভাবে পরিষ্কার ধুয়ে রাখুন, যাতে পরবর্তী ফসলে রাসায়নিকের অবশিষ্টাংশ ক্ষতি না করে।",
    tips: "কাজের পর ইঞ্জিনের তেল, এয়ার ফিল্টার ও বেল্ট/নাট-বল্টু পরীক্ষা করলে যন্ত্র দীর্ঘদিন সচল থাকে।"
  }
];

// ==========================================
// 4. APPLICATION STATE
// ==========================================
const state = {
  category: "all",
  search: "",
  division: "Dhaka",
  district: "Dhaka",
  sublocation: "",
  lat: 23.8103,
  lon: 90.4125,
  map: null,
  marker: null,
  weather: null,
  siteSettings: {
    popupEnabled: false,
    popupTitle: "",
    popupMsg: "",
    adLink: "",
    tickerText: ""
  },
  customAds: [],
  customNotices: [],
  customPhotos: []
};

// ==========================================
// 5. DOM HELPERS & SAFE ESCAPING
// ==========================================
function $(id) {
  return document.getElementById(id);
}

function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url) {
  if (!url) return "#";
  const trimmed = String(url).trim();
  if (/^(https?:\/\/|\/|\.\/|\.\.\/)/i.test(trimmed)) {
    return escapeHTML(trimmed);
  }
  return "#";
}

function showToast(message) {
  const existing = $("bk-toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.id = "bk-toast";
  toast.textContent = message;
  toast.style.cssText = [
    "position:fixed",
    "bottom:88px",
    "right:20px",
    "z-index:9999",
    "background:#064e3b",
    "color:#ffffff",
    "padding:10px 16px",
    "border-radius:10px",
    "font-size:13px",
    "font-weight:600",
    "box-shadow:0 8px 24px rgba(0,0,0,0.22)",
    "max-width:300px"
  ].join(";");
  document.body.appendChild(toast);
  setTimeout(() => {
    if (toast && toast.parentNode) toast.remove();
  }, 3000);
}

// ==========================================
// 6. INTELLIGENT CUSTOM SEARCH GENERATOR
// ==========================================
function buildCustomGuideForQuery(query) {
  const cleanQ = query.trim();
  if (!cleanQ) return null;

  const lower = cleanQ.toLowerCase();
  let guessedCategory = "crops";
  let guessedCategoryLabel = "ফসল";

  if (/গরু|ছাগল|মহিষ|ভেড়া|গাভী|cow|goat|buffalo|sheep|cattle|দুধ|কৃমি|ক্ষুরা|তড়কা|ppr/i.test(lower)) {
    guessedCategory = "livestock";
    guessedCategoryLabel = "গবাদি পশু";
  } else if (/মুরগি|হাঁস|কবুতর|কোয়েল|broiler|layer|poultry|duck|ডিম|ব্রুডিং|রানীক্ষেত/i.test(lower)) {
    guessedCategory = "poultry";
    guessedCategoryLabel = "হাঁস-মুরগি";
  } else if (/আম|কলা|পেয়ারা|পেঁপে|লিচু|কাঁঠাল|কমলা|মাল্টা|কুল|বরই|fruit|mango|banana|guava|papaya/i.test(lower)) {
    guessedCategory = "fruits";
    guessedCategoryLabel = "ফল";
  } else if (/ফুল|গোলাপ|গাঁদা|রজনীগন্ধা|জবা|চাঁপা|flower|rose|marigold|tuberose/i.test(lower)) {
    guessedCategory = "flowers";
    guessedCategoryLabel = "ফুল";
  } else if (/যন্ত্র|টিলার|স্প্রেয়ার|পাম্প|মেশিন|tool|tractor|tiller|sprayer|pump/i.test(lower)) {
    guessedCategory = "tools";
    guessedCategoryLabel = "কৃষি যন্ত্রপাতি";
  }

  return {
    id: "custom-" + encodeURIComponent(lower),
    category: guessedCategory,
    categoryLabel: guessedCategoryLabel,
    title: `${cleanQ} — কাস্টম গাইড`,
    subtitle: `"${cleanQ}" বিষয়ে তাৎক্ষণিক কৃষি ও পরিচর্যা নির্দেশিকা`,
    season: "স্থানীয় আবহাওয়া ও মৌসুম অনুযায়ী উপযুক্ত সময় নির্বাচন করুন",
    soilWater: `${cleanQ}-এর জন্য মাটির আর্দ্রতা ও নিষ্কাশন ব্যবস্থা নিয়মিত পরীক্ষা করুন। গোড়ায় পানি জমতে না দিয়ে প্রয়োজনমতো হালকা বা পরিমিত সেচ দিন।`,
    nutrition: `মাটি পরীক্ষার ভিত্তিতে জৈব সার (কম্পোস্ট/গোবর) এবং প্রয়োজনীয় সুষম খাদ্য বা পুষ্টি উপাদান ধাপে ধাপে ব্যবহার করুন।`,
    careMedicine: `নিয়মিত পর্যবেক্ষণ করুন যাতে পোকামাকড় বা রোগবালাই শুরুতেই ধরা পড়ে। কোনো রোগ বা অসুস্থতা দেখা দিলে স্থানীয় কৃষি/প্রাণিসম্পদ বিশেষজ্ঞের পরামর্শ অনুযায়ী ব্যবস্থা নিন।`,
    tips: `আপনার নির্বাচিত এলাকা (${state.sublocation ? state.sublocation + ", " : ""}${state.district}) এবং বর্তমান আবহাওয়া অনুযায়ী সময়সূচি সমন্বয় করুন।`,
    isGenerated: true
  };
}

function getFilteredGuides() {
  const q = state.search.trim().toLowerCase();
  const matches = AGRICULTURE_GUIDES.filter((item) => {
    const catMatch = state.category === "all" || item.category === state.category;
    if (!catMatch) return false;
    if (!q) return true;
    const haystack = [
      item.title,
      item.subtitle,
      item.categoryLabel,
      item.season,
      item.soilWater,
      item.nutrition,
      item.careMedicine,
      item.tips
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  if (q && matches.length === 0) {
    const generated = buildCustomGuideForQuery(state.search);
    if (generated) return [generated];
  }
  return matches;
}

// ==========================================
// 7. RENDERING FUNCTIONS
// ==========================================
function renderGuides() {
  const container = $("guides-container") || $("guide-cards") || $("results-container");
  if (!container) return;

  const items = getFilteredGuides();
  if (!items.length) {
    container.innerHTML = `
      <div class="p-6 rounded-2xl bg-white border border-emerald-100 text-center text-slate-600">
        কোনো নির্দেশিকা পাওয়া যায়নি। অন্য শব্দ দিয়ে সার্চ করে দেখুন।
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
      <article class="bg-white rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              ${escapeHTML(item.categoryLabel)}
            </span>
            ${
              item.isGenerated
                ? `<span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">কাস্টম সার্চ গাইড</span>`
                : ""
            }
          </div>
          <h3 class="text-lg font-bold text-slate-900">${escapeHTML(item.title)}</h3>
          <p class="text-sm text-slate-600 mt-1">${escapeHTML(item.subtitle)}</p>

          <div class="mt-4 space-y-2.5 text-sm text-slate-700">
            <div class="p-3 rounded-xl bg-slate-50">
              <strong class="text-emerald-900">সময়সূচি ও মৌসুম:</strong>
              <p class="mt-0.5">${escapeHTML(item.season)}</p>
            </div>
            <div class="p-3 rounded-xl bg-slate-50">
              <strong class="text-emerald-900">মাটি, পানি ও বাসস্থান:</strong>
              <p class="mt-0.5">${escapeHTML(item.soilWater)}</p>
            </div>
            <div class="p-3 rounded-xl bg-slate-50">
              <strong class="text-emerald-900">সার, খাবার ও পুষ্টি:</strong>
              <p class="mt-0.5">${escapeHTML(item.nutrition)}</p>
            </div>
            <div class="p-3 rounded-xl bg-slate-50">
              <strong class="text-emerald-900">রোগবালাই ও চিকিৎসা:</strong>
              <p class="mt-0.5">${escapeHTML(item.careMedicine)}</p>
            </div>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-100 text-xs text-emerald-900 bg-emerald-50/60 rounded-xl p-3">
          <strong>পরামর্শ:</strong> ${escapeHTML(item.tips)}
        </div>
      </article>
    `
    )
    .join("");
}

function updateLocationLabels() {
  const locText = state.sublocation
    ? `${state.sublocation}, ${state.district}, ${state.division}`
    : `${state.district}, ${state.division}`;

  const badges = document.querySelectorAll("[data-current-location]");
  badges.forEach((el) => {
    el.textContent = locText;
  });

  if ($("current-location-label")) {
    $("current-location-label").textContent = locText;
  }
}

function renderWeather() {
  const box = $("weather-container") || $("weather-widget");
  if (!box || !state.weather) return;

  const w = state.weather;
  box.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wide text-emerald-700">
          লাইভ আবহাওয়া (${escapeHTML(state.sublocation ? state.sublocation + ", " : "")}${escapeHTML(state.district)})
        </div>
        <div class="text-3xl font-bold text-slate-900 mt-1">${escapeHTML(w.temperature)}°C</div>
        <div class="text-sm text-slate-600 mt-0.5">${escapeHTML(w.conditionText)}</div>
      </div>
      <div class="grid grid-cols-2 gap-3 text-sm bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-100">
        <div>
          <span class="text-slate-500 block text-xs">বাতাসের গতি</span>
          <strong class="text-slate-800">${escapeHTML(w.windspeed)} km/h</strong>
        </div>
        <div>
          <span class="text-slate-500 block text-xs">আর্দ্রতা</span>
          <strong class="text-slate-800">${escapeHTML(w.humidity)}%</strong>
        </div>
      </div>
    </div>
  `;
}

function renderFirebaseExtras() {
  // Ticker
  const tickerEl = $("site-ticker") || $("announcement-ticker");
  if (tickerEl) {
    if (state.siteSettings && state.siteSettings.tickerText) {
      tickerEl.textContent = state.siteSettings.tickerText;
      tickerEl.classList.remove("hidden");
    } else {
      tickerEl.classList.add("hidden");
    }
  }

  // Welcome Popup
  const popupModal = $("welcome-popup-modal");
  if (popupModal && state.siteSettings && state.siteSettings.popupEnabled) {
    if ($("welcome-popup-title")) $("welcome-popup-title").textContent = state.siteSettings.popupTitle || "স্বাগতম";
    if ($("welcome-popup-msg")) $("welcome-popup-msg").textContent = state.siteSettings.popupMsg || "";
    const linkEl = $("welcome-popup-link");
    if (linkEl) {
      if (state.siteSettings.adLink) {
        linkEl.href = safeUrl(state.siteSettings.adLink);
        linkEl.classList.remove("hidden");
      } else {
        linkEl.classList.add("hidden");
      }
    }
    popupModal.classList.remove("hidden");
  }

  // Custom Notices
  const noticesEl = $("custom-notices-container");
  if (noticesEl) {
    if (!state.customNotices.length) {
      noticesEl.innerHTML = "";
    } else {
      noticesEl.innerHTML = state.customNotices
        .map(
          (n) => `
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-slate-800">
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-bold text-amber-950">${escapeHTML(n.title || "নোটিশ")}</h4>
              ${n.tag ? `<span class="text-xs px-2.5 py-0.5 rounded-full bg-amber-200/70 text-amber-950 font-semibold">${escapeHTML(n.tag)}</span>` : ""}
            </div>
            <p class="text-sm mt-1 text-slate-700">${escapeHTML(n.body || "")}</p>
          </div>
        `
        )
        .join("");
    }
  }

  // Custom Ads
  const adsEl = $("custom-ads-container");
  if (adsEl) {
    if (!state.customAds.length) {
      adsEl.innerHTML = "";
    } else {
      adsEl.innerHTML = state.customAds
        .map(
          (ad) => `
          <a href="${safeUrl(ad.url)}" target="_blank" rel="noopener noreferrer" class="block p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 transition shadow-sm">
            ${ad.img ? `<img src="${safeUrl(ad.img)}" alt="${escapeHTML(ad.title || "Ad")}" class="w-full h-36 object-cover rounded-lg mb-2.5" />` : ""}
            <div class="font-semibold text-sm text-slate-900">${escapeHTML(ad.title || "স্পন্সরড তথ্য")}</div>
          </a>
        `
        )
        .join("");
    }
  }

  // Custom Photos
  const photosEl = $("custom-photos-container");
  if (photosEl) {
    if (!state.customPhotos.length) {
      photosEl.innerHTML = "";
    } else {
      photosEl.innerHTML = state.customPhotos
        .map(
          (p) => `
          <figure class="rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm">
            ${p.url ? `<img src="${safeUrl(p.url)}" alt="${escapeHTML(p.caption || "ছবি")}" class="w-full h-44 object-cover" />` : ""}
            ${p.caption ? `<figcaption class="p-3 text-xs font-medium text-slate-700">${escapeHTML(p.caption)}</figcaption>` : ""}
          </figure>
        `
        )
        .join("");
    }
  }
}

// ==========================================
// 8. WEATHER & MAP (LEAFLET + OPEN-METEO)
// ==========================================
function weatherCodeToBangla(code) {
  if (code === 0) return "পরিষ্কার আকাশ ও রোদ";
  if ([1, 2, 3].includes(code)) return "আংশিক মেঘলা আকাশ";
  if ([45, 48].includes(code)) return "কুয়াশাচ্ছন্ন আবহাওয়া";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "বৃষ্টি বা হালকা-মাঝারি বর্ষণ";
  if ([95, 96, 99].includes(code)) return "বজ্রসহ বৃষ্টি বা ঝড়ো হাওয়া";
  return "স্বাভাবিক আবহাওয়া";
}

async function fetchWeather(lat, lon) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    const cur = data.current || {};
    state.weather = {
      temperature: cur.temperature_2m ?? "--",
      humidity: cur.relative_humidity_2m ?? "--",
      windspeed: cur.wind_speed_10m ?? "--",
      conditionText: weatherCodeToBangla(cur.weather_code)
    };
    renderWeather();
  } catch (err) {
    console.warn("Weather fetch failed:", err);
  }
}

function initOrUpdateMap(lat, lon) {
  const mapContainer = $("map") || $("interactive-map");
  if (!mapContainer || typeof L === "undefined") return;

  const label = state.sublocation
    ? `${state.sublocation}, ${state.district}`
    : state.district;

  if (!state.map) {
    state.map = L.map(mapContainer.id).setView([lat, lon], 10);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap"
    }).addTo(state.map);
    state.marker = L.marker([lat, lon]).addTo(state.map).bindPopup(label).openPopup();
  } else {
    state.map.setView([lat, lon], 10);
    if (state.marker) {
      state.marker.setLatLng([lat, lon]).setPopupContent(label).openPopup();
    }
  }
}

function applyLocation(divisionKey, districtEn, sublocationText = "") {
  const divData = BD_LOCATIONS[divisionKey] || BD_LOCATIONS["Dhaka"];
  const distObj =
    divData.districts.find((d) => d.en.toLowerCase() === String(districtEn).toLowerCase()) ||
    divData.districts[0];

  state.division = divisionKey;
  state.district = distObj.bn;
  state.sublocation = sublocationText.trim();
  state.lat = distObj.lat;
  state.lon = distObj.lon;

  updateLocationLabels();
  initOrUpdateMap(state.lat, state.lon);
  fetchWeather(state.lat, state.lon);
  if (state.search.trim()) renderGuides();
}

// ==========================================
// 9. LOCATION MODAL & AUTO-SUGGESTIONS
// ==========================================
function populateDivisionsAndDistricts() {
  const divSelect = $("division-select");
  const distSelect = $("district-select");
  if (!divSelect || !distSelect) return;

  divSelect.innerHTML = Object.entries(BD_LOCATIONS)
    .map(([key, val]) => `<option value="${escapeHTML(key)}">${escapeHTML(val.bn)} (${escapeHTML(key)})</option>`)
    .join("");

  divSelect.value = state.division;

  function fillDistricts() {
    const currentDiv = BD_LOCATIONS[divSelect.value] || BD_LOCATIONS["Dhaka"];
    distSelect.innerHTML = currentDiv.districts
      .map((d) => `<option value="${escapeHTML(d.en)}">${escapeHTML(d.bn)} (${escapeHTML(d.en)})</option>`)
      .join("");
  }

  fillDistricts();

  divSelect.addEventListener("change", () => {
    fillDistricts();
  });
}

function setupSublocationSuggestions() {
  const input = $("sublocation-input");
  const listBox = $("sublocation-suggestions");
  if (!input || !listBox) return;

  function updateList() {
    const val = input.value.trim().toLowerCase();
    const matches = POPULAR_SUBLOCATIONS.filter((item) => item.toLowerCase().includes(val)).slice(0, 8);

    if (!matches.length) {
      listBox.classList.add("hidden");
      return;
    }

    listBox.innerHTML = matches
      .map(
        (place) =>
          `<button type="button" data-place="${escapeHTML(place)}" class="w-full text-left px-3 py-2 text-sm hover:bg-emerald-50 text-slate-700">${escapeHTML(place)}</button>`
      )
      .join("");
    listBox.classList.remove("hidden");

    listBox.querySelectorAll("button[data-place]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.getAttribute("data-place") || "";
        listBox.classList.add("hidden");
      });
    });
  }

  input.addEventListener("input", updateList);
  input.addEventListener("focus", updateList);

  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !listBox.contains(e.target)) {
      listBox.classList.add("hidden");
    }
  });
}

// ==========================================
// 10. FIREBASE REALTIME LISTENERS
// ==========================================
function connectFirebaseListeners() {
  if (!db) return;

  db.ref("siteSettings").on("value", (snap) => {
    const val = snap.val();
    if (val && typeof val === "object") {
      state.siteSettings = { ...state.siteSettings, ...val };
      renderFirebaseExtras();
    }
  });

  db.ref("customNotices").on("value", (snap) => {
    const val = snap.val();
    state.customNotices = val && typeof val === "object" ? Object.values(val).reverse() : [];
    renderFirebaseExtras();
  });

  db.ref("customAds").on("value", (snap) => {
    const val = snap.val();
    state.customAds = val && typeof val === "object" ? Object.values(val).reverse() : [];
    renderFirebaseExtras();
  });

  db.ref("customPhotos").on("value", (snap) => {
    const val = snap.val();
    state.customPhotos = val && typeof val === "object" ? Object.values(val).reverse() : [];
    renderFirebaseExtras();
  });
}

// ==========================================
// 11. EVENT BINDINGS & INITIALIZATION
// ==========================================
function bindEvents() {
  // Search input
  const searchInput = $("global-search") || $("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value || "";
      renderGuides();
    });
  }

  // Category buttons
  document.querySelectorAll("[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.getAttribute("data-category") || "all";
      document.querySelectorAll("[data-category]").forEach((b) => {
        b.classList.remove("active", "bg-emerald-700", "text-white");
      });
      btn.classList.add("active", "bg-emerald-700", "text-white");
      renderGuides();
    });
  });

  // Location modal open / close / save
  const locFab = $("location-fab") || $("open-location-modal");
  const locModal = $("location-modal");
  const closeLocBtn = $("close-location-modal");
  const saveLocBtn = $("save-location-btn");

  if (locFab && locModal) {
    locFab.addEventListener("click", () => {
      locModal.classList.remove("hidden");
      if (state.map) {
        setTimeout(() => state.map.invalidateSize(), 150);
      }
    });
  }

  if (closeLocBtn && locModal) {
    closeLocBtn.addEventListener("click", () => locModal.classList.add("hidden"));
  }

  if (saveLocBtn && locModal) {
    saveLocBtn.addEventListener("click", () => {
      const divVal = $("division-select") ? $("division-select").value : "Dhaka";
      const distVal = $("district-select") ? $("district-select").value : "Dhaka";
      const subVal = $("sublocation-input") ? $("sublocation-input").value : "";
      applyLocation(divVal, distVal, subVal);
      locModal.classList.add("hidden");
      showToast("এলাকা আপডেট হয়েছে");
    });
  }

  // Welcome popup close
  const closePopupBtn = $("close-welcome-popup");
  if (closePopupBtn && $("welcome-popup-modal")) {
    closePopupBtn.addEventListener("click", () => {
      $("welcome-popup-modal").classList.add("hidden");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateDivisionsAndDistricts();
  setupSublocationSuggestions();
  bindEvents();
  renderGuides();
  applyLocation(state.division, "Dhaka", "");
  connectFirebaseListeners();
});
