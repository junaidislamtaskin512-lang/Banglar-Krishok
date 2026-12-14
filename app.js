// ==================== ১. FIREBASE CONFIGURATION ====================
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

const DEFAULT_SPONSOR_AD_URL = "https://abscloud.org/1/888e751e46c89a4c13574c18910eb905";

let db = null;
try {
    if (!firebase.apps.length && firebaseConfig.apiKey !== "YOUR_API_KEY") {
        firebase.initializeApp(firebaseConfig);
        db = firebase.database();
    }
} catch (e) {
    console.warn("Firebase কনফিগার করা হয়নি।");
}

// ==================== ২. ওয়েলকাম পপআপ ও অ্যাডস্টেরা লজিক ====================
let currentSponsorLink = DEFAULT_SPONSOR_AD_URL;

function initWelcomePopup() {
    currentSponsorLink = DEFAULT_SPONSOR_AD_URL;

    if (db) {
        db.ref('siteSettings').on('value', (snapshot) => {
            const data = snapshot.val();
            if (data) {
                if (data.tickerText) {
                    document.getElementById('live-ticker').textContent = data.tickerText;
                }
                if (data.popupEnabled !== false) {
                    document.getElementById('popup-title').textContent = data.popupTitle || "বাংলার কৃষক ওয়েবসাইটে আপনাকে স্বাগতম!";
                    document.getElementById('popup-message').textContent = data.popupMsg || "";
                    currentSponsorLink = (data.adLink && data.adLink.startsWith('http')) ? data.adLink : DEFAULT_SPONSOR_AD_URL;
                    document.getElementById('welcome-modal').classList.remove('hidden');
                }
            } else {
                currentSponsorLink = DEFAULT_SPONSOR_AD_URL;
                document.getElementById('welcome-modal').classList.remove('hidden');
            }
        });
    } else {
        currentSponsorLink = DEFAULT_SPONSOR_AD_URL;
        document.getElementById('welcome-modal').classList.remove('hidden');
    }
}

function handlePopupConfirm() {
    const targetUrl = (currentSponsorLink && currentSponsorLink.startsWith('http'))
        ? currentSponsorLink
        : DEFAULT_SPONSOR_AD_URL;

    document.getElementById('welcome-modal').classList.remove('hidden');

    if (targetUrl && targetUrl.startsWith('http')) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
}

// ==================== ২.১ অ্যাডমিন প্যানেল থেকে লাইভ নোটিশ, অ্যাড ও ছবি ====================
function initAdminLiveFeeds() {
    if (!db) return;

    db.ref('customNotices').on('value', snap => {
        const box = document.getElementById('admin-live-notices-box');
        const container = document.getElementById('live-notices-container');
        if (!box || !container) return;
        const val = snap.val() || {};
        const items = Object.values(val);
        if (!items.length) {
            box.classList.add('hidden');
            return;
        }
        box.classList.remove('hidden');
        container.innerHTML = items.map(n => `
            <div class="p-3.5 rounded-2xl bg-sky-50 border border-sky-200">
                <span class="text-xs font-extrabold bg-sky-700 text-white px-2.5 py-0.5 rounded-full">${n.tag}</span>
                <h3 class="font-bold text-sky-950 text-lg mt-1">${n.title}</h3>
                <p class="text-sm text-gray-700 mt-0.5">${n.body}</p>
            </div>
        `).join('');
    });

    db.ref('customAds').on('value', snap => {
        const box = document.getElementById('admin-live-ads-box');
        const container = document.getElementById('live-ads-container');
        if (!box || !container) return;
        const val = snap.val() || {};
        const items = Object.values(val);
        if (!items.length) {
            box.classList.add('hidden');
            return;
        }
        box.classList.remove('hidden');
        container.innerHTML = items.map(ad => `
            <a href="${ad.url || DEFAULT_SPONSOR_AD_URL}" target="_blank" rel="noopener noreferrer" class="block bg-white p-4 rounded-2xl border-2 border-amber-300 hover:border-amber-500 shadow transition">
                ${ad.img ? `<img src="${ad.img}" alt="${ad.title}" class="w-full h-36 object-cover rounded-xl mb-2">` : ''}
                <h3 class="font-bold text-amber-950 text-base">${ad.title}</h3>
                <span class="inline-block mt-2 text-xs font-extrabold bg-amber-400 text-green-950 px-3 py-1 rounded-lg">বিস্তারিত দেখুন ↗</span>
            </a>
        `).join('');
    });

    db.ref('customPhotos').on('value', snap => {
        const box = document.getElementById('admin-live-photos-box');
        const container = document.getElementById('live-photos-container');
        if (!box || !container) return;
        const val = snap.val() || {};
        const items = Object.values(val);
        if (!items.length) {
            box.classList.add('hidden');
            return;
        }
        box.classList.remove('hidden');
        container.innerHTML = items.map(p => `
            <div class="bg-white p-3 rounded-2xl border-2 border-pink-200 shadow">
                <img src="${p.url}" alt="${p.caption || 'ছবি'}" class="w-full h-44 object-cover rounded-xl">
                <p class="font-bold text-gray-800 text-sm mt-2">${p.caption || ''}</p>
            </div>
        `).join('');
    });
}

// ==================== ৩. ফ্লোটিং ঠিকানা পপআপ ও ৮ বিভাগের ৬৪টি জেলা ====================
function openLocationModal() {
    document.getElementById('location-modal').classList.remove('hidden');
}

function closeLocationModal() {
    document.getElementById('location-modal').classList.add('hidden');
}

