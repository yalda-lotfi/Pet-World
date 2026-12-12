// load page
let change_b = false;
let arr_bass = [];
let count_product_bas = 0;
let arr_favs = [];
let fav_arr = [];

// ------ change theme

// نام کلیدی برای ذخیره حالت تم در مرورگر
const THEME_KEY = "petworld-theme";

// اعمال تم تاریک یا روشن به صفحه
function applyTheme(isDark) {

    // فعال یا غیرفعال کردن کلاس تم تاریک
    document.body.classList.toggle("dark-mode", isDark);

    // تعیین آیکون متناسب با حالت انتخاب‌شده
    const iconPath = "../assets/pic/" + (isDark ? "sun.png" : "moon_fill.png");

    // تغییر آیکون‌های تغییر تم در دسکتاپ و موبایل
    document.querySelectorAll("#moons, #moon").forEach(img => {
        img.src = iconPath;
    });
}

// تغییر حالت تم با کلیک روی آیکون
function change_theme() {

    // بررسی حالت فعلی صفحه
    const isDark = !document.body.classList.contains("dark-mode");

    // ذخیره حالت انتخاب‌شده در مرورگر
    try {
        localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (error) {}

    // اعمال تم جدید
    applyTheme(isDark);
}

// بازیابی تم ذخیره‌شده هنگام باز شدن صفحه
try {
    applyTheme(localStorage.getItem(THEME_KEY) === "dark");
} catch (error) {
    // در صورت بروز خطا، صفحه با تم روشن نمایش داده می‌شود
    applyTheme(false);
}
// --------------------------------------------------------------------------------------------
// -----------chat box
function closeChatBox() {
    document.getElementById("chatBox").classList.add("d-none");
}

window.addEventListener("load", () => {
    setTimeout(() => {
        const chatBox = document.getElementById("chatBox");
        const chatIcon = document.getElementById("chatIcon");

        if (window.innerWidth <= 576) {
            chatIcon.classList.remove("d-none");
        }
        else {
            chatBox.classList.remove("d-none");

            // close after 15 sec
            setTimeout(() => {
                chatBox.classList.add("d-none");
            }, 15000);
        }
    }, 5000); // show 5 sec after load
});
// timer

let doctors = 115;
let costumer = 1000;
let shipping = 1000;
let surgury = 500;
let d = c = sh = s = 0;

const counterdoc = () => {
    if (d < doctors) {
        d = d + 1;
        document.getElementById("doctors").innerHTML = d;
    }
    else {
        document.getElementById("doctors").innerHTML.doctors;
        clearInterval(first);
    }
}

const countercos = () => {
    if (c < costumer) {
        c = c + 1;
        document.getElementById("costumers").innerHTML = c;
    }
    else {
        document.getElementById("costumers").innerHTML.costumer;
        clearInterval(second);
    }
}

const countershi = () => {
    if (sh < shipping) {
        sh = sh + 1;
        document.getElementById("shipping").innerHTML = sh;
    }
    else {
        document.getElementById("shipping").innerHTML.shipping;
        clearInterval(third);
    }
}

const countersur = () => {
    if (s < surgury) {
        s = s + 1;
        document.getElementById("surgury").innerHTML = s;
    }
    else {
        document.getElementById("surgury").innerHTML.surgury;
        clearInterval(fourth);
    }
}



let first = setInterval(counterdoc, 35);
let second = setInterval(countercos, 0.01);
let third = setInterval(countershi, 0.00000001);
let fourth = setInterval(countersur, 8);
// end timer-------------------------------------------------------
// vet chat--------------------------------------------------------
const pet_options = document.querySelectorAll('.pet-option');

pet_options.forEach(option => {
    option.addEventListener('click', () => {
        pet_options.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
    });
});

// tab js --------------------------------------------------------
// ba click bar roy har tab ja be ja beshe
function showTab(tabId) {
    const triggerEl = document.querySelector(`[data-bs-target="#${tabId}"]`);
    const tab = new bootstrap.Tab(triggerEl);
    tab.show();
}
// سبد خرید: نگهداری در مرورگر برای حفظ اطلاعات پس از رفرش
const CART_STORAGE_KEY = 'petworld_cart_v1';
function readSavedCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        return Array.isArray(saved) ? saved.filter(x => x && x.name && Number(x.count) > 0) : [];
    } catch { return []; }
}
function saveCart() {
    try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(arr_bass)); } catch (e) { /* storage may be unavailable */ }
}
function formatMoney(amount) {
    return new Intl.NumberFormat('fa-IR').format(Number(amount) || 0) + ' تومان';
}
function refreshCartCount() {
    count_product_bas = arr_bass.reduce((sum, item) => sum + Number(item.count || 0), 0);
    updateCounter();
}
arr_bass = readSavedCart();
refreshCartCount();

