document.getElementById("fileInput").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;

    slidesContainer.innerHTML = "";
    slides = [];
    current = 0;

    const text = await file.text();
    const json = JSON.parse(text);
    const stats = json.stats || {};

    const s = extractStats(stats);

    addSlide("Playtime", s.hours, RoastPack.playtime(s.hours), Math.min(s.hours / 200 * 100, 100), "#22d3ee");

    addSlide("Walking Distance", s.miles, RoastPack.walking(s.miles), Math.min(s.miles / 1000 * 100, 100), "#4ade80");

    addSlide("Most Mined Block", s.topBlock, RoastPack.mined(s.topBlock, s.topBlockCount), Math.min(s.topBlockCount / 50000 * 100, 100), "#f87171");

    addSlide("Top Mob Killed", s.topMob, RoastPack.kills(s.topMob, s.topKills), Math.min(s.topKills / 2000 * 100, 100), "#a78bfa");

    addSlide("Deaths", s.deaths, RoastPack.deaths(s.deaths, s.jumps), Math.min(s.deaths / 200 * 100, 100), "#fb923c");

    showSlide(0);
});