const allDivisionsDistricts = {
    "ঢাকা বিভাগ": {
        "ঢাকা": { lat: 23.8103, lon: 90.4125, crop: "সবজি, ধান ও পেয়ারা", icon: "🌾" },
        "গাজীপুর": { lat: 23.9999, lon: 90.4203, crop: "কাঁঠাল, ধান ও সবজি", icon: "🍈" },
        "নারায়ণগঞ্জ": { lat: 23.6238, lon: 90.5000, crop: "সবজি, কচু ও ধান", icon: "🥬" },
        "টাঙ্গাইল": { lat: 24.2513, lon: 89.9167, crop: "আনারস, কলা ও ধান", icon: "🍍" },
        "কিশোরগঞ্জ": { lat: 24.4260, lon: 90.7829, crop: "হাওর বোরো ধান ও মৎস্য", icon: "🌾" },
        "মানিকগঞ্জ": { lat: 23.8617, lon: 90.0003, crop: "খেজুর গুড়, সবজি ও ধান", icon: "🍯" },
        "মুন্সীগঞ্জ": { lat: 23.5422, lon: 90.5305, crop: "আলু ও কচু", icon: "🥔" },
        "নরসিংদী": { lat: 23.9322, lon: 90.7154, crop: "কলা, লটকন ও সবজি", icon: "🍌" },
        "ফরিদপুর": { lat: 23.6078, lon: 89.8429, crop: "পাট, পেঁয়াজ ও ধান", icon: "🧅" },
        "গোপালগঞ্জ": { lat: 23.0050, lon: 89.8266, crop: "ভাসমান সবজি ও ধান", icon: "🥒" },
        "মাদারীপুর": { lat: 23.1641, lon: 90.1897, crop: "আখ, পেঁয়াজ ও ধান", icon: "🌾" },
        "রাজবাড়ী": { lat: 23.7151, lon: 89.5875, crop: "পাট, ভুট্টা ও সবজি", icon: "🌽" },
        "শরীয়তপুর": { lat: 23.2423, lon: 90.4348, crop: "পেঁয়াজ, আম ও ধান", icon: "🥭" }
    },
    "চট্টগ্রাম বিভাগ": {
        "চট্টগ্রাম": { lat: 22.3569, lon: 91.7832, crop: "আমন ধান, পাহাড়ি ফল ও মৎস্য", icon: "🍍" },
        "কুমিল্লা": { lat: 23.4607, lon: 91.1809, crop: "শীতকালীন সবজি ও ধান", icon: "🥦" },
        "কক্সবাজার": { lat: 21.4272, lon: 92.0058, crop: "লবণ, মৎস্য ও পান", icon: "🐟" },
        "ব্রাহ্মণবাড়িয়া": { lat: 23.9571, lon: 91.1119, crop: "ধান, কলা ও সবজি", icon: "🍌" },
        "চাঁদপুর": { lat: 23.2333, lon: 90.6712, crop: "ইলিশ, ধান ও সয়াবিন", icon: "🐟" },
        "ফেনী": { lat: 23.0159, lon: 91.3976, crop: "ধান, সবজি ও ফল", icon: "🌾" },
        "লক্ষ্মীপুর": { lat: 22.9447, lon: 90.8282, crop: "সয়াবিন, নারকেল ও সুপারি", icon: "🥥" },
        "নোয়াখালী": { lat: 22.8696, lon: 91.0997, crop: "ধান, মরিচ ও সবজি", icon: "🌶️" },
        "রাঙ্গামাটি": { lat: 22.7324, lon: 92.2985, crop: "আনারস, কলা ও পাহাড়ি ফল", icon: "🍍" },
        "খাগড়াছড়ি": { lat: 23.1193, lon: 91.9847, crop: "হলুদ, আদা ও পাহাড়ি ফল", icon: "🌿" },
        "বান্দরবান": { lat: 22.1953, lon: 92.2184, crop: "আনারস, পেঁপে ও আম", icon: "🥭" }
    },
    "রাজশাহী বিভাগ": {
        "রাজশাহী": { lat: 24.3636, lon: 88.6241, crop: "আম, লিচু, পান ও ধান", icon: "🥭" },
        "বগুড়া": { lat: 24.8481, lon: 89.3730, crop: "মরিচ, আলু, কলা ও সবজি", icon: "🌶️" },
        "নাটোর": { lat: 24.4206, lon: 89.0003, crop: "আখ, খেজুর গুড় ও লিচু", icon: "🍒" },
        "নওগাঁ": { lat: 24.9132, lon: 88.9416, crop: "আমন ও বোরো ধান, আম", icon: "🌾" },
        "চাঁপাইনবাবগঞ্জ": { lat: 24.5965, lon: 88.2775, crop: "আম ও মসুর ডাল", icon: "🥭" },
        "পাবনা": { lat: 24.0064, lon: 89.2372, crop: "গবাদি পশু, দুধ, রসুন ও পেঁয়াজ", icon: "🐄" },
        "সিরাজগঞ্জ": { lat: 24.4533, lon: 89.7006, crop: "দুধ, গবাদি পশু ও ধান", icon: "🐄" },
        "জয়পুরহাট": { lat: 25.0968, lon: 89.0227, crop: "আলু ও কলা", icon: "🥔" }
    },
    "রংপুর বিভাগ": {
        "রংপুর": { lat: 25.7439, lon: 89.2752, crop: "আলু, ভুট্টা, তামাক ও আম", icon: "🥔" },
        "দিনাজপুর": { lat: 25.6279, lon: 88.6332, crop: "লিচু, সুগন্ধি ধান ও ভুট্টা", icon: "🍒" },
        "কুড়িগ্রাম": { lat: 25.8054, lon: 89.6362, crop: "ভুট্টা, পাট ও চিনা বাদাম", icon: "🌽" },
        "গাইবান্ধা": { lat: 25.3288, lon: 89.5281, crop: "মরিচ, পাট ও ভুট্টা", icon: "🌶️" },
        "নীলফামারী": { lat: 25.9318, lon: 88.8561, crop: "ভুট্টা ও আলু", icon: "🌽" },
        "লালমনিরহাট": { lat: 25.9923, lon: 89.2847, crop: "ভুট্টা ও তামাক", icon: "🌽" },
        "পঞ্চগড়": { lat: 26.3411, lon: 88.5542, crop: "চা, কমলা ও তরমুজ", icon: "🍊" },
        "ঠাকুরগাঁও": { lat: 26.0337, lon: 88.4617, crop: "গম, ভুট্টা ও আম", icon: "🌾" }
    },
    "খুলনা বিভাগ": {
        "খুলনা": { lat: 22.8456, lon: 89.5403, crop: "চিংড়ি, তরমুজ ও আমন ধান", icon: "🍉" },
        "যশোর": { lat: 23.1634, lon: 89.2182, crop: "ফুল, খেজুর গুড় ও সবজি", icon: "🌻" },
        "সাতক্ষীরা": { lat: 22.7185, lon: 89.0705, crop: "চিংড়ি, আম ও সুন্দরবনের মধু", icon: "🥭" },
        "বাগেরহাট": { lat: 22.6516, lon: 89.7859, crop: "চিংড়ি, নারকেল ও সুপারি", icon: "🥥" },
        "কুষ্টিয়া": { lat: 23.9013, lon: 89.1205, crop: "ভুট্টা, পান ও তিল", icon: "🌽" },
        "মেহেরপুর": { lat: 23.7627, lon: 88.6318, crop: "পেঁয়াজ, ভুট্টা ও সবজি", icon: "🧅" },
        "চুয়াডাঙ্গা": { lat: 23.6402, lon: 88.8418, crop: "ভুট্টা, পেঁপে ও লিচু", icon: "🍒" },
        "ঝিনাইদহ": { lat: 23.5450, lon: 89.1726, crop: "কলা, পান ও সবজি", icon: "🍌" },
        "মাগুরা": { lat: 23.4873, lon: 89.4199, crop: "পাট, খেজুর গুড় ও সবজি", icon: "🌾" },
        "নড়াইল": { lat: 23.1725, lon: 89.5127, crop: "ধান, খেজুর গুড় ও মাছ", icon: "🌾" }
    },
    "বরিশাল বিভাগ": {
        "বরিশাল": { lat: 22.7010, lon: 90.3535, crop: "পেয়ারা, আমড়া ও বোরো ধান", icon: "🍈" },
        "ভোলা": { lat: 22.6859, lon: 90.6482, crop: "মরিচ, তরমুজ ও সুপারি", icon: "🍉" },
        "পটুয়াখালী": { lat: 22.3596, lon: 90.3299, crop: "মুগ ডাল, তরমুজ ও আমন ধান", icon: "🌾" },
        "বরগুনা": { lat: 22.1592, lon: 90.1264, crop: "আমন ধান ও সুপারি", icon: "🌾" },
        "ঝালকাঠি": { lat: 22.6406, lon: 90.1987, crop: "পেয়ারা ও আমড়া", icon: "🍈" },
        "পিরোজপুর": { lat: 22.5841, lon: 89.9720, crop: "পেয়ারা, সুপারি ও নারকেল", icon: "🥥" }
    },
    "সিলেট বিভাগ": {
        "সিলেট": { lat: 24.8949, lon: 91.8687, crop: "চা, কমলা, সাতকরা ও হাওর ধান", icon: "🍊" },
        "মৌলভীবাজার": { lat: 24.4829, lon: 91.7664, crop: "চা, আনারস ও লেবু", icon: "🍍" },
        "হবিগঞ্জ": { lat: 24.3749, lon: 91.4155, crop: "হাওর বোরো ধান ও চা", icon: "🌾" },
        "সুনামগঞ্জ": { lat: 25.0658, lon: 91.3950, crop: "হাওর ধান, মাছ ও হাঁস পালন", icon: "🦆" }
    },
    "ময়মনসিংহ বিভাগ": {
        "ময়মনসিংহ": { lat: 24.7471, lon: 90.4203, crop: "ধান, কলা, কাঁঠাল ও পোল্ট্রি", icon: "🍌" },
        "জামালপুর": { lat: 24.9375, lon: 89.9378, crop: "পাট, চিনা বাদাম ও ধান", icon: "🌾" },
        "নেত্রকোণা": { lat: 24.8709, lon: 90.7279, crop: "হাওর বোরো ধান ও মাছ", icon: "🌾" },
        "শেরপুর": { lat: 25.0205, lon: 90.0153, crop: "তুলশীমালা ধান ও কলা", icon: "🌾" }
    }
};

