
const STORE_KEYS = {
    settings: 'multi_store_settings_v2',
    products: 'multi_store_products_v2',
    faq: 'multi_store_faq_v2',
    orders: 'multi_store_orders_v2',
    customers: 'multi_store_customers_v2',
    customer_session: 'multi_store_customer_session_v2'
};

const DEFAULT_STORE_SETTINGS = {
    active_theme: 'theme_crimson',
    site_title: 'আধুনিক ফ্যাশন ও পোশাক কালেকশন',
    site_subtitle: 'পছন্দের পোশাকের কালার, সাইজ ও পরিমাণ নির্বাচন করে সহজেই অর্ডার কনফার্ম করুন',
    logo_url: 'https://offer.dhakaborka.com/wp-content/uploads/2026/10/1780350238-gemini_generated_image_bk7y21bk7y21bk7y.webp',
    footer_text: 'Ismail Hossain',
    footer_link: 'https://wa.me/message/MTUF3TYZKTG4B1',
    site_location: 'Dhaka Bangladesh',
    hotline_phone: '09658085033',
    whatsapp_url: 'https://wa.me/message/MTUF3TYZKTG4B1',
    facebook_url: 'https://www.facebook.com/dhakaborkabd',
    youtube_url: 'https://www.youtube.com',
    instagram_url: '',
    tiktok_url: '',
    bkash_merchant_number: '01910919875',
    bkash_qr_url: 'https://offer.dhakaborka.com/wp-content/uploads/2026/10/bKash-Merchant-QR_01910919875_2026_10_08_01_06_37.jpg',
    fabric_badge_title: '✨ ১০০% প্রিমিয়াম কোয়ালিটি নিশ্চিত ✨',
    fabric_badge_desc: 'আমাদের প্রতিটি পোশাক বাছাইকৃত আরামদায়ক ও টেকসই ফেব্রিক্স দিয়ে তৈরি।',
    delivery_inside: 80,
    delivery_outside: 150,
    free_delivery_all: 0,
    order_cooldown_minutes: 1,
    telegram_bot_token: '8329131844:AAGhjx5mxK8djw2q2aqOIMRHqI2SQTneV2Q',
    telegram_chat_id: '8763624743',
    steadfast_api_key: '',
    steadfast_secret_key: '',
    steadfast_default_note: 'ডেলিভারি করার আগে কাস্টমারকে কল দিয়ে কনফার্ম হয়ে নেবেন।',
    terms_conditions: 'ওয়েবসাইট থেকে অর্ডার করার মাধ্যমে গ্রাহক আমাদের ক্যাশ অন ডেলিভারি, ডেলিভারি চার্জ এবং রিটার্ন নীতিমালায় সম্মত বলে গণ্য হবেন। স্টক ও মূল্য পূর্ব ঘোষণা ছাড়া পরিবর্তিত হতে পারে।',
    return_policy: 'ডেলিভারি ম্যানের সামনে প্রোডাক্ট চেক করে দেখবেন। পছন্দ না হলে বা ত্রুটি থাকলে ডেলিভারি চার্জ (ঢাকার ভেতরে ৮০ টাকা এবং ঢাকার বাইরে ১৫০ টাকা) প্রদান সাপেক্ষে রিটার্ন বা এক্সচেঞ্জ করার সুযোগ রয়েছে।',
    about_us: 'আমরা মানসম্মত পোশাক ও প্রয়োজনীয় ফ্যাশন পণ্য সাশ্রয়ী মূল্যে সারাদেশে ডেলিভারি দিয়ে থাকি। গ্রাহকের আস্থা ও পণ্যের গুণগত মান আমাদের প্রধান অগ্রাধিকার।'
};

const DEFAULT_STORE_PRODUCTS = [
    {
        id: 101,
        title: "প্রিমিয়াম কটন শার্ট",
        description: "১০০% সফট কটন ফেব্রিক্স, স্মার্ট রেগুলার ফিট।",
        numericPrice: 750,
        regularPrice: 990,
        variants: ["M", "L", "XL", "XXL"],
        images: [
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/09/received_1387280466207370.jpeg", color: "ব্ল্যাক" },
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/09/1785008063518-1.png", color: "জলপাই" }
        ]
    },
    {
        id: 102,
        title: "ক্যাজুয়াল টি-শার্ট কম্বো",
        description: "",
        numericPrice: 590,
        regularPrice: 790,
        variants: ["S", "M", "L", "XL"],
        images: [
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/09/1772308375-fb_img_17548106005151756119846.jpg", color: "কালো" },
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/09/1785008098574.png", color: "মেরুন" }
        ]
    },
    {
        id: 103,
        title: "স্টাইলিশ টু-পিস ড্রেস",
        description: "আরামদায়ক ড্রপ-শোল্ডার ডিজাইন ও নিখুঁত সেলাই।",
        numericPrice: 1150,
        regularPrice: 1450,
        variants: ["38", "40", "42", "44"],
        images: [
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/10/clean-1000037822.jpg", color: "কালো" },
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/10/clean-1000037820.jpg", color: "কলিজা" }
        ]
    },
    {
        id: 104,
        title: "ডেইলি ওয়্যার টপস",
        description: "",
        numericPrice: 650,
        regularPrice: 880,
        variants: ["S", "M", "L", "XL"],
        images: [
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/10/clean-1000040634.jpg", color: "কালো" },
            { url: "https://offer.dhakaborka.com/wp-content/uploads/2026/10/clean-1000037819.jpg", color: "জলপাই" }
        ]
    }
];

