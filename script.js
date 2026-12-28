const system = document.getElementById("system");
const toggleBtn = document.getElementById("toggleBtn");
const infoBox = document.getElementById("infoBox");

const planets = {

mercury: {
    name: "عطارد ☿",
    diameter: "4,879 کیلومتر",
    distance: "57.9 میلیون کیلومتر",
    year: "88 روز زمینی",
    day: "58.6 روز زمینی",
    temperature: "حدود 167 درجه سانتی‌گراد (میانگین)",
    moons: "بدون قمر",
    description: "عطارد کوچک‌ترین سیاره منظومه شمسی و نزدیک‌ترین سیاره به خورشید است. سطح آن پر از دهانه‌های برخوردی است.",
    fact: "جالب است بدانید عطارد با وجود نزدیکی به خورشید، جو قابل‌توجهی ندارد و اختلاف دمای شب و روز آن بسیار زیاد است."
},

venus: {
    name: "زهره ♀",
    diameter: "12,104 کیلومتر",
    distance: "108.2 میلیون کیلومتر",
    year: "224.7 روز زمینی",
    day: "243 روز زمینی",
    temperature: "حدود 465 درجه سانتی‌گراد",
    moons: "بدون قمر",
    description: "زهره دومین سیاره از خورشید است. جو بسیار ضخیم آن عمدتاً از دی‌اکسید کربن تشکیل شده است.",
    fact: "زهره داغ‌ترین سیاره منظومه شمسی است و برخلاف بیشتر سیاره‌ها، در جهت مخالف می‌چرخد."
},

earth: {
    name: "زمین 🌍",
    diameter: "12,742 کیلومتر",
    distance: "149.6 میلیون کیلومتر",
    year: "365.25 روز",
    day: "24 ساعت",
    temperature: "حدود 15 درجه سانتی‌گراد (میانگین)",
    moons: "یک قمر طبیعی؛ ماه",
    description: "زمین سومین سیاره از خورشید و خانه ماست. سطح آن از اقیانوس‌ها و خشکی‌ها تشکیل شده و دارای آب مایع فراوان است.",
    fact: "زمین تنها سیاره‌ای است که تاکنون وجود حیات روی آن به‌طور قطعی شناخته شده است."
},

mars: {
    name: "مریخ ♂",
    diameter: "6,779 کیلومتر",
    distance: "227.9 میلیون کیلومتر",
    year: "687 روز زمینی",
    day: "24 ساعت و 37 دقیقه",
    temperature: "حدود منفی 65 درجه سانتی‌گراد (میانگین)",
    moons: "دو قمر؛ فوبوس و دیموس",
    description: "مریخ چهارمین سیاره منظومه شمسی است. به دلیل وجود اکسید آهن در خاکش، رنگ آن متمایل به قرمز دیده می‌شود.",
    fact: "مریخ میزبان کوه المپوس است؛ یکی از بزرگ‌ترین آتشفشان‌های شناخته‌شده در منظومه شمسی."
},

jupiter: {
    name: "مشتری ♃",
    diameter: "139,820 کیلومتر",
    distance: "778.6 میلیون کیلومتر",
    year: "11.86 سال زمینی",
    day: "حدود 9 ساعت و 56 دقیقه",
    temperature: "حدود منفی 110 درجه سانتی‌گراد (دمای ابرها)",
    moons: "دارای ده‌ها قمر شناخته‌شده",
    description: "مشتری بزرگ‌ترین سیاره منظومه شمسی است. این سیاره یک غول گازی است و عمدتاً از هیدروژن و هلیوم تشکیل شده است.",
    fact: "لکه سرخ بزرگ مشتری یک طوفان عظیم است که برای مدت بسیار طولانی در جو آن وجود داشته است."
},

saturn: {
    name: "زحل ♄",
    diameter: "116,460 کیلومتر",
    distance: "1.43 میلیارد کیلومتر",
    year: "29.4 سال زمینی",
    day: "حدود 10 ساعت و 33 دقیقه",
    temperature: "حدود منفی 140 درجه سانتی‌گراد (دمای ابرها)",
    moons: "دارای قمرهای متعدد؛ تیتان از معروف‌ترین آن‌هاست",
    description: "زحل ششمین سیاره از خورشید و دومین سیاره بزرگ منظومه شمسی است. این سیاره به خاطر حلقه‌های گسترده‌اش مشهور است.",
    fact: "چگالی متوسط زحل از آب کمتر است؛ البته این موضوع به معنی امکان شناور شدن آن در یک اقیانوس واقعی نیست!"
},

uranus: {
    name: "اورانوس ♅",
    diameter: "50,724 کیلومتر",
    distance: "2.87 میلیارد کیلومتر",
    year: "84 سال زمینی",
    day: "حدود 17 ساعت و 14 دقیقه",
    temperature: "حدود منفی 195 درجه سانتی‌گراد (دمای ابرها)",
    moons: "دارای 28 قمر شناخته‌شده",
    description: "اورانوس یک غول یخی است که رنگ آبی مایل به سبز آن به دلیل وجود متان در جو آن است.",
    fact: "محور چرخش اورانوس بسیار کج است؛ به همین دلیل به نظر می‌رسد این سیاره تقریباً به پهلو می‌چرخد."
},

neptune: {
    name: "نپتون ♆",
    diameter: "49,244 کیلومتر",
    distance: "4.5 میلیارد کیلومتر",
    year: "164.8 سال زمینی",
    day: "حدود 16 ساعت",
    temperature: "حدود منفی 200 درجه سانتی‌گراد (دمای ابرها)",
    moons: "16 قمر شناخته‌شده",
    description: "نپتون هشتمین و دورترین سیاره منظومه شمسی از خورشید است. این سیاره نیز مانند اورانوس یک غول یخی محسوب می‌شود.",
    fact: "نپتون بادهایی بسیار سریع دارد و یکی از سردترین محیط‌های منظومه شمسی را در خود جای داده است."
}

};