const detailedSubLocations = {
    "ঢাকা": {
        "সাভার উপজেলা": {
            "তেঁতুলঝোড়া ইউনিয়ন": ["হেমায়েতপুর", "চান্দুলিয়া", "হরিনধরা", "বালিয়াপুর"],
            "আশুলিয়া ইউনিয়ন": ["জিরাবো", "নয়ারহাট", "ধামসোনা", "পলাশবাড়ী"]
        },
        "ধামরাই উপজেলা": {
            "কুশুরা ইউনিয়ন": ["কুশুরা", "বড়নারায়ণপুর", "রৌহা"],
            "সূয়াপুর ইউনিয়ন": ["সূয়াপুর", "সুতালরী", "ভাতা"]
        },
        "কেরানীগঞ্জ উপজেলা": {
            "শাক্তা ইউনিয়ন": ["শাক্তা", "কলাতিয়া", "হযরতপুর"],
            "শুভাঢ্যা ইউনিয়ন": ["শুভাঢ্যা", "চুনকুটিয়া", "কোন্ডা"]
        }
    },
    "রাজশাহী": {
        "পুঠিয়া উপজেলা": {
            "বানেশ্বর ইউনিয়ন": ["বানেশ্বর", "ভালুকগাছি", "শিলমাড়িয়া"],
            "জিউপাড়া ইউনিয়ন": ["জিউপাড়া", "বেলপুকুর"]
        },
        "চারঘাট উপজেলা": {
            "সরদহ ইউনিয়ন": ["সরদহ", "ভায়ালক্ষ্মীপুর", "নিমপাড়া"]
        }
    },
    "চট্টগ্রাম": {
        "সীতাকুণ্ড উপজেলা": {
            "বারৈয়ারঢালা ইউনিয়ন": ["বারৈয়ারঢালা", "ছোট কুমিরা", "সোনাইছড়ি"],
            "বাঁশবাড়িয়া ইউনিয়ন": ["বাঁশবাড়িয়া", "মুরাদপুর", "সৈয়দপুর"]
        },
        "রাঙ্গুনিয়া উপজেলা": {
            "পদ্মুয়া ইউনিয়ন": ["পদ্মুয়া", "হোসনাবাদ", "সৈয়দবাড়ী"]
        }
    },
    "যশোর": {
        "ঝিকরগাছা উপজেলা": {
            "গদখালী ইউনিয়ন": ["গদখালী", "পানিসারা", "নাভারণ"]
        }
    },
    "রংপুর": {
        "মিঠাপুকুর উপজেলা": {
            "বালুয়া মাসিমপুর ইউনিয়ন": ["বালুয়া", "মাসিমপুর", "কফিলপুর"],
            "শঠিবাড়ী ইউনিয়ন": ["শঠিবাড়ী", "মির্জাপুর", "গোপালপুর"]
        }
    }
};

function getUpazilasForDistrict(distName) {
    if (detailedSubLocations[distName]) {
        return detailedSubLocations[distName];
    }
    return {
        [`${distName} সদর উপজেলা`]: {
            [`${distName} সদর ইউনিয়ন`]: [`${distName} সদর গ্রাম`, "পূর্বপাড়া", "পশ্চিমপাড়া", "উত্তরপাড়া"],
            "১ নং ইউনিয়ন": ["পূর্ব গ্রাম", "পশ্চিম গ্রাম", "মধ্য গ্রাম"]
        },
        "উত্তর উপজেলা": {
            "উত্তর ইউনিয়ন": ["উত্তর গ্রাম", "দক্ষিণ গ্রাম"]
        }
    };
}

function initLocationSelectors() {
    const divSelect = document.getElementById('division-select');
    divSelect.innerHTML = Object.keys(allDivisionsDistricts)
        .map(div => `<option value="${div}">${div}</option>`)
        .join('');
    onDivisionChange();
}

function onDivisionChange() {
    const divName = document.getElementById('division-select').value;
    const districts = allDivisionsDistricts[divName] || {};
    const distSelect = document.getElementById('district-select');
    distSelect.innerHTML = Object.keys(districts)
        .map(d => `<option value="${d}">${d} জেলা</option>`)
        .join('');
    onDistrictChange();
}

function onDistrictChange() {
    const distName = document.getElementById('district-select').value;
    const upazilaMap = getUpazilasForDistrict(distName);
    const upaNames = Object.keys(upazilaMap);

    const upaList = document.getElementById('upazila-suggestions');
    upaList.innerHTML = upaNames.map(u => `<option value="${u}"></option>`).join('');

    const upaInput = document.getElementById('upazila-input');
    upaInput.value = upaNames[0] || `${distName} সদর উপজেলা`;
    onUpazilaInput();
}

function onUpazilaInput() {
    const distName = document.getElementById('district-select').value;
    const upaVal = document.getElementById('upazila-input').value.trim();
    const upazilaMap = getUpazilasForDistrict(distName);

    const matchedUpaKey = Object.keys(upazilaMap).find(k => k === upaVal) || Object.keys(upazilaMap)[0];
    const unionMap = (matchedUpaKey && upazilaMap[matchedUpaKey]) ? upazilaMap[matchedUpaKey] : {
        [`${upaVal || distName} ইউনিয়ন`]: ["নিজ গ্রাম", "পূর্বপাড়া", "পশ্চিমপাড়া"]
    };

    const unionNames = Object.keys(unionMap);
    const unionList = document.getElementById('union-suggestions');
    unionList.innerHTML = unionNames.map(un => `<option value="${un}"></option>`).join('');

    const unionInput = document.getElementById('union-input');
    if (!unionNames.includes(unionInput.value.trim())) {
        unionInput.value = unionNames[0] || "";
    }
    onUnionInput();
}

function onUnionInput() {
    const distName = document.getElementById('district-select').value;
    const upaVal = document.getElementById('upazila-input').value.trim();
    const unionVal = document.getElementById('union-input').value.trim();
    const upazilaMap = getUpazilasForDistrict(distName);

    const matchedUpaKey = Object.keys(upazilaMap).find(k => k === upaVal) || Object.keys(upazilaMap)[0];
    const unionMap = (matchedUpaKey && upazilaMap[matchedUpaKey]) || {};
    const villages = unionMap[unionVal] || ["নিজ গ্রাম", "পূর্বপাড়া", "পশ্চিমপাড়া", "উত্তরপাড়া", "দক্ষিণপাড়া"];

    const villageList = document.getElementById('village-suggestions');
    villageList.innerHTML = villages.map(v => `<option value="${v}"></option>`).join('');

    const villageInput = document.getElementById('village-input');
    if (!villageInput.dataset.userTyped) {
        villageInput.value = villages[0] || "";
    }
    updateVillageInsight();
}

document.addEventListener('DOMContentLoaded', () => {
    const vInput = document.getElementById('village-input');
    if (vInput) {
        vInput.addEventListener('input', () => {
            vInput.dataset.userTyped = 'true';
            updateVillageInsight();
        });
    }
});

function applyLocationSelection() {
    const divName = document.getElementById('division-select').value;
    const distName = document.getElementById('district-select').value;
    const distInfo = allDivisionsDistricts[divName]?.[distName];

    updateVillageInsight();
    if (distInfo) {
        fetchWeather(distInfo.lat, distInfo.lon, distName);
    }
    closeLocationModal();
}

function updateVillageInsight() {
    const divName = document.getElementById('division-select').value;
    const distName = document.getElementById('district-select').value;
    const upaName = document.getElementById('upazila-input').value.trim() || `${distName} সদর উপজেলা`;
    const unionName = document.getElementById('union-input').value.trim() || "স্থানীয় ইউনিয়ন";
    const villageName = document.getElementById('village-input').value.trim() || "আপনার গ্রাম";

    const distInfo = allDivisionsDistricts[divName]?.[distName];
    const mainCrop = distInfo ? distInfo.crop : "মৌসুমি ফসল ও গবাদি পশু";

    document.getElementById('active-location-badge').textContent = `📍 ${distName}, ${villageName}`;
    document.getElementById('village-insight-title').textContent =
        `📍 ${divName} • ${distName} জেলা • ${upaName} • ${unionName} • ${villageName} গ্রাম`;

    document.getElementById('village-insight-body').innerHTML =
        `<b>${villageName}</b> গ্রামে এই মৌসুমে <b>${mainCrop}</b>-এর পাশাপাশি শাকসবজি, ফলদ গাছ এবং গবাদি পশু বা হাঁস-মুরগি পালনের বিষয়ে সতর্কতা মেনে চলুন। জমিতে সার, সেচ বা ওষুধ প্রয়োগের আগে সরাসরি আবহাওয়া দেখে নিন এবং স্থানীয় কৃষি বা প্রাণিসম্পদ অফিসে যোগাযোগ করুন।`;
}

// ==================== ৪. রিয়েল-টাইম আবহাওয়া ও ইন্টারেক্টিভ ম্যাপ ====================
let map;

function getAllDistrictMarkers() {
    const list = [];
    Object.keys(allDivisionsDistricts).forEach(div => {
        Object.keys(allDivisionsDistricts[div]).forEach(dist => {
            const info = allDivisionsDistricts[div][dist];
            list.push({ name: dist, lat: info.lat, lon: info.lon, crop: info.crop, icon: info.icon });
        });
    });
    return list;
}