const DEFAULT_STORE_FAQ = [
    { q: "প্রশ্ন: আপনাদের পোশাকগুলোর ফেব্রিক্স কেমন?", a: "উত্তর: আমাদের প্রতিটি পোশাক মানসম্মত ও আরামদায়ক ফেব্রিক্স দিয়ে তৈরি করা হয়।" },
    { q: "প্রশ্ন: প্রোডাক্ট নেওয়ার পর সাইজ বা কালার পরিবর্তন করা যাবে?", a: "উত্তর: জি, সাইজ বা কালার পরিবর্তনের প্রয়োজন হলে ডেলিভারি চার্জ প্রদান সাপেক্ষে এক্সচেঞ্জ করার সুযোগ রয়েছে।" },
    { q: "প্রশ্ন: ডেলিভারি ম্যানের সামনে প্রোডাক্ট চেক করা যাবে কি?", a: "উত্তর: জি, ডেলিভারি ম্যানের সামনে প্রোডাক্ট চেক করে নেওয়ার অনুরোধ রইল। কোনো ত্রুটি থাকলে সাথে সাথে জানাবেন।" },
    { q: "প্রশ্ন: বিকাশ পেমেন্টে কি কোনো ছাড় আছে?", a: "উত্তর: জি, বিকাশ পেমেন্টে বিশেষ ডিসকাউন্ট সুবিধা রয়েছে এবং কোনো চার্জ ছাড়াই পেমেন্ট করতে পারবেন।" }
];

function loadSettingsData() {
    try { return { ...DEFAULT_STORE_SETTINGS, ...JSON.parse(localStorage.getItem(STORE_KEYS.settings) || '{}') }; }
    catch { return { ...DEFAULT_STORE_SETTINGS }; }
}
function saveSettingsData(obj) {
    localStorage.setItem(STORE_KEYS.settings, JSON.stringify(obj));
}
function loadProductsData() {
    try {
        const list = JSON.parse(localStorage.getItem(STORE_KEYS.products) || 'null');
        return Array.isArray(list) ? list : JSON.parse(JSON.stringify(DEFAULT_STORE_PRODUCTS));
    } catch { return JSON.parse(JSON.stringify(DEFAULT_STORE_PRODUCTS)); }
}
function saveProductsData(list) {
    localStorage.setItem(STORE_KEYS.products, JSON.stringify(list));
}
function loadFaqData() {
    try {
        const list = JSON.parse(localStorage.getItem(STORE_KEYS.faq) || 'null');
        return Array.isArray(list) && list.length ? list : JSON.parse(JSON.stringify(DEFAULT_STORE_FAQ));
    } catch { return JSON.parse(JSON.stringify(DEFAULT_STORE_FAQ)); }
}
function saveFaqData(list) {
    localStorage.setItem(STORE_KEYS.faq, JSON.stringify(list));
}
function loadOrdersData() {
    try {
        const list = JSON.parse(localStorage.getItem(STORE_KEYS.orders) || '[]');
        return Array.isArray(list) ? list : [];
    } catch { return []; }
}
function saveOrdersData(list) {
    localStorage.setItem(STORE_KEYS.orders, JSON.stringify(list));
}
function convertToBn(num) {
    const bnDigits = {'0':'০', '1':'১', '2':'২', '3':'৩', '4':'৪', '5':'৫', '6':'৬', '7':'৭', '8':'৮', '9':'৯'};
    return String(num ?? '').replace(/[0-9]/g, w => bnDigits[w]);
}
function toBnNumerals(num) {
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(num).padStart(2, '0').split('').map(d => bnDigits[d] || d).join('');
}
function escapeHtmlAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function removeNetlifyBadgeDom() {
    document.querySelectorAll('a, div, span, iframe').forEach(el => {
        const text = (el.innerText || el.textContent || '').trim();
        const href = el.getAttribute('href') || '';
        const src = el.getAttribute('src') || '';
        if (text.includes('Powered by Netlify') || href.includes('netlify.com') || src.includes('netlify.com/badge')) {
            if (text.length < 60) el.remove();
        }
    });
}