function addToBasket(element) {
    const cardBody = element.closest('.card-body');
    const card = element.closest('.card');
    if (!cardBody || !card) return;
    const name = cardBody.querySelector('.card-title')?.innerText.trim() || 'محصول';
    const img = card.querySelector('img')?.src || '';
    const priceEl = card.querySelector('.product-price');
    const price = Number(priceEl?.dataset.price || 0);
    const existing = arr_bass.find(item => item.name === name);
    if (existing) {
        existing.count++;
        existing.price = price || existing.price || 0;
        existing.imgsrc = img || existing.imgsrc;
    } else {
        arr_bass.push({ name, imgsrc: img, count: 1, price });
    }
    refreshCartCount();
    saveCart();
    showTab('tab1');
    show_bas();
}

function show_bas() {
    const list = document.getElementById('listp');
    if (!list) return;
    list.innerHTML = '';
    const empty = document.getElementById('emptybas');
    const summary = document.getElementById('cartSummary');
    if (!arr_bass.length) {
        if (empty) empty.style.display = 'block';
        if (summary) summary.hidden = true;
        return;
    }
    if (empty) empty.style.display = 'none';
    if (summary) summary.hidden = false;
    arr_bass.forEach((item, i) => {
        const row = document.createElement('div');
        row.className = 'row_product_basket';
        const img = document.createElement('img'); img.src = item.imgsrc; img.alt = item.name;
        const info = document.createElement('div'); info.className = 'basket-item-info';
        const name = document.createElement('strong'); name.textContent = item.name;
        const price = document.createElement('small'); price.textContent = formatMoney(item.price);
        const subtotal = document.createElement('small'); subtotal.className = 'basket-subtotal'; subtotal.textContent = 'جمع: ' + formatMoney(item.price * item.count);
        info.append(name, price, subtotal);
        const minus = document.createElement('button'); minus.type = 'button'; minus.className = 'pmt_btn'; minus.textContent = item.count === 1 ? '×' : '−'; minus.setAttribute('aria-label', item.count === 1 ? 'حذف محصول' : 'کاهش تعداد'); minus.onclick = () => item.count === 1 ? removeItem(i) : decrement(i);
        const qty = document.createElement('span'); qty.className = 'quantity'; qty.textContent = new Intl.NumberFormat('fa-IR').format(item.count);
        const plus = document.createElement('button'); plus.type = 'button'; plus.className = 'pmt_btn'; plus.textContent = '+'; plus.setAttribute('aria-label','افزایش تعداد'); plus.onclick = () => increment(i);
        row.append(img, info, minus, qty, plus);
        list.appendChild(row);
    });
    const total = arr_bass.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.count || 0), 0);
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = formatMoney(total);
}
function removeItem(index) {
    arr_bass.splice(index, 1); refreshCartCount(); saveCart(); show_bas();
}
function decrement(index) {
    if (arr_bass[index] && arr_bass[index].count > 1) { arr_bass[index].count--; refreshCartCount(); saveCart(); show_bas(); }
}
function increment(index) {
    if (arr_bass[index]) { arr_bass[index].count++; refreshCartCount(); saveCart(); show_bas(); }
}
function updateCounter() {
    const counterElem = document.getElementById('counter');
    if (!counterElem) return;
    counterElem.style.opacity = count_product_bas <= 0 ? '0' : '1';
    counterElem.innerText = count_product_bas > 0 ? new Intl.NumberFormat('fa-IR').format(count_product_bas) : '';
}
window.addEventListener('DOMContentLoaded', () => {
    show_bas();
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
        if (!arr_bass.length) return;
        window.location.href = 'checkout.html';
    });
});