function initMap() {
    map = L.map('bd-map').setView([23.75, 90.35], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap | বাংলার কৃষক'
    }).addTo(map);

    getAllDistrictMarkers().forEach(d => {
        const customIcon = L.divIcon({
            className: 'custom-agro-pin',
            html: `<div style="background:#16a34a; color:white; border:2px solid white; border-radius:50%; width:34px; height:34px; display:flex; align-items:center; justify-content:center; font-size:16px; box-shadow:0 3px 8px rgba(0,0,0,0.3); cursor:pointer;">${d.icon}</div>`,
            iconSize: [34, 34]
        });

        const marker = L.marker([d.lat, d.lon], { icon: customIcon }).addTo(map);
        marker.bindPopup(`
            <div style="font-family:'Hind Siliguri',sans-serif; text-align:center;">
                <b style="font-size:16px; color:#15803d;">📍 ${d.name} জেলা</b><br>
                <span style="font-size:13px;">প্রধান চাষ: <b>${d.crop}</b></span><br>
                <button onclick="fetchWeather(${d.lat}, ${d.lon}, '${d.name}')" style="margin-top:6px; background:#16a34a; color:white; border:none; padding:4px 10px; border-radius:8px; cursor:pointer; font-weight:bold;">
                    লাইভ আবহাওয়া দেখুন
                </button>
            </div>
        `);
    });
}

