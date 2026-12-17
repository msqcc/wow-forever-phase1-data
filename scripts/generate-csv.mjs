#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const EXPORTS_DIR = path.join(ROOT, "exports");

fs.mkdirSync(EXPORTS_DIR, { recursive: true });

function csvEscape(val) {
  const s = val == null ? "" : String(val);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function writeCsv(filename, headers, rows) {
  const lines = [
    headers.map(csvEscape).join(","),
    ...rows.map((r) => r.map(csvEscape).join(",")),
  ];
  fs.writeFileSync(path.join(EXPORTS_DIR, filename), `${lines.join("\n")}\n`, "utf8");
  console.log(`Wrote exports/${filename} (${rows.length} rows)`);
}

function readJson(filename) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, filename), "utf8"));
}

// 1. tier1-tokens.csv
const tokens = readJson("tier1-tokens.json");
const coords = tokens.turnInNpc.coordinates;
const coordText =
  typeof coords === "string"
    ? coords
    : coords && typeof coords === "object"
      ? `${coords.x}, ${coords.y}`
      : "68.6, 47.7";
const npcLabel = `${tokens.turnInNpc.name} (${tokens.turnInNpc.zone} ${coordText})`;
writeCsv(
  "tier1-tokens.csv",
  [
    "Slot",
    "Token Prefix",
    "Raid",
    "Boss",
    "ilvl",
    "Cleansing Quest",
    "Dungeon",
    "Required Items",
    "Turn-In NPC",
    "Triads",
  ],
  tokens.tokenSlots.map((s) => [
    s.slot,
    s.tokenPrefix,
    s.raidName,
    s.boss,
    s.ilvl,
    s.questName ?? "",
    s.dungeon ?? "",
    s.requiredItems ?? s.turnInNote ?? "",
    npcLabel,
    "Warden (Hunter/Mage/Druid) | Sentinel (Paladin/Rogue/Priest) | Harbinger (Warrior/Shaman/Warlock)",
  ]),
);

// 2. phase1-raid-loot.csv
const loot = readJson("phase1-raid-loot.json");
writeCsv(
  "phase1-raid-loot.csv",
  [
    "ID",
    "Item Name",
    "Raid",
    "Boss",
    "Slot",
    "ilvl",
    "Quality",
    "Tier Token Group",
    "Classes",
    "Roles",
    "Notes",
  ],
  loot.items.map((i) => [
    i.id,
    i.name,
    i.raidId,
    i.boss,
    i.slot,
    i.ilvl,
    i.quality,
    i.tokenGroup ?? "",
    Array.isArray(i.classes) ? i.classes.join(" / ") : "",
    Array.isArray(i.roles) ? i.roles.join(" / ") : "",
    i.note ?? "",
  ]),
);

// 3. consumables-dec11.csv
const consumables = readJson("consumables-dec11.json");
writeCsv(
  "consumables-dec11.csv",
  [
    "ID",
    "Name",
    "Category",
    "Duration",
    "Roles",
    "Raids",
    "Dec 11 Forever Change",
    "Recommended Qty",
    "Tip",
  ],
  consumables.consumables.map((c) => [
    c.id,
    c.name,
    c.category,
    c.duration,
    Array.isArray(c.roles) ? c.roles.join(" / ") : "",
    Array.isArray(c.raids) ? c.raids.join(" / ") : "",
    c.foreverChange ?? "",
    c.recommendedQty ?? "",
    c.tip ?? "",
  ]),
);

// 4. world-buffs.csv
const wb = readJson("world-buffs.json");
writeCsv(
  "world-buffs.csv",
  ["ID", "World Buff", "Stats", "Source", "Raid Status", "WoW Forever Rule"],
  wb.buffs.map((b) => [
    b.id,
    b.name,
    b.stats,
    b.source,
    b.raidStatus,
    b.foreverNote,
  ]),
);

// 5. attunements-phase1.csv
const att = readJson("attunements-phase1.json");
const attRows = [];
for (const [idx, s] of (att.onyxia.allianceSteps ?? []).entries()) {
  attRows.push(["Onyxia's Lair (40m)", "Alliance", idx + 1, s.quest ?? s.name ?? "", s.npcAndZone ?? s.location ?? "", s.detail ?? s.summary ?? ""]);
}
for (const [idx, s] of (att.onyxia.hordeSteps ?? []).entries()) {
  attRows.push(["Onyxia's Lair (40m)", "Horde", idx + 1, s.quest ?? s.name ?? "", s.npcAndZone ?? s.location ?? "", s.detail ?? s.summary ?? ""]);
}
for (const [idx, s] of (att.barrowDeeps.shards ?? []).entries()) {
  attRows.push(["The Barrow Deeps (10m)", "Hidden Wing Shard", idx + 1, s.quest ?? s.name ?? s.shard ?? "", s.npcAndZone ?? s.boss ?? "", s.detail ?? s.note ?? ""]);
}
attRows.push(["Hyjal Summit (20m)", "All Factions", 1, "No Attunement Required", "Mount Hyjal", att.hyjalSummit.summary ?? ""]);
writeCsv(
  "attunements-phase1.csv",
  ["Raid", "Faction / Wing", "Step", "Quest / Shard", "NPC / Boss / Zone", "Details"],
  attRows,
);

// 6. patch-notes-2026.csv
const patches = readJson("patch-notes-2026.json");
const patchRows = [];
for (const p of patches.patches) {
  for (const ch of p.changes ?? []) {
    patchRows.push([p.date, p.title, p.category, ch.target, ch.type, ch.summary]);
  }
}
writeCsv(
  "patch-notes-2026.csv",
  ["Date", "Patch Title", "Category", "Target", "Change Type", "Summary"],
  patchRows,
);