// ---------- fav pane js


function toggleFav(element) {
    let icon = element.querySelector("i");
    let card = element.closest(".card");
    let name = card.querySelector(".card-title").innerText;
    let img = card.querySelector("img").src;

    let index = fav_arr.findIndex(item => item.name === name);

    if (index === -1) {
        // Add to favorites
        fav_arr.push({ name: name, imgsrc: img });
        icon.classList.remove("fa-heart-o");
        icon.classList.add("fa-heart");
        icon.style.color = "red";
    } else {
        // Remove from favorites
        fav_arr.splice(index, 1);
        icon.classList.remove("fa-heart");
        icon.classList.add("fa-heart-o");
        icon.style.color = "";
    }

    showFav();
}

function showFav() {
    let favList = document.getElementById("favList");
    favList.innerHTML = '';

    if (fav_arr.length === 0) {
        document.getElementById("emptyFav").style.display = "block";
    } else {
        document.getElementById("emptyFav").style.display = "none";

        fav_arr.forEach((item, i) => {
            let row = document.createElement("div");
            row.classList.add("row_product_basket");
            row.innerHTML = `
                <img src="${item.imgsrc}">
                <span>${item.name}</span>
                <i class="fa fa-heart" style="color:red; cursor:pointer;" onclick="removeFav(${i})"></i>
            `;
            favList.appendChild(row);
        });
    }
}

function removeFav(index) {
    const removedItem = fav_arr[index];
    fav_arr.splice(index, 1);
    showFav();

    // Find the correct heart icon in the cards and reset it
    const allHearts = document.querySelectorAll('.card .fa');
    allHearts.forEach(icon => {
        const card = icon.closest('.card');
        const name = card.querySelector('.card-title').innerText;

        if (name === removedItem.name && icon.classList.contains('fa-heart')) {
            icon.classList.remove('fa-heart');
            icon.classList.add('fa-heart-o');
            icon.style.color = "";
        }
    });
}









// -------------------- جست‌وجوی محصولات --------------------
function normalizeSearchText(text) {
    return (text || "")
        .toString()
        .toLocaleLowerCase("fa")
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/\s+/g, " ")
        .trim();
}

function searchProducts() {
    const input = document.getElementById("inpt");
    const message = document.getElementById("searchMessage");
    const query = normalizeSearchText(input.value);
    const productCards = document.querySelectorAll(".d_products");
    let visibleCount = 0;

    productCards.forEach(product => {
        const searchableText = normalizeSearchText(product.innerText);
        const matches = query === "" || searchableText.includes(query);
        product.hidden = !matches;
        if (matches) visibleCount++;
    });

    // Hide the category title/container when none of its products match.
    document.querySelectorAll(".d_container").forEach(container => {
        const hasVisibleProducts = Array.from(container.querySelectorAll(".d_products"))
            .some(product => !product.hidden);
        container.hidden = !hasVisibleProducts;

        const heading = container.previousElementSibling;
        if (heading && heading.classList.contains("text-center")) {
            heading.hidden = !hasVisibleProducts;
        }
    });

    message.hidden = query === "" || visibleCount > 0;
    message.textContent = visibleCount === 0 && query !== ""
        ? `محصولی با عبارت «${input.value.trim()}» پیدا نشد.`
        : "";

    // Bring the matching products into view when a search is submitted.
    if (query !== "" && visibleCount > 0) {
        document.querySelector(".big").scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("inpt");
    const searchButton = document.getElementById("btn");

    if (searchInput && searchButton) {
        searchButton.addEventListener("click", searchProducts);
        searchInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                searchProducts();
            }
        });
        searchInput.addEventListener("input", () => {
            if (searchInput.value.trim() === "") searchProducts();
        });
    }
});
//دکمه خرید محصولات
document.addEventListener('click', function (event) {
    const buyButton = event.target.closest('.btn-shop');
    if (!buyButton) return;

    event.preventDefault(); // جلوگیری از رفتن به لینک خالی #

    if (typeof addToBasket === 'function') {
        addToBasket(buyButton); // استفاده از تابع اصلی سبد خرید موجود در shop.js
        window.location.href = 'checkout.html'; // رفتن به صفحه تسویه‌حساب
    } else {
        console.error('تابع addToBasket در shop.js پیدا نشد.');
    }
});

