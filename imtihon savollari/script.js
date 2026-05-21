// --- 1. Top Banner Slider (Eng yuqoridagi xabar) ---
const topBannerMessages = [
    "Shahringizga bepul yetkazib beramiz!",
    "Hafta oxirigacha barcha kiyimlarga -30% chegirma!",
    "Muddatli to'lovga xarid qiling — 0% oldindan to'lov!"
];

let currentTopBannerIndex = 0;
const topBannerContent = document.getElementById('top-banner-content');

function updateTopBanner() {
    // Silliq o'tish uchun opacity'ni 0 qilamiz
    topBannerContent.style.opacity = 0;

    // Matnni almashtirish uchun biroz kutamiz
    setTimeout(() => {
        topBannerContent.textContent = topBannerMessages[currentTopBannerIndex];
        // Opacity'ni yana 1 qilamiz
        topBannerContent.style.opacity = 1;
        // Keyingi xabarga o'tamiz
        currentTopBannerIndex = (currentTopBannerIndex + 1) % topBannerMessages.length;
    }, 500); // 0.5 soniya kutish
}

// Birinchi marta chiqarish
updateTopBanner();
// Har 4 soniyada almashtirib turish
setInterval(updateTopBanner, 4000);


// --- 2. Asosiy Slider (Banner) Logikasi ---
const mainSlider = document.getElementById('main-slider');
const dotsContainer = document.getElementById('main-slider-dots');
const slides = document.querySelectorAll('.main-slide');
let currentMainSlideIndex = 0;

// Nuqtalarni (dots) yaratish
slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToMainSlide(i));
    dotsContainer.appendChild(dot);
});

function updateMainDots() {
    document.querySelectorAll('#main-slider-dots .dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentMainSlideIndex);
    });
}

function goToMainSlide(index) {
    currentMainSlideIndex = index;
    mainSlider.style.transform = `translateX(-${currentMainSlideIndex * 100}%)`;
    updateMainDots();
}

// Avtomatik aylanish (har 5 soniyada)
setInterval(() => {
    currentMainSlideIndex = (currentMainSlideIndex + 1) % slides.length;
    goToMainSlide(currentMainSlideIndex);
}, 5000);


// --- 3. Mahsulotlarni chiqarish ---
const products = [
    { name: "Smartfon iPhone 15 Pro Max 256GB Black", price: "18 500 000" },
    { name: "Noutbuk Apple MacBook Air 13 M2 8/256GB", price: "12 200 000" },
    { name: "Simsiz quloqchin Apple AirPods Pro 2", price: "2 900 000" },
    { name: "Aqlli soat Apple Watch Series 9", price: "5 100 000" },
    { name: "Televizor Samsung 55' UHD 4K Smart TV", price: "6 800 000" },
    { name: "Robot-changyutgich Xiaomi Mi Robot", price: "2 500 000" }
];

const list = document.getElementById('product-list');

products.forEach(p => {
    list.innerHTML += `
        <div class="card">
            <div class="card-img"><i class="fas fa-box-open fa-3x"></i></div>
            <p class="product-name">${p.name}</p>
            <p class="price">${p.price} so'm</p>
            <button class="add-btn" onclick="addToCart()"><i class="fas fa-cart-plus"></i></button>
        </div>
    `;
});

// --- 4. Savat funksiyasi ---
let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
}