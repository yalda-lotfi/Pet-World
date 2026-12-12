
const CART_KEY = 'petworld_cart_v1';
const ORDER_KEY = 'petworld_demo_orders_v1';

const digitsMap = {
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
    '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9'
};

const faNumber = n => new Intl.NumberFormat('fa-IR').format(Number(n) || 0);
const money = n => faNumber(n) + ' تومان';

function normalizeDigits(value) {
    return String(value || '').replace(/[۰-۹٠-٩]/g, ch => digitsMap[ch] || ch);
}

function getCart() {
    try {
        const x = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        return Array.isArray(x) ? x.filter(i => i && i.name && Number(i.count) > 0) : [];
    } catch {
        return [];
    }
}

let cart = getCart();

const content = document.getElementById('checkoutContent');
const emptyMessage = document.getElementById('emptyCartMessage');
const form = document.getElementById('checkoutForm');
const phone = document.getElementById('customerPhone');
const nameInput = document.getElementById('customerName');
const addressInput = document.getElementById('customerAddress');

// نمایش خطا و قرمز کردن کادر فیلد
function setError(id, text) {
    const errorElement = document.getElementById(id);
    errorElement.textContent = text;

    const field = errorElement.closest('.field');
    const input = field.querySelector('.form-control');

    input.classList.toggle('reservation-invalid', text !== '');
}

function total() {
    return cart.reduce((s, i) => s + (Number(i.price) || 0) * (Number(i.count) || 0), 0);
}

function renderSummary() {
    const list = document.getElementById('orderItems');
    list.innerHTML = '';

    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'checkout-item';

        const img = document.createElement('img');
        img.src = item.imgsrc || '';
        img.alt = item.name;

        const info = document.createElement('div');
        info.className = 'checkout-item-info';

        const name = document.createElement('strong');
        name.textContent = item.name;

        const detail = document.createElement('small');
        detail.textContent = faNumber(item.count) + ' عدد × ' + money(item.price);

        info.append(name, detail);

        const sum = document.createElement('div');
        sum.className = 'checkout-item-total';
        sum.textContent = money((Number(item.price) || 0) * (Number(item.count) || 0));

        row.append(img, info, sum);
        list.append(row);
    });

    document.getElementById('subtotal').textContent = money(total());
    document.getElementById('grandTotal').textContent = money(total());
}

function validate() {
    let ok = true;

    const name = nameInput.value.trim();
    const address = addressInput.value.trim();
    const normalized = normalizeDigits(phone.value).replace(/\D/g, '');

    phone.value = normalized;

    setError('nameError', '');
    setError('phoneError', '');
    setError('addressError', '');

    if (name.length < 3) {
        setError('nameError', 'لطفاً نام و نام خانوادگی را کامل وارد کن.');
        ok = false;
    }

    if (!/^09\d{9}$/.test(normalized)) {
        setError('phoneError', 'شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.');
        ok = false;
    }

    if (address.length < 10) {
        setError('addressError', 'لطفاً آدرس کامل‌تری وارد کن.');
        ok = false;
    }

    return ok;
}

// با تایپ در فیلد نام، خطای آن پاک می‌شود
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length >= 3) {
        setError('nameError', '');
    }
});

// با تایپ در فیلد موبایل، خطای آن پاک می‌شود
phone.addEventListener('input', () => {
    const digits = normalizeDigits(phone.value).replace(/\D/g, '').slice(0, 11);
    phone.value = digits;

    if (/^09\d{9}$/.test(digits)) {
        setError('phoneError', '');
    }
});

phone.addEventListener('paste', event => {
    event.preventDefault();
    phone.value = normalizeDigits(
        (event.clipboardData || window.clipboardData).getData('text')
    ).replace(/\D/g, '').slice(0, 11);

    if (/^09\d{9}$/.test(phone.value)) {
        setError('phoneError', '');
    }
});

// با تایپ در آدرس، خطای آن پاک می‌شود
addressInput.addEventListener('input', () => {
    if (addressInput.value.trim().length >= 10) {
        setError('addressError', '');
    }
});

if (!cart.length) {
    content.hidden = true;
    emptyMessage.hidden = false;
} else {
    renderSummary();
}

form.addEventListener('submit', event => {
    event.preventDefault();

    if (!cart.length) {
        content.hidden = true;
        emptyMessage.hidden = false;
        return;
    }

    if (!validate()) {
        const firstError = document.querySelector('.field-error:not(:empty)');
        if (firstError) {
            firstError.closest('.field').querySelector('input,textarea').focus();
        }
        return;
    }

    const order = {
        number: 'PW-' + Date.now().toString().slice(-8),
        createdAt: new Date().toISOString(),
        customer: {
            name: nameInput.value.trim(),
            phone: phone.value,
            address: addressInput.value.trim()
        },
        items: cart.map(i => ({
            name: i.name,
            count: i.count,
            price: i.price,
            imgsrc: i.imgsrc
        })),
        total: total(),
        status: 'demo-only'
    };

    try {
        const orders = JSON.parse(localStorage.getItem(ORDER_KEY) || '[]');
        orders.push(order);
        localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
        localStorage.removeItem(CART_KEY);
    } catch (e) {}

    content.hidden = true;

    const success = document.getElementById('orderSuccess');
    success.hidden = false;
    success.innerHTML = '';

    const icon = document.createElement('div');
    icon.className = 'success-icon';
    icon.textContent = '✓';

    const h = document.createElement('h2');
    h.textContent = 'سفارش آزمایشی ثبت شد';

    const p = document.createElement('p');
    p.textContent = 'ممنون ' + order.customer.name +
        ' عزیز! روند ثبت سفارش با موفقیت کامل شد. این سفارش نمایشی است و به فروشنده ارسال نشده.';

    const numberLabel = document.createElement('div');
    numberLabel.textContent = 'شماره سفارش';

    const number = document.createElement('div');
    number.className = 'order-number';
    number.textContent = order.number;

    const actions = document.createElement('div');
    actions.className = 'success-actions';

    const shop = document.createElement('a');
    shop.href = 'shop.html';
    shop.className = 'primary-action';
    shop.textContent = 'بازگشت به فروشگاه';

    const home = document.createElement('a');
    home.href = '../index.html';
    home.className = 'secondary-action';
    home.textContent = 'صفحه اصلی';

    actions.append(shop, home);
    success.append(icon, h, p, numberLabel, number, actions);

    window.scrollTo({ top: 0, behavior: 'smooth' });
});
