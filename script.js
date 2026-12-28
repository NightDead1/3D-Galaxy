const system = document.getElementById("system");
const toggleBtn = document.getElementById("toggleBtn");
const planets = document.querySelectorAll(".planet");

const infoBox = document.getElementById("infoBox");

let isRunning = true;

// شروع چرخش
system.classList.add("spin");

// توقف و شروع مجدد چرخش
toggleBtn.addEventListener("click", function () {

if (isRunning) {
    system.classList.remove("spin");
    toggleBtn.textContent = "شروع چرخش";
} else {
    system.classList.add("spin");
    toggleBtn.textContent = "توقف چرخش";
}

isRunning = !isRunning;

});

// نمایش اطلاعات سیاره‌ها
planets.forEach(function (planet) {

planet.addEventListener("click", function () {

    const name = planet.dataset.name;
    const info = planet.dataset.info;

    infoBox.innerHTML = `
        <h2>${name}</h2>
        <p>${info}</p>
    `;

});

});