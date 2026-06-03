function evaluateStat(value, thresholds, specialCases = {}) {
    for (const key in specialCases) {
        if (specialCases[key].condition(value)) {
            return specialCases[key].text;
        }
    }

    if (value === 0) return thresholds.zero;
    if (value < thresholds.low) return thresholds.lowText;
    if (value < thresholds.medium) return thresholds.mediumText;
    return thresholds.highText;
}

const RoastPack = {
    playtime(hours) {
        return evaluateStat(hours, {
            zero: "Bro didn't even load the world.",
            low: 5,
            lowText: "A quick visit.",
            medium: 50,
            mediumText: "A respectable amount of block‑punching.",
            highText: "You basically live here."
        }, {
            nolife: {
                condition: v => v > 500,
                text: "Touch grass. No seriously."
            }
        });
    },

    walking(miles) {
        return evaluateStat(miles, {
            zero: "You never walked. Teleported everywhere like a wizard.",
            low: 10,
            lowText: "A light stroll.",
            medium: 200,
            mediumText: "You've seen some things.",
            highText: "Your legs are insured, right?"
        });
    },

    mined(block, count) {
        return evaluateStat(count, {
            zero: "You mined nothing. Minimalist king.",
            low: 100,
            lowText: "Barely scratched the surface.",
            medium: 5000,
            mediumText: "You've been busy underground.",
            highText: "Geologist level grinding."
        }, {
            netherrack: {
                condition: () => block === "netherrack",
                text: "Lemme guess… still no netherite?"
            },
            dirt: {
                condition: () => block === "dirt",
                text: "Dirt as your top block? Wild."
            }
        });
    },

    kills(mob, count) {
        return evaluateStat(count, {
            zero: "Pacifist run. Respect.",
            low: 10,
            lowText: "You fought… occasionally.",
            medium: 200,
            mediumText: "A seasoned warrior.",
            highText: "You are the reason mobs fear the night."
        }, {
            golem: {
                condition: () => mob === "iron_golem",
                text: "Why are you like this?"
            }
        });
    },

    deaths(deaths, jumps) {
        return evaluateStat(deaths, {
            zero: "Flawless. Literally.",
            low: 3,
            lowText: "A few bumps along the way.",
            medium: 50,
            mediumText: "You died a normal amount.",
            highText: "Your respawn screen is worn out."
        }, {
            fall: {
                condition: () => deaths > 0 && jumps > 5000,
                text: "Jumped a lot… died a lot. Coincidence."
            }
        });
    }
};