// اعتبارسنجی فرم Vet Chat
const vetForm = document.getElementById("vetChatForm");

if (vetForm) {
    const petName = document.getElementById("petName");
    const petPhone = document.getElementById("petPhone");
    const petProblem = document.getElementById("petProblem");

    function showVetError(input, errorId, message) {
        document.getElementById(errorId).textContent = message;
        input.classList.toggle("vet-invalid", message !== "");
    }

    function toEnglishDigits(value) {
        return value.replace(/[۰-۹]/g, digit =>
            "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)
        ).replace(/[٠-٩]/g, digit =>
            "٠١٢٣٤٥٦٧٨٩".indexOf(digit)
        );
    }

    vetForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let valid = true;

        // اعتبارسنجی نام پت
        if (petName.value.trim() === "") {
            showVetError(petName, "petNameError", "لطفاً نام پت خود را وارد کنید.");
            valid = false;
        } else {
            showVetError(petName, "petNameError", "");
        }

        // اعتبارسنجی شماره تلفن
        const phone = toEnglishDigits(petPhone.value.trim());

        if (phone === "") {
            showVetError(petPhone, "petPhoneError", "لطفاً شماره تلفن همراه را وارد کنید.");
            valid = false;
        } else if (!/^09\d{9}$/.test(phone)) {
            showVetError(petPhone, "petPhoneError", "شماره تلفن باید ۱۱ رقم و با ۰۹ شروع شود.");
            valid = false;
        } else {
            showVetError(petPhone, "petPhoneError", "");
        }

        // اعتبارسنجی توضیحات
        if (petProblem.value.trim() === "") {
            showVetError(petProblem, "petProblemError", "لطفاً مشکل پت خود را توضیح دهید.");
            valid = false;
        } else {
            showVetError(petProblem, "petProblemError", "");
        }

        // اعتبارسنجی انتخاب نوع پت
        const selectedPet = document.querySelector(".pet-option.selected");
        const petTypeError = document.getElementById("petTypeError");

        if (!selectedPet) {
            petTypeError.textContent = "لطفاً نوع پت خود را انتخاب کنید.";
            valid = false;
        } else {
            petTypeError.textContent = "";
        }

        if (valid) {
            alert("اطلاعات با موفقیت ثبت شد.");
            vetForm.reset();

            document.querySelectorAll(".pet-option").forEach(option => {
                option.classList.remove("selected");
            });
        }
    });

    // پاک شدن پیام خطا هنگام اصلاح فیلدها
    [petName, petPhone, petProblem].forEach(input => {
        input.addEventListener("input", function () {
            const error = document.getElementById(input.id + "Error");
            error.textContent = "";
            input.classList.remove("vet-invalid");
        });
    });

    document.querySelectorAll(".pet-option").forEach(option => {
        option.addEventListener("click", function () {
            document.getElementById("petTypeError").textContent = "";
        });
    });
}