async function fetchWeather(lat, lon, districtName) {
    document.getElementById('selected-district-name').textContent = districtName;
    if (map) map.flyTo([lat, lon], 9);

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,rain,wind_speed_10m&hourly=precipitation_probability&timezone=Asia%2FDhaka&forecast_days=1`;
        const res = await fetch(url);
        const data = await res.json();

        const current = data.current;
        const temp = Math.round(current.temperature_2m);
        const humidity = current.relative_humidity_2m;
        const wind = current.wind_speed_10m;
        const currentHour = new Date().getHours();
        const rainProb = data.hourly.precipitation_probability[currentHour] || 0;

        document.getElementById('temp-val').textContent = temp;
        document.getElementById('rain-prob').textContent = rainProb + "%";
        document.getElementById('wind-speed').textContent = wind + " km/h";
        document.getElementById('humidity-val').textContent = humidity + "%";

        const alertBox = document.getElementById('smart-farming-alert');
        const adviceText = document.getElementById('farming-advice-text');
        const emojiEl = document.getElementById('weather-emoji');
        const descEl = document.getElementById('weather-desc');

        if (rainProb >= 50 || current.rain > 0) {
            emojiEl.textContent = "🌧️";
            descEl.textContent = "বৃষ্টির সম্ভাবনা বেশি";
            alertBox.className = "p-4 rounded-2xl bg-blue-600 text-white shadow-md";
            adviceText.textContent = `আজ ${districtName} এলাকায় বৃষ্টির সম্ভাবনা ${rainProb}%। এখন জমিতে সার বা স্প্রে করবেন না—বৃষ্টিতে ধুয়ে যেতে পারে। নিচু জমির পানি নিষ্কাশনের নালা পরিষ্কার রাখুন।`;
        } else if (temp >= 34) {
            emojiEl.textContent = "☀️";
            descEl.textContent = "চড়া রোদ ও গরম আবহাওয়া";
            alertBox.className = "p-4 rounded-2xl bg-amber-600 text-white shadow-md";
            adviceText.textContent = `তাপমাত্রা ${temp}°C। চড়া রোদে চারা রোপণ না করে বিকেলে রোদ পড়লে লাগান। গবাদি পশু ও হাঁস-মুরগিকে পর্যাপ্ত ঠান্ডা পানি দিন।`;
        } else {
            emojiEl.textContent = "🌤️";
            descEl.textContent = "চাষাবাদের জন্য চমৎকার আবহাওয়া";
            alertBox.className = "p-4 rounded-2xl bg-green-600 text-white shadow-md";
            adviceText.textContent = `আবহাওয়া অনুকূলে আছে (${temp}°C)। আজ বীজ বপন, চারা রোপণ, আগাছা পরিষ্কার ও পরিমিত সেচ দেওয়ার জন্য উপযুক্ত সময়।`;
        }
    } catch (error) {
        document.getElementById('farming-advice-text').textContent = "ইন্টারনেট সংযোগ পরীক্ষা করুন। আবহাওয়া লোড করা যায়নি।";
    }
}

function speakWeatherAdvice() {
    const district = document.getElementById('selected-district-name').textContent;
    const temp = document.getElementById('temp-val').textContent;
    const advice = document.getElementById('farming-advice-text').textContent;
    const text = `${district} জেলার বর্তমান তাপমাত্রা ${temp} ডিগ্রি সেলসিয়াস। ${advice}`;
    
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'bn-BD';
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
    } else {
        alert(text);
    }
}

// ==================== ৫. পর্যাপ্ত তালিকা + স্মার্ট সার্চ গাইড ====================
const sectionTitles = {
    crops: "🌾 ফসল ও বীজের ভাগ",
    fruits: "🥭 ফলের ভাগ",
    flowers: "🌻 ফুলের ভাগ",
    livestock: "🐄 গবাদি পশুর ভাগ",
    poultry: "🐓 হাঁস-মুরগি ও পাখির ভাগ"
};

const agroDatabase = {
    crops: [
        {
            name: "বোরো ধান",
            icon: "🌾",
            season: "শীত",
            month: "বীজতলা: কার্তিক-অগ্রহায়ণ | রোপণ: পৌষ-মাঘ",
            duration: "প্রায় ১৩০ - ১৫০ দিন (জাতভেদে কমবেশি হতে পারে)",
            lifespan: "এক মৌসুম",
            water: "চারা রোপণের পর জমিতে ২-৩ ইঞ্চি ছিপছিপে পানি রাখুন। দানা শক্ত হলে পানি শুকিয়ে ফেলুন।",
            fertilizer: "জৈব সার এবং জাত ও মাটি অনুযায়ী ইউরিয়া, টিএসপি, এমওপি, জিপসাম ও দস্তা সার।",
            medicine: "মাজরা পোকা ও ব্লাস্ট রোগে কৃষি কর্মকর্তার পরামর্শে অনুমোদিত বালাইনাশক বা ছত্রাকনাশক ব্যবহার করুন।",
            steps: ["১ম ধাপ: ৩০-৩৫ দিন বয়সী সুস্থ চারা রোপণ", "২য় ধাপ: প্রয়োজনমতো সেচ ও আগাছা পরিষ্কার", "৩য় ধাপ: কিস্তিতে ইউরিয়া সার প্রয়োগ", "৪র্থ ধাপ: ৮০% শিষ পাকলে ধান কাটা"]
        },
        {
            name: "আমন ধান",
            icon: "🌾",
            season: "বর্ষা",
            month: "বীজতলা: আষাঢ় | রোপণ: শ্রাবণ-ভাদ্র",
            duration: "প্রায় ১১০ - ১৪০ দিন",
            lifespan: "এক মৌসুম",
            water: "বর্ষায় অতিরিক্ত পানি জমলে নিষ্কাশন করুন; খরা হলে সম্পূরক সেচ দিন।",
            fertilizer: "পচা গোবর/কম্পোস্ট ও মাটি পরীক্ষা অনুযায়ী সুষম সার।",
            medicine: "পোকা বা রোগে স্থানীয় কৃষি অফিসের পরামর্শ অনুযায়ী ব্যবস্থা নিন।",
            steps: ["১ম ধাপ: ২৫-৩০ দিনের চারা রোপণ", "২য় ধাপ: আগাছা দমন", "৩য় ধাপ: থোড় ও ফুল আসার সময় আর্দ্রতা রক্ষা", "৪র্থ ধাপ: ধান পাকলে কাটা"]
        },
        {
            name: "আলু",
            icon: "🥔",
            season: "শীত",
            month: "রোপণ: কার্তিক-অগ্রহায়ণ",
            duration: "প্রায় ৮৫ - ১০০ দিন",
            lifespan: "এক মৌসুম",
            water: "রোপণের ২০-২৫ দিন পর প্রথম সেচ, এরপর মাটির অবস্থা বুঝে হালকা সেচ দিন।",
            fertilizer: "জৈব সার, ইউরিয়া, টিএসপি, এমওপি ও বোরন সার।",
            medicine: "নাবী ধ্বসা রোগে কুয়াশা/মেঘলা আবহাওয়ায় কৃষি পরামর্শে ছত্রাকনাশক স্প্রে করুন।",
            steps: ["১ম ধাপ: অঙ্কুরিত সুস্থ বীজ আলু রোপণ", "২য় ধাপ: ৩০-৩৫ দিনে মাটি তুলে দেওয়া", "৩য় ধাপ: নিয়মিত সেচ ও যত্ন", "৪র্থ ধাপ: আলু উত্তোলন"]
        },
        {
            name: "ভুট্টা",
            icon: "🌽",
            season: "শীত",
            month: "রবি: কার্তিক-অগ্রহায়ণ | খরিপ: ফাল্গুন-চৈত্র",
            duration: "প্রায় ১১০ - ১৩৫ দিন",
            lifespan: "এক মৌসুম",
            water: "হাঁটু সমান উচ্চতায়, মোচা আসার সময় ও দানা বাঁধার সময় সেচ দিন।",
            fertilizer: "জৈব সার, ইউরিয়া, টিএসপি, এমওপি, জিংক ও বোরন।",
            medicine: "ফল আর্মিওয়ার্ম পোকা দমনে ফেরোমন ফাঁদ ও কৃষি পরামর্শ নিন।",
            steps: ["১ম ধাপ: সারিতে বীজ বপন", "২য় ধাপ: ৩০-৩৫ দিনে সার ও মাটি উঁচু করা", "৩য় ধাপ: মোচা পুষ্ট হওয়া", "৪র্থ ধাপ: মোচা সংগ্রহ"]
        },
        {
            name: "গম",
            icon: "🌾",
            season: "শীত",
            month: "বপন: কার্তিক-অগ্রহায়ণ (নভেম্বর উত্তম)",
            duration: "প্রায় ১০৫ - ১১৫ দিন",
            lifespan: "এক মৌসুম",
            water: "চারা গজানোর ২০-২৫ দিনে, শীষ আসার সময় ও দানা গঠনের সময় হালকা সেচ দিন।",
            fertilizer: "জৈব সার, ইউরিয়া, টিএসপি ও এমওপি।",
            medicine: "মরিচা বা ব্লাস্ট রোগে কৃষি কর্মকর্তার পরামর্শে প্রতিরোধক ব্যবস্থা নিন।",
            steps: ["১ম ধাপ: সারিতে বীজ বপন", "২য় ধাপ: সময়মতো সেচ ও আগাছা পরিষ্কার", "৩য় ধাপ: শীষ পুষ্ট হওয়া", "৪র্থ ধাপ: গম কাটা ও মাড়াই"]
        },
        {
            name: "সরিষা",
            icon: "🌼",
            season: "শীত",
            month: "বপন: আশ্বিন-কার্তিক",
            duration: "প্রায় ৭৫ - ৯৫ দিন",
            lifespan: "এক মৌসুম",
            water: "ফুল আসার শুরুতে ও শুঁটি বাঁধার সময় হালকা সেচ দিন; জলাবদ্ধতা এড়ান।",
            fertilizer: "জৈব সার, ইউরিয়া, টিএসপি, এমওপি, সালফার ও বোরন।",
            medicine: "জাব পোকা দেখা দিলে কৃষি পরামর্শে নিরাপদ ব্যবস্থা নিন।",
            steps: ["১ম ধাপ: জমি তৈরি করে বীজ বপন", "২য় ধাপ: সেচ ও পাতা/শুঁটি পর্যবেক্ষণ", "৩য় ধাপ: ৭০-৮০% শুঁটি খড়ের রঙ হলে কাটা"]
        }
    ],
    fruits: [
        {
            name: "আম",
            icon: "🥭",
            season: "গ্রীষ্ম",
            month: "চারা: বৈশাখ-আষাঢ় ও ভাদ্র-আশ্বিন | ফল: জ্যৈষ্ঠ-আষাঢ়",
            duration: "কলমের গাছে ২-৪ বছরে ফল শুরু; মুকুল থেকে ফল ৯০-১২০ দিন",
            lifespan: "বহুবর্ষজীবী (৪০-৬০+ বছর)",
            water: "নতুন চারার শুষ্ক সময়ে পানি দিন; বড় গাছে গুটি বাঁধলে সেচ দিন।",
            fertilizer: "বর্ষার আগে ও পরে বয়স অনুযায়ী জৈব ও সুষম সার দিন।",
            medicine: "হপার পোকা ও অ্যানথ্রাকনোজ দমনে কৃষি পরামর্শে স্প্রে করুন।",
            steps: ["১ম ধাপ: চারা রোপণ", "২য় ধাপ: ডাল ছাঁটাই", "৩য় ধাপ: মুকুল ও গুটির যত্ন", "৪র্থ ধাপ: আম সংগ্রহ"]
        },
        {
            name: "পেয়ারা",
            icon: "🍈",
            season: "সারাবছর",
            month: "চারা: বৈশাখ-আষাঢ় ও আশ্বিন-কার্তিক",
            duration: "কলমের চারার ক্ষেত্রে প্রায় ৮-১২ মাসে ফলন শুরু",
            lifespan: "প্রায় ১৫ - ২০ বছর",
            water: "শুষ্ক সময়ে ১০-১৫ দিন পরপর পরিমিত সেচ দিন।",
            fertilizer: "জৈব সার ও সুষম এনপিকে সার দিন।",
            medicine: "মাছি পোকা থেকে বাঁচাতে ফল ব্যাগিং করুন।",
            steps: ["১ম ধাপ: চারা রোপণ ও খুঁটি দেওয়া", "২য় ধাপ: ডাল ছাঁটাই", "৩য় ধাপ: ফল ব্যাগিং", "৪র্থ ধাপ: ফল সংগ্রহ"]
        },
        {
            name: "কলা",
            icon: "🍌",
            season: "সারাবছর",
            month: "রোপণ: আশ্বিন-কার্তিক ও মাঘ-ফাল্গুন",
            duration: "প্রায় ১১ - ১৩ মাসে কাঁদি কাটার উপযোগী",
            lifespan: "মূল গাছ ১ বার; পাশের সুস্থ তেউড় থেকে পরবর্তী চক্র",
            water: "শীত-গ্রীষ্মে পরিমিত সেচ; বর্ষায় পানি জমতে দেবেন না।",
            fertilizer: "গোবর, এমওপি (পটাশ), টিএসপি ও ইউরিয়া।",
            medicine: "রোগমুক্ত চারা ব্যবহার করুন ও আক্রান্ত গাছ সরিয়ে ফেলুন।",
            steps: ["১ম ধাপ: সুস্থ তেউড় রোপণ", "২য় ধাপ: অতিরিক্ত তেউড় ছাটাই", "৩য় ধাপ: কাঁদির ঠেকনা দেওয়া", "৪র্থ ধাপ: কাঁদি কাটা"]
        },
        {
            name: "লিচু",
            icon: "🍒",
            season: "গ্রীষ্ম",
            month: "চারা: বৈশাখ-আষাঢ় ও ভাদ্র-আশ্বিন | ফল: বৈশাখ-জ্যৈষ্ঠ",
            duration: "কলমের গাছে ৩-৫ বছরে ফলন শুরু; গুটি থেকে ফল প্রায় ৬০-৭৫ দিন",
            lifespan: "বহুবর্ষজীবী গাছ",
            water: "ফল গুটি হওয়া থেকে পাকা পর্যন্ত নিয়মিত সেচ দিন, নইলে ফল ফাটে।",
            fertilizer: "বর্ষার শুরু ও শেষে জৈব সার ও সুষম সার দিন।",
            medicine: "মাকড় ও বাদুড়/পাখি থেকে রক্ষায় যত্ন নিন।",
            steps: ["১ম ধাপ: উঁচু জমিতে চারা রোপণ", "২য় ধাপ: ফল বাড়ার সময় সেচ", "৩য় ধাপ: পাকা লিচু সংগ্রহ"]
        },
        {
            name: "পেঁপে",
            icon: "PAPAYA",
            season: "সারাবছর",
            month: "চারা রোপণ: আশ্বিন-কার্তিক ও মাঘ-ফাল্গুন",
            duration: "চারা লাগানোর ৪-৫ মাসে ফুল ও প্রায় ৮-১০ মাসে ফল ধরা শুরু",
            lifespan: "প্রায় ৩ - ৫ বছর",
            water: "গোড়ায় পানি জমতে দেবেন না; শুষ্ক সময়ে পরিমিত সেচ দিন।",
            fertilizer: "জৈব সার, ইউরিয়া, টিএসপি ও এমওপি।",
            medicine: "পাপায়া রিংস্পট ভাইরাস থেকে বাঁচতে রোগমুক্ত চারা ও পরিচ্ছন্নতা রাখুন।",
            steps: ["১ম ধাপ: সুস্থ চারা রোপণ", "২য় ধাপ: পানি নিষ্কাশন ঠিক রাখা", "৩য় ধাপ: পাকা পেঁপে সংগ্রহ"]
        },
        {
            name: "তরমুজ",
            icon: "🍉",
            season: "গ্রীষ্ম",
            month: "বপন: মাঘ-ফাল্গুন",
            duration: "প্রায় ৭০ - ৯০ দিন",
            lifespan: "এক মৌসুম",
            water: "মাদা বা নালা দিয়ে প্রয়োজনমতো সেচ দিন; পাতা-ফলে পানি জলাবেন না।",
            fertilizer: "জৈব সার, টিএসপি, এমওপি ও পরিমিত ইউরিয়া।",
            medicine: "ফল ছিদ্রকারী পোকা ও ছত্রাক দমনে কৃষি পরামর্শ নিন।",
            steps: ["১ম ধাপ: মাদা তৈরি করে বীজ বপন", "২য় ধাপ: লতা ছড়ানো ও সেচ", "৩য় ধাপ: পাকা তরমুজ সংগ্রহ"]
        }
    ],
    flowers: [
        {
            name: "গাঁদা ফুল",
            icon: "🌼",
            season: "শীত",
            month: "চারা: আশ্বিন-কার্তিক ও মাঘ-ফাল্গুন",
            duration: "প্রায় ৪৫ - ৬০ দিনে ফুল তোলা শুরু",
            lifespan: "প্রায় ৪ - ৫ মাস",
            water: "মাটি শুকিয়ে এলে হালকা সেচ দিন।",
            fertilizer: "পচা গোবর/কম্পোস্ট ও সামান্য সুষম সার।",
            medicine: "মাকড় বা জাব পোকায় কৃষি পরামর্শে ব্যবস্থা নিন।",
            steps: ["১ম ধাপ: চারা রোপণ", "২য় ধাপ: ডগা পিঞ্চিং", "৩য় ধাপ: ফুল সংগ্রহ"]
        },
        {
            name: "গোলাপ ফুল",
            icon: "🌹",
            season: "সারাবছর",
            month: "চারা: আশ্বিন-কার্তিক (ছাঁটাই: অক্টোবর)",
            duration: "২-৩ মাস পর থেকেই ফুল শুরু",
            lifespan: "বহুবর্ষজীবী (৮-১০+ বছর)",
            water: "নিয়মিত পরিমিত পানি দিন; জলাবদ্ধতা নয়।",
            fertilizer: "জৈব সার, হাড়ের গুঁড়া ও সুষম সার।",
            medicine: "ছাঁটাইয়ের পর কাটা অংশে ছত্রাকনাশক পেস্ট দিন।",
            steps: ["১ম ধাপ: চারা রোপণ", "২য় ধাপ: ডাল ছাঁটাই", "৩য় ধাপ: ফুল তোলা"]
        },
        {
            name: "রজনীগন্ধা",
            icon: "🌸",
            season: "গ্রীষ্ম",
            month: "কন্দ রোপণ: চৈত্র-বৈশাখ",
            duration: "কন্দ লাগানোর প্রায় ৭৫ - ৯০ দিনে ফুলের স্টিক আসে",
            lifespan: "কন্দ থেকে নিয়মিত চক্র চলে",
            water: "মাটি শুকালে হালকা সেচ দিন।",
            fertilizer: "জৈব সার ও সুষম সার।",
            medicine: "কন্দ পচা রোধে পানি নিষ্কাশন রাখুন।",
            steps: ["১ম ধাপ: সুস্থ কন্দ রোপণ", "২য় ধাপ: পরিমিত সেচ", "৩য় ধাপ: ফুলের স্টিক কাটা"]
        },
        {
            name: "সূর্যমুখী",
            icon: "🌻",
            season: "শীত",
            month: "বপন: কার্তিক-অগ্রহায়ণ",
            duration: "প্রায় ৯০ - ১০৫ দিন",
            lifespan: "এক মৌসুম",
            water: "ফুল ও বীজ গঠনের সময় সেচ দিন।",
            fertilizer: "জৈব সার, ইউরিয়া, টিএসপি ও এমওপি।",
            medicine: "পোকা বা ছত্রাকে কৃষি পরামর্শ নিন।",
            steps: ["১ম ধাপ: বীজ বপন", "২য় ধাপ: সেচ ও যত্ন", "৩য় ধাপ: বীজ/ফুল সংগ্রহ"]
        }
    ],
    livestock: [
        {
            name: "গরু",
            icon: "🐄",
            season: "সারাবছর",
            month: "সারা বছর পালনযোগ্য",
            duration: "মোটাতাজাকরণ ৩-৪ মাস; গাভী দীর্ঘমেয়াদে দুধ দেয়",
            lifespan: "প্রায় ১৫ - ২০ বছর",
            water: "প্রতিদিন পর্যাপ্ত পরিষ্কার ও বিশুদ্ধ খাবার পানি দিন।",
            fertilizer: "খাবার: কাঁচা ঘাস, খড়, ভুসি, কুঁড়া, খৈল ও ভিটামিন-মিনারেল।",
            medicine: "পশু চিকিৎসকের পরামর্শে নিয়মিত কৃমিনাশক ও তড়কা, বাদলা, খুরা রোগের টিকা দিন।",
            steps: ["১ম ধাপ: শুকনো ও বায়ু চলাচলযুক্ত ঘর", "২য় ধাপ: টিকা ও কৃমিনাশক", "৩য় ধাপ: সুষম খাবার ও পানি"]
        },
        {
            name: "ছাগল",
            icon: "🐐",
            season: "সারাবছর",
            month: "সারা বছর (বর্ষায় বিশেষ যত্ন)",
            duration: "গর্ভকাল প্রায় ৫ মাস; বয়স-জাতভেদে ভিন্ন চক্র",
            lifespan: "প্রায় ১০ - ১২ বছর",
            water: "পরিষ্কার পানি দিন; ভেজা ঘাস/খাবার এড়িয়ে চলুন।",
            fertilizer: "খাবার: গাছের পাতা, ঘাস, ভুসি ও দানাদার খাবার।",
            medicine: "পশু চিকিৎসকের পরামর্শে পিপিআর টিকা ও কৃমিনাশক দিন।",
            steps: ["১ম ধাপ: শুকনো ঘর/মাচা", "২য় ধাপ: পিপিআর টিকা ও কৃমিনাশক", "৩য় ধাপ: খাবার ও যত্ন"]
        },
        {
            name: "মহিষ",
            icon: "🐃",
            season: "সারাবছর",
            month: "সারা বছর পালনযোগ্য",
            duration: "দীর্ঘমেয়াদি দুধ ও মাংস উৎপাদন",
            lifespan: "প্রায় ১৮ - ২৫ বছর",
            water: "পান করার বিশুদ্ধ পানি ও প্রয়োজনমতো গোসল/পানির ব্যবস্থা রাখুন।",
            fertilizer: "খাবার: ঘাস, খড়, ভুসি, খৈল ও লবণ/মিনারেল।",
            medicine: "চিকিৎসকের পরামর্শে নিয়মিত টিকা ও কৃমিনাশক দিন।",
            steps: ["১ম ধাপ: আরামদায়ক ঘর", "২য় ধাপ: নিয়মিত টিকা", "৩য় ধাপ: সুষম খাদ্য ও পানি"]
        },
        {
            name: "ভেড়া",
            icon: "🐑",
            season: "সারাবছর",
            month: "সারা বছর পালনযোগ্য",
            duration: "দ্রুত বংশবৃদ্ধি ও মাংস উৎপাদনে উপযোগী",
            lifespan: "প্রায় ১০ - ১২ বছর",
            water: "পরিষ্কার পানি দিন; জলাবদ্ধতা এড়ান।",
            fertilizer: "খাবার: ঘাস, লতা-পাতা ও পরিমিত দানাদার খাবার।",
            medicine: "চিকিৎসকের পরামর্শে টিকা ও কৃমিনাশক দিন।",
            steps: ["১ম ধাপ: শুকনো ঘর", "২য় ধাপ: কৃমিনাশক ও টিকা", "৩য় ধাপ: খাদ্য ও স্বাস্থ্য সুরক্ষা"]
        }
    ],
    poultry: [
        {
            name: "মুরগি (সোনালী ও দেশি)",
            icon: "🐓",
            season: "সারাবছর",
            month: "সারা বছর (শীতে ব্রুডিং তাপ ঠিক রাখুন)",
            duration: "সোনালী মুরগি প্রায় ৫৫-৬৫ দিনে বিক্রয়যোগ্য",
            lifespan: "প্রায় ৪ - ৬ বছর",
            water: "সবসময় বিশুদ্ধ পানি দিন।",
            fertilizer: "খাবার: স্টার্টার, গ্রোয়ার বা লেয়ার ফিড ও সুষম পুষ্টি।",
            medicine: "চিকিৎসকের নির্ধারিত সূচি অনুযায়ী রানীক্ষেত ও অন্যান্য টিকা দিন।",
            steps: ["১ম ধাপ: ব্রুডিং ও ঘর পরিষ্কার রাখা", "২য় ধাপ: সময়মতো টিকা", "৩য় ধাপ: খাবার ও ডিম/মাংস সংগ্রহ"]
        },
        {
            name: "হাঁস",
            icon: "🦆",
            season: "বর্ষা",
            month: "সারা বছর (বর্ষা ও হাওরে বিশেষ উপযোগী)",
            duration: "প্রায় ৪.৫ - ৫ মাস বয়স থেকে ডিম দেওয়া শুরু",
            lifespan: "প্রায় ৫ - ৭ বছর",
            water: "বিশুদ্ধ খাবার পানি ও সাঁতার/গোসলের ব্যবস্থা রাখুন।",
            fertilizer: "খাবার: হাঁসের ফিড, শস্যদানা ও ক্যালসিয়াম/খনিজ।",
            medicine: "চিকিৎসকের পরামর্শে ডাক প্লেগ ও ডাক কলেরা টিকা দিন।",
            steps: ["১ম ধাপ: নিরাপদ ঘর", "২য় ধাপ: টিকা প্রদান", "৩য় ধাপ: খাবার ও ডিম সংগ্রহ"]
        },
        {
            name: "কবুতর",
            icon: "🕊️",
            season: "সারাবছর",
            month: "সারা বছর পালনযোগ্য",
            duration: "প্রতি মাসে প্রায় ১ জোড়া বাচ্চা দেয়; ২৮ দিনে বাচ্চা বড় হয়",
            lifespan: "প্রায় ১০ - ১৫ বছর",
            water: "পরিষ্কার পানি ও গ্রিট/খনিজ দিন।",
            fertilizer: "খাবার: গম, ভুট্টা, সরিষা, মটর/ছোলা ভাঙা ও গ্রিট।",
            medicine: "চিকিৎসকের পরামর্শে নিয়মিত কৃমিনাশক ও টিকা দিন।",
            steps: ["১ম ধাপ: পরিষ্কার খোপ তৈরি", "২য় ধাপ: দানা ও পানি দেওয়া", "৩য় ধাপ: বাচ্চা ও খোপের যত্ন"]
        },
        {
            name: "কোয়েল পাখি",
            icon: "🐦",
            season: "সারাবছর",
            month: "সারা বছর (কম জায়গায় পালনযোগ্য)",
            duration: "প্রায় ৩৫-৪৫ দিনে মাংসের উপযোগী ও ৬-৭ সপ্তাহে ডিম পাড়া শুরু",
            lifespan: "প্রায় ২ - ৩ বছর",
            water: "ছোট পাত্রে বিশুদ্ধ পানি দিন; ডুবে যাওয়ার ঝুঁকি এড়ান।",
            fertilizer: "খাবার: পোল্ট্রি স্টার্টার/কোয়েল ফিড।",
            medicine: "ঘর পরিষ্কার রাখুন ও প্রয়োজনে পশু চিকিৎসকের পরামর্শ নিন।",
            steps: ["১ম ধাপ: খাঁচা/ঘর প্রস্তুত রাখা", "২য় ধাপ: ব্রুডিং ও সুষম খাবার", "৩য় ধাপ: ডিম বা পাখি সংগ্রহ"]
        }
    ]
};

let currentTab = 'crops';
let isGlobalSearching = false;
let lastGeneratedSearchItem = null;

function switchTab(tabName, btnElement) {
    currentTab = tabName;
    isGlobalSearching = false;
    document.getElementById('global-search-input').value = "";
    document.getElementById('clear-search-btn').classList.add('hidden');
    document.getElementById('global-search-status').classList.add('hidden');

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.classList.add('bg-white');
    });
    btnElement.classList.add('active');
    btnElement.classList.remove('bg-white');

    const grid = document.getElementById('content-grid');
    const tools = document.getElementById('tools-section');
    const filterBar = document.getElementById('filter-bar');

    if (tabName === 'tools') {
        grid.classList.add('hidden');
        filterBar.classList.add('hidden');
        tools.classList.remove('hidden');
    } else {
        grid.classList.remove('hidden');
        filterBar.classList.remove('hidden');
        tools.classList.add('hidden');
        document.getElementById('active-section-title').textContent = sectionTitles[tabName] || "তথ্য তালিকা";
        renderCurrentCategory();
    }
}

function buildSmartGuideForQuery(rawQuery) {
    const q = rawQuery.trim();
    const isAnimal = /গরু|ছাগল|মহিষ|ভেড়া|মুরগি|হাঁস|কবুতর|কোয়েল|পাখি|পশু|খামার/.test(q);
    if (isAnimal) {
        return {
            name: `${q} (খামার ও পালন নির্দেশিকা)`,
            icon: "🐾",
            season: "সারাবছর",
            month: "সারা বছর পালনযোগ্য (মৌসুম অনুযায়ী ঘর ও তাপমাত্রা নিয়ন্ত্রণ করুন)",
            duration: "বয়স, জাত ও উদ্দেশ্য (দুধ, মাংস বা ডিম) অনুযায়ী সময়কাল ভিন্ন হয়",
            lifespan: "প্রজাতি ও যত্নের ওপর নির্ভরশীল",
            water: "সবসময় বিশুদ্ধ ও পরিষ্কার পানি দিন; ভেজা বা দূষিত খাবার এড়িয়ে চলুন।",
            fertilizer: "খাবার: বয়স ও প্রজাতি অনুযায়ী সুষম খাবার, সবুজ ঘাস/শস্যদানা ও খনিজ-ভিটামিন।",
            medicine: "টিকা, কৃমিনাশক বা যেকোনো অসুস্থতায় উপজেলা প্রাণিসম্পদ অফিস বা পশু চিকিৎসকের পরামর্শ নিন।",
            steps: ["১ম ধাপ: পরিষ্কার ও নিরাপদ বাসস্থান", "২য় ধাপ: সুষম খাবার ও বিশুদ্ধ পানি", "৩য় ধাপ: চিকিৎসকের পরামর্শে টিকা ও স্বাস্থ্যসেবা"]
        };
    }
    return {
        name: `${q} (চাষাবাদ ও যত্ন নির্দেশিকা)`,
        icon: "🌱",
        season: "সারাবছর",
        month: "জাত ও এলাকা অনুযায়ী রবি, খরিপ বা উপযুক্ত মৌসুম নির্বাচন করুন",
        duration: "প্রজাতি ও জাতভেদে ফলন/উৎপাদনের সময়কাল কমবেশি হয়",
        lifespan: "মৌসুমি বা বহুবর্ষজীবী হতে পারে",
        water: "মাটির আর্দ্রতা বুঝে প্রয়োজনমতো সেচ দিন; গোড়ায় জলাবদ্ধতা এড়ান।",
        fertilizer: "জমি তৈরিতে জৈব সার এবং মাটি ও জাত অনুযায়ী সুষম সার দিন।",
        medicine: "পোকা বা রোগবালাই দেখা দিলে স্থানীয় কৃষি অফিসের পরামর্শ অনুযায়ী ব্যবস্থা নিন।",
        steps: ["১ম ধাপ: সুস্থ বীজ/চারা নির্বাচন ও জমি তৈরি", "২য় ধাপ: পরিমিত সেচ, সার ও আগাছা নিয়ন্ত্রণ", "৩য় ধাপ: সঠিক সময়ে ফসল/ফল/ফুল সংগ্রহ"]
    };
}

function handleGlobalSearch() {
    const rawQuery = document.getElementById('global-search-input').value.trim();
    const query = rawQuery.toLowerCase();
    const clearBtn = document.getElementById('clear-search-btn');
    const statusEl = document.getElementById('global-search-status');
    const grid = document.getElementById('content-grid');
    const tools = document.getElementById('tools-section');
    const filterBar = document.getElementById('filter-bar');

    if (!query) {
        clearGlobalSearch();
        return;
    }

    isGlobalSearching = true;
    clearBtn.classList.remove('hidden');
    grid.classList.remove('hidden');
    tools.classList.add('hidden');
    filterBar.classList.add('hidden');

    const allMatches = [];
    Object.keys(agroDatabase).forEach(catKey => {
        agroDatabase[catKey].forEach((item, idx) => {
            const searchableText = `${item.name} ${item.month} ${item.season} ${item.water} ${item.fertilizer} ${item.medicine}`.toLowerCase();
            if (searchableText.includes(query)) {
                allMatches.push({ category: catKey, index: idx, item });
            }
        });
    });

    statusEl.classList.remove('hidden');

    if (allMatches.length > 0) {
        statusEl.textContent = `"${rawQuery}" লিখে ${allMatches.length}টি তথ্য পাওয়া গেছে:`;
        grid.innerHTML = allMatches.map(({ category, index, item }) => renderCardHTML(item, category, index)).join('');
    } else {
        lastGeneratedSearchItem = buildSmartGuideForQuery(rawQuery);
        statusEl.textContent = `"${rawQuery}"-এর জন্য সাধারণ কৃষি/খামার নির্দেশিকা তৈরি করা হয়েছে (স্থানীয় কৃষি/প্রাণিসম্পদ অফিসের সাথে মিলিয়ে নিন):`;
        grid.innerHTML = renderCardHTML(lastGeneratedSearchItem, 'crops', -1);
    }
}

function clearGlobalSearch() {
    isGlobalSearching = false;
    lastGeneratedSearchItem = null;
    document.getElementById('global-search-input').value = "";
    document.getElementById('clear-search-btn').classList.add('hidden');
    document.getElementById('global-search-status').classList.add('hidden');
    if (currentTab !== 'tools') {
        document.getElementById('filter-bar').classList.remove('hidden');
        renderCurrentCategory();
    }
}

function renderCurrentCategory() {
    if (isGlobalSearching) {
        handleGlobalSearch();
        return;
    }

    const grid = document.getElementById('content-grid');
    const seasonVal = document.getElementById('season-filter').value;
    const items = agroDatabase[currentTab] || [];

    const filtered = items
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => seasonVal === 'all' || item.season === seasonVal || item.season === 'সারাবছর');

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-10 text-gray-500 text-xl font-bold">এই মৌসুমে আলাদা কোনো তালিকা নেই। "সব ঋতু ও মাস" সিলেক্ট করে দেখুন।</div>`;
        return;
    }

    grid.innerHTML = filtered.map(({ item, idx }) => renderCardHTML(item, currentTab, idx)).join('');
}

