import { Unit } from "../types/Unit";

let id = 1;

const sistersNPOs: Unit[] = [
    {
        id: id++,
        title: 'Novitiate',
        apl: 2,
        move: 6,
        save: 4,
        wounds: 7,
        weapons: [
            {
                name: "Autogun",
                atk: 4,
                hit: 4,
                dmg: [2, 3],
                wr: []
            }, {
                name: "Gun butt",
                atk: 3,
                hit: 4,
                dmg: [2, 3],
                wr: []
            }
        ]
    },
    {
        id: id++,
        title: 'Battle Sister',
        apl: 2,
        move: 6,
        save: 3,
        wounds: 9,
        weapons: [
            {
                name: "Boltgun",
                atk: 4,
                hit: 3,
                dmg: [3, 4],
                wr: []
            },
            {
                name: "Storm bolter",
                atk: 5,
                hit: 3,
                dmg: [3, 4],
                wr: ["Ceaseless"]
            }, {
                name: "Heavy Bolter (focused)",
                atk: 5,
                hit: 3,
                dmg: [4, 5],
                wr: ["Heavy (Reposition only)", "Piercing Crits 1"]
            }, {
                name: "Heavy Bolter (sweeping)",
                atk: 4,
                hit: 3,
                dmg: [4, 5],
                wr: ["Heavy (Reposition only)", "Piercing Crits 1", "Torrent 1"]
            }, {
                name: "Flamer",
                atk: 4,
                hit: 2,
                dmg: [4, 4],
                wr: ["Range 8", "Saturate", "Torrent 2"]
            }, {
                name: "Heavy Flamer",
                atk: 5,
                hit: 2,
                dmg: [4, 4],
                wr: ["Range 8", "Heavy (Reposition only)", "Saturate", "Torrent 3"]
            }, {
                name: "Meltagun",
                atk: 4,
                hit: 3,
                dmg: [6, 3],
                wr: ["Range 6", "Dev 4", "Piercing 2"]
            }, {
                name: "Gun butt",
                atk: 3,
                hit: 3,
                dmg: [2, 3],
                wr: []
            }
        ]
    }, {
        id: id++,
        title: 'Sister Repentia',
        apl: 2,
        move: 7,
        save: 5,
        wounds: 7,
        weapons: [
            {
                name: "Eviscerator",
                atk: 4,
                hit: 4,
                dmg: [5, 6],
                wr: ["Brutal", "Ceaseless"]
            },
        ],
        abilities: [
            "Whenever this operative performs the Fight action, if it isn’t incapacitated, it can immediately perform a free Fight action afterwards. This takes precedence over action restrictions, and you cannot perform more than two Fight actions in succession as a result of this rule.",
            "You can ignore any changes to the stats of this operative from being injured (including their weapons’ stats)."]
    },
    {
        id: id++,
        title: 'Celestian Sacresant',
        apl: 3,
        move: 6,
        save: 3,
        wounds: 10,
        weapons: [
            {
                name: "Bolt pistol",
                atk: 3,
                hit: 3,
                dmg: [3, 4],
                wr: ["Range 8"]
            }, {
                name: "Power Halberd",
                atk: 4,
                hit: 3,
                dmg: [4, 6],
                wr: ["Lethal 5+", "Rending"]
            }
        ],
        abilities: [
            "Whenever this operative performs the Fight action, if it isn’t incapacitated, it can immediately perform a free Fight action afterwards. This takes precedence over action restrictions, and you cannot perform more than two Fight actions in succession as a result of this rule.",
            "Whenever an operative is shooting this operative, if you can retain any cover saves, you can retain one additional cover save. This isn’t cumulative with improved cover saves from Vantage terrain."
        ]
    }, {
        id: id++,
        title: 'Seraphim',
        apl: 3,
        move: 8,
        save: 3,
        wounds: 9,
        weapons: [
            {
                name: "Bolt pistol",
                atk: 4,
                hit: 3,
                dmg: [3, 4],
                wr: ["Range 8"]
            }, {
                name: "Hand flamer",
                atk: 4,
                hit: 2,
                dmg: [3, 3],
                wr: ["Range 6", "Saturate", "Torrent 1"]
            }, {
                name: "Gun butt",
                atk: 3,
                hit: 4,
                dmg: [2, 3],
                wr: []
            }
        ],
        abilities: [
            "Select up to two different valid targets that aren’t within control range of friendly operatives. Shoot with any weapon against both of them in an order of your choice (roll each sequence separately).",
            "Whenever this operative is performing the Charge, Fall Back or Reposition action, it can FLY. If it does, don’t move it. Instead, remove it from the killzone and set it back up wholly within a distance equal to its Move stat horizontally of its original location. Note that it gains no additional distance when performing the Charge action. It must be set up in a location it can be placed, and unless it’s the Charge action, it cannot be set up within control range of an enemy operative."
        ]
    }, {
        id: id++,
        title: 'Zephyrim',
        apl: 3,
        move: 8,
        save: 3,
        wounds: 9,
        weapons: [
            {
                name: "Bolt pistol",
                atk: 4,
                hit: 3,
                dmg: [3, 4],
                wr: ["Range 8"]
            }, {
                name: "Power weapon",
                atk: 4,
                hit: 3,
                dmg: [4, 6],
                wr: ["Lethal 5+"]
            }
        ],
        abilities: [
            "Whenever this operative is performing the Charge, Fall Back or Reposition action, it can FLY. If it does, don’t move it. Instead, remove it from the killzone and set it back up wholly within a distance equal to its Move stat horizontally of its original location. Note that it gains no additional distance when performing the Charge action. It must be set up in a location it can be placed, and unless it’s the Charge action, it cannot be set up within control range of an enemy operative."
        ]
    }
]