// نمایش اطلاعات سیاره
function showPlanet(planetId) {

const planet = planets[planetId];

if (!planet) {
    return;
}

document.querySelectorAll(".planet").forEach(function(button) {
    button.classList.remove("selected");
});

const selectedPlanet = document.querySelector(
    '[data-planet="' + planetId + '"]'
);

if (selectedPlanet) {
    selectedPlanet.classList.add("selected");
}

infoBox.innerHTML = `
    <div class="planet-info">

        <h2>${planet.name}</h2>

        <p class="description">
            ${planet.description}
        </p>

        <div class="stats">

            <div class="stat">
                <span>قطر سیاره</span>
                <strong>${planet.diameter}</strong>
            </div>

            <div class="stat">
                <span>فاصله متوسط از خورشید</span>
                <strong>${planet.distance}</strong>
            </div>

            <div class="stat">
                <span>مدت گردش به دور خورشید</span>
                <strong>${planet.year}</strong>
            </div>

            <div class="stat">
                <span>طول شبانه‌روز</span>
                <strong>${planet.day}</strong>
            </div>

            <div class="stat">
                <span>دمای تقریبی</span>
                <strong>${planet.temperature}</strong>
            </div>

            <div class="stat">
                <span>قمرها</span>
                <strong>${planet.moons}</strong>
            </div>

        </div>

        <div class="fact">
            💡 ${planet.fact}
        </div>

    </div>
`;

infoBox.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
});

}

// کلیک روی سیاره‌ها
document.querySelectorAll(".planet").forEach(function(button) {

button.addEventListener("click", function(event) {

    event.stopPropagation();

    const planetId = this.dataset.planet;

    showPlanet(planetId);

});

});

// انتخاب سیاره از فهرست پایین صفحه
document.querySelectorAll("[data-select]").forEach(function(button) {

button.addEventListener("click", function() {

    showPlanet(this.dataset.select);

});

});

// کنترل توقف و شروع چرخش
let isRunning = true;

toggleBtn.addEventListener("click", function() {

isRunning = !isRunning;

system.classList.toggle("paused", !isRunning);

toggleBtn.textContent = isRunning
    ? "⏸ توقف چرخش"
    : "▶ شروع چرخش";

});