function renderCardHTML(item, category, idx) {
    const displayIcon = item.icon === "PAPAYA" ? "🍈" : item.icon;
    return `
        <div class="bg-white rounded-3xl p-6 border-2 border-green-200 hover:border-green-500 shadow-md hover:shadow-xl transition flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between mb-3">
                    <span class="text-5xl bg-green-50 p-3 rounded-2xl border border-green-200">${displayIcon}</span>
                    <span class="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full">
                        ${sectionTitles[category] || item.season}
                    </span>
                </div>
                <h3 class="text-2xl font-bold text-green-900 mb-2">${item.name}</h3>
                
                <div class="space-y-2 text-sm text-gray-700 bg-green-50/70 p-3.5 rounded-2xl border border-green-100">
                    <p><b>📅 উপযুক্ত সময়/মাস:</b> ${item.month}</p>
                    <p><b>⏳ ফলন/মেয়াদ কাল:</b> ${item.duration}</p>
                    <p><b>🔄 স্থায়িত্বকাল:</b> ${item.lifespan}</p>
                </div>

                <div class="mt-3 space-y-1.5 text-sm">
                    <p class="text-blue-800"><b>💧 পানি/সেচ/পানি:</b> ${item.water}</p>
                    <p class="text-amber-900"><b>🌱 সার/খাবার:</b> ${item.fertilizer}</p>
                </div>
            </div>

            <button onclick="openItemDetail('${category}', ${idx})" class="mt-5 w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2">
                <span>পূর্ণ পদ্ধতি ও ওষুধ দেখুন</span>
                <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    `;
}

