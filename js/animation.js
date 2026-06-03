function animateNumber(element, finalValue, duration = 1200) {
    let start = 0;
    const step = finalValue / (duration / 16);

    function tick() {
        start += step;
        if (start >= finalValue) {
            element.textContent = finalValue.toLocaleString();
        } else {
            element.textContent = Math.floor(start).toLocaleString();
            requestAnimationFrame(tick);
        }
    }
    tick();
}

function animateBars(slide) {
    const bars = slide.querySelectorAll(".statbar-fill");
    bars.forEach(b => {
        const target = b.getAttribute("data-fill");
        b.style.width = target + "%";
    });
}
