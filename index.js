// load page
let change_b = false;
// ------ change theme

// نام کلیدی برای ذخیره حالت تم در مرورگر
const THEME_KEY = "petworld-theme";

// اعمال تم تاریک یا روشن به صفحه
function applyTheme(isDark) {

    // تعیین مسیر آیکون‌ها با توجه به محل قرارگیری صفحه
    const assetPath = window.location.pathname.includes('/pages/')
        ? '../assets/pic/'
        : 'assets/pic/';

    // فعال یا غیرفعال کردن کلاس تم تاریک
    document.body.classList.toggle("dark-mode", isDark);

    // تغییر آیکون ماه و خورشید
    document.querySelectorAll("#moons, #moon").forEach(img => {
        img.src = assetPath + (isDark ? "sun.png" : "moon_fill.png");
    });
}

// تغییر حالت تم با کلیک روی دکمه
function change_theme() {

    // بررسی حالت فعلی تم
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

// ------------------------slider

let arr = ['slider1.jpeg', 'slider222.jpg', 'slider3.png'];
let i = 0;

const sliderImg = document.getElementById('slider-img');

// رفتن به عکس قبلی
const prev = () => {
    i = (i - 1 + arr.length) % arr.length;
    sliderImg.src = 'assets/pic/' + arr[i];
};

// رفتن به عکس بعدی
const next = () => {
    i = (i + 1) % arr.length;
    sliderImg.src = 'assets/pic/' + arr[i];
};

// تغییر خودکار عکس هر ۴ ثانیه
setInterval(next, 4000);


// reserve inpt check--------------------------------------
function check_name(e) {
   let ch = e.keyCode;
    if ((ch < 65 || ch > 90) && ch != 8) {
        e.preventDefault();
    }
}

function check_num(e) {
  if (e.target.value.length >= 11 && e.keyCode !== 8) {
    e.preventDefault();
    return;
  }

  let ch = e.keyCode;
  if ((ch < 48 || ch > 57) && (ch < 96 || ch > 105) && ch !== 8) {
    e.preventDefault();
  }
}