function openItemDetail(category, index) {
    const item = index === -1 && lastGeneratedSearchItem ? lastGeneratedSearchItem : agroDatabase[category][index];
    if (!item) return;
    const displayIcon = item.icon === "PAPAYA" ? "🍈" : item.icon;
    const modalBody = document.getElementById('detail-modal-body');
    modalBody.innerHTML = `
        <div class="flex items-center gap-4 mb-4">
            <span class="text-6xl bg-green-100 p-4 rounded-3xl">${displayIcon}</span>
            <div>
                <span class="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">${sectionTitles[category] || "নির্দেশিকা"}</span>
                <h2 class="text-3xl font-bold text-green-900 mt-1">${item.name}</h2>
            </div>
        </div>
        <div class="space-y-3 text-base">
            <div class="p-3.5 bg-green-50 rounded-2xl border border-green-200">
                <b>📅 উপযুক্ত সময় ও মাস:</b> ${item.month}<br>
                <b>⏳ ফলন/উৎপাদনের সময়কাল:</b> ${item.duration}<br>
                <b>🔄 মোট স্থায়িত্বকাল:</b> ${item.lifespan}
            </div>
            <div class="p-3.5 bg-blue-50 rounded-2xl border border-blue-200 text-blue-950">
                <b>💧 পানি ও সেচ/পানীয় ব্যবস্থাপনা:</b> ${item.water}
            </div>
            <div class="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-amber-950">
                <b>🌾 সার ও খাবার/পুষ্টি:</b> ${item.fertilizer}
            </div>
            <div class="p-3.5 bg-red-50 rounded-2xl border border-red-200 text-red-950">
                <b>💊 রোগবালাই ও ওষুধ/টিকা নির্দেশিকা:</b> ${item.medicine}
            </div>
            <div class="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <b class="text-green-800 block mb-2">📋 ধাপে ধাপে করণীয়:</b>
                <ul class="space-y-1.5">
                    ${item.steps.map(s => `<li class="flex items-center gap-2"><span class="text-green-600">✔</span> ${s}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    document.getElementById('detail-modal').classList.remove('hidden');
}