const dgNPOs: Unit[] = [
    {
        id: id++,
        title: 'Poxwalker',
        apl: 1,
        move: 5,
        save: 5,
        wounds: 6,
        weapons: [
            {
                name: "Mutant claws",
                atk: 2,
                hit: 4,
                dmg: [2, 3],
                wr: []
            }
        ],
        abilities: [
            "Whenever this operative is expended, you must then activate one other ready friendly POXWALKER operative (if able) before your opponent activates. When that other operative is expended, your opponent then activates as normal (in other words, you cannot activate more than two operatives in succession with this rule).",
            "Whenever this operative is using a weapon against a wounded operative, add 1 to the Atk stat of this weapon and it has the Lethal 5+ weapon rule."]
    }, {
        id: id++,
        title: 'Plague Marine',
        apl: 3,
        move: 5,
        save: 3,
        wounds: 14,
        weapons: [
            {
                name: "Boltgun",
                atk: 4,
                hit: 3,
                dmg: [3, 4],
                wr: ["Severe"]
            }, {
                name: "Blight launcher",
                atk: 4,
                hit: 3,
                dmg: [5, 7],
                wr: ["Heavy (Reposition only)", "Piercing 1"]
            }, {
                name: "Plague spewer",
                atk: 5,
                hit: 2,
                dmg: [3, 3],
                wr: ["Range 7", "Saturate", "Severe", "Torrent 2"]
            }, {
                name: "Plague weapon",
                atk: 5,
                hit: 3,
                dmg: [3, 4],
                wr: ["Severe"]
            }, {
                name: "Heavy plague weapon",
                atk: 5,
                hit: 3,
                dmg: [4, 5],
                wr: ["Brutal", "Severe", "Shock"]
            }
        ],
        abilities: [
            "You can ignore any changes to the stats of this operative from being injured (including their weapons’ stats).",
        ]
    }, {
        id: id++,
        title: 'Plague Terminator',
        apl: 3,
        move: 5,
        save: 3,
        wounds: 21,
        weapons: [
            {
                name: "Combi-bolter",
                atk: 5,
                hit: 3,
                dmg: [3, 4],
                wr: ["Ceaseless", "Severe"]
            }, {
                name: "Blight launcher",
                atk: 4,
                hit: 3,
                dmg: [5, 7],
                wr: ["Heavy (Reposition only)", "Piercing 1"]
            }, {
                name: "Plague spewer",
                atk: 5,
                hit: 2,
                dmg: [3, 3],
                wr: ["Range 7", "Saturate", "Severe", "Torrent 2"]
            }, {
                name: "Reaper autocannon",
                atk: 4,
                hit: 3,
                dmg: [3, 5],
                wr: ["Heavy (Reposition only)", "Ceaseless", "Punishing"]
            }, {
                name: "Plague weapon",
                atk: 5,
                hit: 3,
                dmg: [3, 4],
                wr: ["Severe"]
            }, {
                name: "Heavy plague weapon",
                atk: 5,
                hit: 3,
                dmg: [4, 5],
                wr: ["Brutal", "Severe", "Shock"]
            }, {
                name: "Plague scythe (lopping blow)",
                atk: 1,
                hit: 3,
                dmg: [8, 9],
                wr: ["Lethal 5"]
            }, {
                name: "Plague scythe (sweep)",
                atk: 5,
                hit: 3,
                dmg: [5, 6],
                wr: ["Lethal 5"]
            }
        ],
        abilities: [
            "You can ignore any changes to the stats of this operative from being injured (including their weapons’ stats).",
            "Normal and Critical Dmg of 4 or more inflicts 1 less damage on this operative.",
            "Whenever this operative is fighting or retaliating, whenever an attack dice inflicts damage on it, roll one D6: on a 5+, inflict 1 damage on the enemy operative in that sequence.",
            "Whenever this operative is activated, it regains up to D3 lost wounds.",
        ]
    }
]
export { sistersNPOs, dgNPOs };