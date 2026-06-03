let slides = [];
let current = 0;

function addSlide(title, value, subtitle, barPercent = null, theme = "#38bdf8") {
    const div = document.createElement("div");
    div.className = "slide";
    div.style.setProperty("--theme", theme);

    let barHTML = "";
    if (barPercent !== null) {
        barHTML = `
            <div class="statbar">
                <div class="statbar-fill" data-fill="${barPercent}"></div>
            </div>
        `;
    }

    div.innerHTML = `
        <h1>${title}</h1>
        <div class="big count">${value}</div>
        ${barHTML}
        <p class="small">${subtitle}</p>
        <div>
            <button onclick="prevSlide()">Previous</button>
            <button onclick="nextSlide()">Next</button>
        </div>
    `;

    slidesContainer.appendChild(div);
    slides.push(div);

    div.animateNumberValue = value;
}

function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    if (!slides[i]) return;

    const slide = slides[i];
    slide.classList.add("active");

    const num = slide.querySelector(".count");
    if (num) animateNumber(num, slide.animateNumberValue);

    animateBars(slide);
}

function nextSlide() {
    if (current < slides.length - 1) {
        current++;
        showSlide(current);
    }
}

function prevSlide() {
    if (current > 0) {
        current--;
        showSlide(current);
    }
}