function closeDetailModal() {
    document.getElementById('detail-modal').classList.add('hidden');
}

function calculateProfit() {
    const seed = parseFloat(document.getElementById('calc-seed').value) || 0;
    const care = parseFloat(document.getElementById('calc-care').value) || 0;
    const labor = parseFloat(document.getElementById('calc-labor').value) || 0;
    const sell = parseFloat(document.getElementById('calc-sell').value) || 0;

    const totalCost = seed + care + labor;
    const profit = sell - totalCost;
    const resEl = document.getElementById('calc-result');

    if (profit >= 0) {
        resEl.className = "p-4 bg-green-100 rounded-2xl border border-green-400 text-center font-bold text-lg text-green-900";
        resEl.innerHTML = `মোট খরচ: ${totalCost.toLocaleString('bn-BD')} টাকা | সম্ভাব্য নিট লাভ: <span class="text-green-700 text-xl">${profit.toLocaleString('bn-BD')} টাকা</span> 🎉`;
    } else {
        resEl.className = "p-4 bg-red-100 rounded-2xl border border-red-400 text-center font-bold text-lg text-red-900";
        resEl.innerHTML = `মোট খরচ: ${totalCost.toLocaleString('bn-BD')} টাকা | সম্ভাব্য লোকসান: ${Math.abs(profit).toLocaleString('bn-BD')} টাকা ⚠️`;
    }
}

window.onload = function() {
    initWelcomePopup();
    initAdminLiveFeeds();
    initLocationSelectors();
    initMap();
    fetchWeather(23.8103, 90.4125, "ঢাকা");
    renderCurrentCategory();

    setInterval(() => {
        const now = new Date();
        document.getElementById('live-clock').textContent = now.toLocaleTimeString('bn-BD');
    }, 1000);
};
