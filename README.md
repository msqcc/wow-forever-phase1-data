# WoW: Forever — Phase 1 Open Dataset

Structured, machine-readable JSON datasets for **World of Warcraft: Forever (Phase 1)** covering Tier 1 token triads and cleansing quests, raid loot tables (Onyxia's Lair, The Barrow Deeps, Hyjal Summit), the December 11 consumable overhaul, World Buff rules, attunement chains, and verified 2026 hotfix archives.

Maintained as a clean open-source reference dataset powering **[PrepForever](https://prepforever.com)** — a fast, zero-login Phase 1 raid prep toolkit.

## Interactive Tools on PrepForever

If you prefer filtering tables, saving Soft Reserve (SR) lists, or tracking progress in your browser, use the corresponding interactive tools:

- **[Raid Loot & Soft Reserve Planner](https://prepforever.com/raid-loot)** — Filter Phase 1 drops across Onyxia (40m), Barrow Deeps (10m), and Hyjal Summit (20m)
- **[Tier 1 Token Checker](https://prepforever.com/tier-tokens)** — Check class triads (`Warden`, `Sentinel`, `Harbinger`) and Loren Ravenlock cleansing quests
- **[Raid Prep & Consumable Checklist](https://prepforever.com/raid-prep)** — Updated for Dec 11 1-hour stat elixirs, 30m Firewater, and 2m reactive protection potions
- **[World Buffs & Rallying Cry Rules](https://prepforever.com/world-buffs)** — 6-city head drop rules, raid-entry strip behavior, and 5-man dungeon persistence
- **[Attunement Tracker](https://prepforever.com/attunements)** — Alliance/Horde Drakefire Amulet steps and Barrow Deeps 5-shard unlock tracker
- **[Patch Notes Archive](https://prepforever.com/patch-notes)** — Filterable Nov 4 – Dec 15, 2026 hotfix and class balance timeline
- **[Phase 1 Talent Calculator](https://prepforever.com/talents)** — Pre-loaded presets updated for Dec 15 healer buffs and Nov 25 Balance Druid rework

---

## Google Sheets One-Line Import (`=IMPORTDATA`)

Guild officers and raid leaders can pull live Phase 1 CSV tables directly into Google Sheets — paste any formula below into cell `A1`:

```excel
=IMPORTDATA("https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/exports/tier1-tokens.csv")
=IMPORTDATA("https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/exports/phase1-raid-loot.csv")
=IMPORTDATA("https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/exports/consumables-dec11.csv")
=IMPORTDATA("https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/exports/world-buffs.csv")
=IMPORTDATA("https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/exports/attunements-phase1.csv")
=IMPORTDATA("https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/exports/patch-notes-2026.csv")
```

To regenerate all CSV exports locally after editing any JSON dataset: `node scripts/generate-csv.mjs`.

---

## Dataset Inventory

| File | Description | CSV Export | Interactive Companion |
|---|---|---|---|
| [`data/tier1-tokens.json`](data/tier1-tokens.json) | Tier 1 triads (`warden`, `sentinel`, `harbinger`), 9 classes, Loren Ravenlock `(68.6, 47.7)` turn-in NPC rules, and slot-by-slot cleansing quests | [`tier1-tokens.csv`](exports/tier1-tokens.csv) | [Tier Tokens](https://prepforever.com/tier-tokens) |
| [`data/phase1-raid-loot.json`](data/phase1-raid-loot.json) | Raid metadata and 42 Phase 1 loot entries across Onyxia's Lair (40m), The Barrow Deeps (10m), and Hyjal Summit (20m) | [`phase1-raid-loot.csv`](exports/phase1-raid-loot.csv) | [Raid Loot](https://prepforever.com/raid-loot) |
| [`data/consumables-dec11.json`](data/consumables-dec11.json) | Dec 11 consumable overhaul rules (1h elixirs, 30m Firewater, cheaper flasks, 2m reactive protection potions, +25% recovery) and 13 raid consumables | [`consumables-dec11.csv`](exports/consumables-dec11.csv) | [Raid Prep](https://prepforever.com/raid-prep) |
| [`data/world-buffs.json`](data/world-buffs.json) | All 7 World Buffs, Nov 23 raid-strip & 5-man persistence hotfix, Dec 3 Dire Maul death-drop fix, and Dec 11 6-city broadcast rules | [`world-buffs.csv`](exports/world-buffs.csv) | [World Buffs](https://prepforever.com/world-buffs) |
| [`data/patch-notes-2026.json`](data/patch-notes-2026.json) | Structured timeline of WoW: Forever patch notes and hotfixes from Nov 4 to Dec 15, 2026 | [`patch-notes-2026.csv`](exports/patch-notes-2026.csv) | [Patch Notes](https://prepforever.com/patch-notes) |
| [`data/attunements-phase1.json`](data/attunements-phase1.json) | Onyxia Drakefire Amulet steps (9 Alliance / 7 Horde), Barrow Deeps 5 Corrupted Shards (`Brooch of the Wardens`), and Hyjal Summit entry rules | [`attunements-phase1.csv`](exports/attunements-phase1.csv) | [Attunements](https://prepforever.com/attunements) |

---

## Tier 1 Token Quick Reference

In WoW: Forever Phase 1, bosses drop **Corrupted Tier 1 Tokens** (ilvl 65) shared across three class triads:

| Token Triad | Shared Classes |
|---|---|
| **The Warden** | Hunter, Mage, Druid |
| **The Sentinel** | Paladin, Rogue, Priest |
| **The Harbinger** | Warrior, Shaman, Warlock |

**Turn-in NPC:** **Loren Ravenlock** (Undead NPC) in **Mount Hyjal at `(68.6, 47.7)`** beside the Summit of Eternity tower mailbox (not the inn mailbox). Pick up the cleansing quest *before* entering the dungeon so quest items drop; dialogue choices such as *Redemption* vs *Retribution* do not lock your final spec piece.

| Slot | Token / Source | Raid & Boss | Cleansing Quest | Required Dungeon & Drops |
|---|---|---|---|---|
| **Helm** | `Corrupted Helm` (ilvl 65) | Onyxia's Lair (40m) — *Onyxia* | *The Eyes of the Spire* | **UBRS** — Eye of Blackhand (Rend) + Eye of Drakkisath (Drakkisath) |
| **Shoulders** | `Corrupted Pauldrons` (ilvl 65) | Hyjal Summit (20m) — *Kathris the Haunted* | *The Weight of the World* | **Stratholme (Living + Undead)** — Mantle of the Grand Crusader + Shattered Pauldron of Rivendare |
| **Chest** | `Corrupted Chestguard` (ilvl 65) | Hyjal Summit (20m) — *The Wild King* | *Heart of Flesh, Heart of Stone* | **Shaper's Terrace / Endgame Dungeon Steps** |
| **Boots** | `Corrupted Boots` (ilvl 65) | Hyjal Summit (20m) — *Tracker Stillwind* | *The Path of Frost* | **Scholomance** — Collect Scholomance cleansing items with quest active |
| **Hands & Legs** | Locked Boss Tier / Offset (ilvl 65) | The Barrow Deeps (10m) — *Hidden Wing* | *Brooch of the Wardens* | Combine 5 Corrupted Shards from open Barrow Deeps bosses to unlock the 3 hidden bosses |

See the interactive lookup and class filter at [prepforever.com/tier-tokens](https://prepforever.com/tier-tokens).

---

## World Buff Effectiveness Matrix

Per the **November 23**, **December 3**, and **December 11, 2026** hotfixes, all 7 World Buffs (including *Rallying Cry of the Dragonslayer*, *Warchief's Blessing*, *Might of Stormwind*, *Spirit of Zandalar*, *Songflower Serenade*, *Dire Maul Tribute*, and *Sayge's Dark Fortune*) follow these rules:

| Content Area | Status | Details |
|---|---|---|
| **Open World & 1–60 Leveling** | Works | Full duration and stats for questing, alt leveling, and open-world farms |
| **5-Player Dungeons (UBRS, Strat, Scholo, BRD)** | Works | Nov 23 hotfix restored persistence across loading screens, boats, and zeppelins — ideal for Tier 1 cleansing & Onyxia attunement runs |
| **Battlegrounds (PvP)** | Works | Remains active on zone-in unless lost on death |
| **Raid Instances (Onyxia, Barrow Deeps, Hyjal)** | **Removed on Entry** | Automatically stripped the moment you cross any Phase 1 raid portal |

> **6-City Broadcast (Dec 2026):** Head turn-ins now broadcast simultaneously across **Stormwind, Ironforge, Darnassus, Orgrimmar, Undercity, and Thunder Bluff**. Dire Maul Tribute buffs clear upon player death (Dec 3 hotfix).

Full breakdown and FAQ: [prepforever.com/world-buffs](https://prepforever.com/world-buffs).

---

## JSON Schema Overview

Every JSON file includes top-level provenance metadata:

```json
{
  "$schema_version": "1.0.0",
  "dataset": "wow-forever-phase1-raid-loot",
  "game": "World of Warcraft: Forever",
  "phase": "Phase 1",
  "source": "https://prepforever.com/raid-loot",
  "license": "MIT"
}
```

### Key Field Conventions

- **`classId`**: `"warrior" | "paladin" | "hunter" | "rogue" | "priest" | "shaman" | "mage" | "warlock" | "druid"`
- **`roleId`**: `"tank" | "healer" | "melee" | "ranged" | "caster"`
- **`raidId`**: `"onyxia" | "barrow-deeps" | "hyjal-summit"` (plus `"dungeon-farm"` in consumables)
- **`tokenGroup`**: `"warden" | "sentinel" | "harbinger"`
- **`quality`**: `"rare" | "epic" | "legendary"`
- **`raidStatus`** (World Buffs): `"stripped" | "dungeon-only"`

---

## Usage Examples

### JavaScript / TypeScript

```ts
const BASE =
  "https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/data";

const res = await fetch(`${BASE}/phase1-raid-loot.json`);
const { items } = await res.json();

// Filter Hyjal Summit drops usable by Shaman
const shamanHyjalLoot = items.filter(
  (item: { raidId: string; classes: string[] }) =>
    item.raidId === "hyjal-summit" && item.classes.includes("shaman"),
);

console.log(shamanHyjalLoot.map((i: { name: string }) => i.name));
```

### Python

```python
import json
import urllib.request

url = "https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/data/tier1-tokens.json"
with urllib.request.urlopen(url) as resp:
    data = json.load(resp)

for group in data["tokenGroups"]:
    print(f"{group['name']}: {', '.join(group['classes'])}")
```

### `curl` + `jq`

```bash
curl -s https://raw.githubusercontent.com/msqcc/wow-forever-phase1-data/main/data/consumables-dec11.json \
  | jq '.consumables[] | select(.category == "Elixir") | {name, duration, foreverChange}'
```

---

## License & Disclaimer

- **License:** [MIT License](LICENSE) — free to use in raid bots, WeakAuras, spreadsheets, Discord tools, and community guides with attribution.
- **Disclaimer:** This is an independent, fan-maintained community dataset for *World of Warcraft: Forever*. It is not affiliated with, endorsed by, or sponsored by Blizzard Entertainment. *World of Warcraft* and related marks are trademarks of Blizzard Entertainment, Inc.
