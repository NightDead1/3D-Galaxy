const planets = {
    mercury: {
        name: "عطارد",
        diameter: "4,879 کیلومتر",
        distance: "57.9 میلیون کیلومتر",
        year: "88 روز زمینی",
        temperature: "167 درجه سانتی‌گراد",
        moons: "بدون قمر",
        description: "عطارد نزدیک‌ترین سیاره به خورشید و کوچک‌ترین سیاره منظومه شمسی است."
    },

    venus: {
        name: "زهره",
        diameter: "12,104 کیلومتر",
        distance: "108.2 میلیون کیلومتر",
        year: "225 روز زمینی",
        temperature: "464 درجه سانتی‌گراد",
        moons: "بدون قمر",
        description: "زهره گرم‌ترین سیاره منظومه شمسی است."
    },

    earth: {
        name: "زمین",
        diameter: "12,742 کیلومتر",
        distance: "149.6 میلیون کیلومتر",
        year: "365 روز",
        temperature: "15 درجه سانتی‌گراد",
        moons: "1 قمر",
        description: "زمین تنها سیاره شناخته‌شده‌ای است که حیات در آن وجود دارد."
    },

    mars: {
        name: "مریخ",
        diameter: "6,779 کیلومتر",
        distance: "227.9 میلیون کیلومتر",
        year: "687 روز زمینی",
        temperature: "منفی 65 درجه",
        moons: "2 قمر",
        description: "مریخ به دلیل رنگ قرمزش سیاره سرخ نامیده می‌شود."
    },

    jupiter: {
        name: "مشتری",
        diameter: "139,820 کیلومتر",
        distance: "778.5 میلیون کیلومتر",
        year: "11.86 سال زمینی",
        temperature: "منفی 110 درجه",
        moons: "قمرهای متعدد",
        description: "مشتری بزرگ‌ترین سیاره منظومه شمسی است."
    },

    saturn: {
        name: "زحل",
        diameter: "116,460 کیلومتر",
        distance: "1.43 میلیارد کیلومتر",
        year: "29.4 سال زمینی",
        temperature: "منفی 140 درجه",
        moons: "قمرهای متعدد",
        description: "زحل به خاطر حلقه‌های زیبایش شهرت دارد."
    },

    uranus: {
        name: "اورانوس",
        diameter: "50,724 کیلومتر",
        distance: "2.87 میلیارد کیلومتر",
        year: "84 سال زمینی",
        temperature: "منفی 195 درجه",
        moons: "28 قمر شناخته‌شده",
        description: "اورانوس به دلیل محور چرخش بسیار مایلش سیاره‌ای خاص است."
    },

    neptune: {
        name: "نپتون",
        diameter: "49,244 کیلومتر",
        distance: "4.5 میلیارد کیلومتر",
        year: "165 سال زمینی",
        temperature: "منفی 200 درجه",
        moons: "16 قمر شناخته‌شده",
        description: "نپتون دورترین سیاره منظومه شمسی از خورشید است."
    }
};

function showPlanet(id) {
    const planet = planets[id];

    if (!planet) return;

    document.querySelectorAll(".planet").forEach(button => {
        button.classList.remove("selected");
    });

    const selectedPlanet = document.querySelector(
        `.planet[data-planet="${id}"]`
    );

    if (selectedPlanet) {
        selectedPlanet.classList.add("selected");
    }

    const infoBox = document.getElementById("infoBox");

    if (!infoBox) return;

    infoBox.innerHTML = `
        <h2>${planet.name}</h2>

        <p><strong>قطر:</strong> ${planet.diameter}</p>

        <p><strong>فاصله از خورشید:</strong> ${planet.distance}</p>

        <p><strong>مدت گردش به دور خورشید:</strong> ${planet.year}</p>

        <p><strong>دمای میانگین:</strong> ${planet.temperature}</p>

        <p><strong>قمرها:</strong> ${planet.moons}</p>

        <p>${planet.description}</p>
    `;

    infoBox.style.display = "block";
}

// Planet clicks and bottom buttons
document.addEventListener("click", function(event) {

    const planetButton = event.target.closest(".planet");

    const selectButton = event.target.closest("[data-select]");

    if (planetButton) {
        showPlanet(planetButton.dataset.planet);
    }

    if (selectButton) {
        showPlanet(selectButton.dataset.select);
    }

});

// Pause and Resume
const toggleBtn = document.getElementById("toggleBtn");

if (toggleBtn) {
    toggleBtn.addEventListener("click", function() {

        const system = document.querySelector(".system");

        if (!system) return;

        system.classList.toggle("paused");

        toggleBtn.textContent = system.classList.contains("paused")
            ? "ادامه حرکت"
            : "توقف حرکت";

    });
}
