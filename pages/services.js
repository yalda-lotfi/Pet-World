
document.addEventListener("DOMContentLoaded", () => {
    const SELLER_KEY = "petworld_seller_requests_v1";
    const GIFT_KEY = "petworld_demo_gift_cards_v1";

    function readSavedData(key) {
        try {
            const data = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }

    function saveData(key, item) {
        const items = readSavedData(key);
        items.push(item);
        localStorage.setItem(key, JSON.stringify(items));
    }

    function englishDigits(value) {
        return value
            .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
            .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));
    }

    // Seller form
    const sellerForm = document.getElementById("sellerForm");

    if (sellerForm) {
        sellerForm.addEventListener("submit", event => {
            event.preventDefault();

            const phoneInput = sellerForm.elements.sellerPhone;
            const phone = englishDigits(phoneInput.value).replace(/\s/g, "");

            if (!/^09\d{9}$/.test(phone)) {
                document.getElementById("sellerMessage").textContent =
                    "شماره تماس باید ۱۱ رقم و با 09 شروع شود.";
                phoneInput.focus();
                return;
            }

            const request = {
                id: "SELL-" + Date.now(),
                name: sellerForm.elements.sellerName.value.trim(),
                phone,
                category: sellerForm.elements.sellerCategory.value,
                description: sellerForm.elements.sellerDescription.value.trim(),
                createdAt: new Date().toISOString()
            };

            try {
                saveData(SELLER_KEY, request);
                document.getElementById("sellerMessage").textContent =
                    "درخواست همکاری آزمایشی با موفقیت ثبت شد.";
                sellerForm.reset();
            } catch {
                document.getElementById("sellerMessage").textContent =
                    "ذخیره اطلاعات انجام نشد. فضای ذخیره‌سازی مرورگر را بررسی کن.";
            }
        });
    }

    // Gift card preview
    const giftForm = document.getElementById("giftForm");

   if (giftForm) {
    const amount = document.getElementById("giftAmount");
    const sender = document.getElementById("giftSender");
    const receiver = document.getElementById("giftReceiver");
    const message = document.getElementById("giftMessage");

    function updateGiftPreview() {
        const selectedAmount = Number(amount.value).toLocaleString("fa-IR");

        document.getElementById("previewAmount").textContent =
            selectedAmount + " تومان";

        document.getElementById("previewReceiver").textContent =
            receiver.value.trim() || "دوست عزیزم";

        document.getElementById("previewMessage").textContent =
            message.value.trim() || "با آرزوی لحظاتی شاد برای تو و کوچولوت ❤️";
    }

    [amount, receiver, message].forEach(element => {
        element.addEventListener("input", updateGiftPreview);
        element.addEventListener("change", updateGiftPreview);
    });

    updateGiftPreview();

    function showGiftError(input, errorId, text) {
        document.getElementById(errorId).textContent = text;
        input.classList.toggle("gift-invalid", text !== "");
    }

    function validateGiftForm() {
        let valid = true;

        if (sender.value.trim() === "") {
            showGiftError(sender, "giftSenderError",
                "لطفاً نام فرستنده را وارد کنید.");
            valid = false;
        } else {
            showGiftError(sender, "giftSenderError", "");
        }

        if (receiver.value.trim() === "") {
            showGiftError(receiver, "giftReceiverError",
                "لطفاً نام دریافت‌کننده را وارد کنید.");
            valid = false;
        } else {
            showGiftError(receiver, "giftReceiverError", "");
        }

        return valid;
    }

    [sender, receiver].forEach(input => {
        input.addEventListener("input", function () {
            if (input.value.trim() !== "") {
                const errorId = input.id + "Error";
                showGiftError(input, errorId, "");
            }
        });
    });

    giftForm.addEventListener("submit", event => {
        event.preventDefault();

        document.getElementById("giftStatus").textContent = "";

        if (!validateGiftForm()) {
            return;
        }

        const gift = {
            id: "GIFT-" + Date.now(),
            amount: Number(amount.value),
            sender: sender.value.trim(),
            receiver: receiver.value.trim(),
            message: message.value.trim(),
            createdAt: new Date().toISOString()
        };

        try {
            saveData(GIFT_KEY, gift);

            document.getElementById("giftStatus").textContent =
                "کارت هدیه آزمایشی با موفقیت ثبت شد. کد کارت: " + gift.id;

            giftForm.reset();
            updateGiftPreview();

        } catch {
            document.getElementById("giftStatus").textContent =
                "ذخیره کارت انجام نشد. فضای ذخیره‌سازی مرورگر را بررسی کن.";
        }
    });
}
});
