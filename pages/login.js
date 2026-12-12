(() => {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const form = $("auth-form");
    const tabs = { register: $("register-tab"), login: $("login-tab") };
    const state = { mode: "register" };

    function normalizeDigits(value) {
        return value.replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
                    .replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
    }
    function cleanPhone(value) {
        let phone = normalizeDigits(value).replace(/[\s\-()]/g, "");
        if (phone.startsWith("+98")) phone = "0" + phone.slice(3);
        if (phone.startsWith("0098")) phone = "0" + phone.slice(4);
        return phone;
    }
    function validIranPhone(value) { return /^09\d{9}$/.test(cleanPhone(value)); }
    function showError(id, message) {
        const el = $(id);
        if (el) el.textContent = message || "";
        const field = el?.closest(".field");
        const wrap = field?.querySelector(".input-wrap");
        if (wrap) wrap.classList.toggle("invalid", Boolean(message));
    }
    function clearErrors() {
        ["name-error", "family-error", "phone-error", "password-error", "repeat-error"].forEach(id => showError(id, ""));
        $("form-message").className = "form-message";
        $("form-message").textContent = "";
    }
    function message(text, type) {
        const el = $("form-message");
        el.textContent = text;
        el.className = `form-message show ${type}`;
    }
    function setMode(mode) {
        state.mode = mode;
        const isRegister = mode === "register";
        $("name-fields").hidden = !isRegister;
        $("repeat-field").hidden = !isRegister;
        $("auth-title").textContent = isRegister ? "ساخت حساب کاربری" : "ورود به پت‌ورلد";
        $("auth-subtitle").textContent = isRegister
            ? "برای تجربه‌ی بهتر خرید، اطلاعاتت رو وارد کن."
            : "شماره موبایل و رمز عبورت رو وارد کن.";
        $("submit-label").textContent = isRegister ? "ساخت حساب نمایشی" : "ورود";
        $("txt_pass").setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
        $("txt_repass").required = isRegister;
        $("txt_name").required = isRegister;
        $("txt_lname").required = isRegister;
        $("repeat-field").hidden = !isRegister;
        tabs.register.classList.toggle("active", isRegister);
        tabs.login.classList.toggle("active", !isRegister);
        tabs.register.setAttribute("aria-selected", String(isRegister));
        tabs.login.setAttribute("aria-selected", String(!isRegister));
        $("switch-prompt").textContent = isRegister ? "قبلاً ثبت‌نام کردی؟" : "حساب کاربری نداری؟";
        $("switch-mode").textContent = isRegister ? "وارد شو" : "ثبت‌نام کن";
        clearErrors();
    }
    function updateStrength() {
        const value = $("txt_pass").value;
        let score = 0;
        if (value.length >= 8) score++;
        if (/[a-z]/.test(value) || /[آ-ی]/.test(value)) score++;
        if (/[A-Z]/.test(value)) score++;
        if (/\d/.test(normalizeDigits(value))) score++;
        if (/[^A-Za-z0-9آ-ی۰-۹]/.test(value)) score++;
        const bar = $("strength-bar");
        const label = $("strength-label");
        const levels = [
            { width: "0%", color: "#eee5f3", text: "قدرت رمز عبور" },
            { width: "25%", color: "#e05a68", text: "خیلی ضعیف" },
            { width: "45%", color: "#e89a45", text: "ضعیف" },
            { width: "65%", color: "#d7b63e", text: "متوسط" },
            { width: "82%", color: "#78ad6c", text: "خوب" },
            { width: "100%", color: "#319b69", text: "قوی" }
        ];
        const level = value ? Math.max(1, score) : 0;
        bar.style.width = levels[level].width;
        bar.style.backgroundColor = levels[level].color;
        label.textContent = levels[level].text;
    }
    function validateRegister() {
        clearErrors();
        let valid = true;
        const name = $("txt_name").value.trim();
        const family = $("txt_lname").value.trim();
        const phone = cleanPhone($("txt_num").value);
        const pass = $("txt_pass").value;
        const repeat = $("txt_repass").value;
        if (name.length < 2) { showError("name-error", "نام باید حداقل ۲ حرف داشته باشد."); valid = false; }
        if (family.length < 2) { showError("family-error", "نام خانوادگی باید حداقل ۲ حرف داشته باشد."); valid = false; }
        if (!validIranPhone(phone)) { showError("phone-error", "شماره موبایل معتبر وارد کن؛ مثل 09123456789."); valid = false; }
        if (pass.length < 8 || pass.length > 64) { showError("password-error", "رمز عبور باید بین ۸ تا ۶۴ کاراکتر باشد."); valid = false; }
        if (repeat !== pass || !repeat) { showError("repeat-error", "تکرار رمز عبور با رمز اصلی یکسان نیست."); valid = false; }
        return valid ? { name, family, phone, pass } : null;
    }

    tabs.register.addEventListener("click", () => setMode("register"));
    tabs.login.addEventListener("click", () => setMode("login"));
    $("switch-mode").addEventListener("click", () => setMode(state.mode === "register" ? "login" : "register"));
    $("txt_num").addEventListener("input", () => {
        const cleaned = normalizeDigits($("txt_num").value).replace(/[^\d+()\-\s]/g, "");
        $("txt_num").value = cleaned.slice(0, 16);
        showError("phone-error", "");
    });
    $("txt_pass").addEventListener("input", updateStrength);
    $("txt_repass").addEventListener("input", () => showError("repeat-error", ""));
    document.querySelectorAll(".password-toggle").forEach(button => {
        button.addEventListener("click", () => {
            const input = $(button.dataset.target);
            const reveal = input.type === "password";
            input.type = reveal ? "text" : "password";
            button.setAttribute("aria-label", reveal ? "پنهان کردن رمز عبور" : "نمایش رمز عبور");
            button.innerHTML = `<i class="bi ${reveal ? "bi-eye-slash" : "bi-eye"}" aria-hidden="true"></i>`;
        });
    });
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearErrors();
        if (state.mode === "login") {
            const phone = cleanPhone($("txt_num").value);
            if (!validIranPhone(phone)) showError("phone-error", "شماره موبایل معتبر وارد کن؛ مثل 09123456789.");
            if (!$("txt_pass").value) showError("password-error", "رمز عبور را وارد کن.");
            if (validIranPhone(phone) && $("txt_pass").value) {
                message("ورود واقعی هنوز فعال نیست؛ این سایت برای بررسی رمز و حساب‌ها به سرویس احراز هویت نیاز دارد. رمز عبور ذخیره یا ارسال نشد.", "error");
            }
            return;
        }
        const data = validateRegister();
        if (!data) return;
        // Demo only: save profile data, never save the password.
        try {
            localStorage.setItem("username", data.name);
            localStorage.setItem("userfamily", data.family);
            localStorage.setItem("usermobile", data.phone);
            sessionStorage.setItem("petworldDemoSession", "active");
            window.location.href = "welcome.html";
        } catch (error) {
            message("مرورگر اجازه‌ی ذخیره‌ی اطلاعات نمایشی را نداد. تنظیمات مرورگر را بررسی کن.", "error");
        }
    });

   
// هماهنگ‌سازی تم با سایر صفحات سایت
const THEME_KEY = "petworld-theme";

function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);

    document.querySelectorAll("#moons, #moon").forEach(img => {
        img.src = isDark
            ? "../assets/pic/sun.png"
            : "../assets/pic/moon_fill.png";
    });
}

window.change_theme = function () {
    const isDark = !document.body.classList.contains("dark-mode");

    try {
        localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (error) {}

    applyTheme(isDark);
};

// بازیابی تم ذخیره‌شده
try {
    applyTheme(localStorage.getItem(THEME_KEY) === "dark");
} catch (error) {
    applyTheme(false);
}
// بازیابی تم ذخیره‌شده
applyTheme(localStorage.getItem(THEME_KEY) === "dark");

    setMode("register");
})();
