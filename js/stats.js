function getStat(obj, path) {
    return path.reduce((o, k) => o?.[k], obj) || 0;
}

function extractStats(stats) {
    const playTicks = getStat(stats, ["minecraft:custom", "minecraft:play_time"]);
    const hours = +(playTicks / 20 / 3600).toFixed(1);

    const walkCm = getStat(stats, ["minecraft:custom", "minecraft:walk_one_cm"]);
    const miles = +(walkCm / 100 / 1609.34).toFixed(1);

    const deaths = getStat(stats, ["minecraft:custom", "minecraft:deaths"]);
    const jumps = getStat(stats, ["minecraft:custom", "minecraft:jump"]);

    const mined = stats["minecraft:mined"] || {};
    let topBlock = "none";
    let topBlockCount = 0;
    for (const b in mined) {
        if (mined[b] > topBlockCount) {
            topBlockCount = mined[b];
            topBlock = b.replace("minecraft:", "");
        }
    }

    const killed = stats["minecraft:killed"] || {};
    let topMob = "none";
    let topKills = 0;
    for (const m in killed) {
        if (killed[m] > topKills) {
            topKills = killed[m];
            topMob = m.replace("minecraft:", "");
        }
    }

    return {
        hours,
        miles,
        deaths,
        jumps,
        topBlock,
        topBlockCount,
        topMob,
        topKills
    };
}
