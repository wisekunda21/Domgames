/* Lusaka Hustle — versioned, whitelist-only career persistence. No renderer preferences. */
export const SAVE_KEY = "lusaka-hustle-save";
const number = (v, fallback, max) =>
  Number.isFinite(v) ? Math.max(0, Math.min(max || 99999999, v)) : fallback;
const strings = (v) =>
  Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, 300) : [];
export function readSave() {
  let raw = {};
  try {
    raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}") || {};
  } catch (error) {
    raw = {};
  }
  const cfg = raw.settings || {};
  const foot = raw.foot || {};
  return {
    version: 3,
    cash: number(raw.cash, 250),
    bank: number(raw.bank, 0),
    rep: number(raw.rep, 0, 1000),
    health: number(raw.health, 100, 100) || 100,
    completed: strings(raw.completed),
    visited: strings(raw.visited),
    choices: raw.choices && typeof raw.choices === "object" ? raw.choices : {},
    weapons: strings(raw.weapons).length ? strings(raw.weapons) : ["fists"],
    ammo: raw.ammo && typeof raw.ammo === "object" ? raw.ammo : {},
    foot: {
      x: Number.isFinite(foot.x) ? Math.max(-1250, Math.min(1250, foot.x)) : 9,
      z: Number.isFinite(foot.z) ? Math.max(-1250, Math.min(1250, foot.z)) : 20,
      heading: Number.isFinite(foot.heading) ? foot.heading : Math.PI,
    },
    activeMission:
      raw.activeMission && typeof raw.activeMission.id === "string"
        ? {
            id: raw.activeMission.id,
            step: number(raw.activeMission.step, 0, 100),
            elapsed: number(raw.activeMission.elapsed, 0),
          }
        : null,
    owned: strings(raw.owned).length ? strings(raw.owned) : ["sedan"],
    shirts: strings(raw.shirts),
    outfit: typeof raw.outfit === "string" ? raw.outfit : "original",
    groceries: number(raw.groceries, 0, 999),
    water: number(raw.water, 0, 999),
    jobsDone: number(raw.jobsDone, 0),
    legacyStory: number(raw.legacyStory, number(raw.m, 0, 3), 3),
    settings: {
      master: number(cfg.master, 0.8, 1),
      effects: number(cfg.effects, raw.sound === false ? 0 : 0.7, 1),
      voice: number(cfg.voice, 0.85, 1),
      music: number(cfg.music, 0.7, 1),
      voiceOn: cfg.voiceOn !== false,
      extraGraphic: cfg.extraGraphic !== false,
    },
    first: raw.first === true,
    savedAt: raw.savedAt || null,
    migrated: raw.version === 2,
  };
}
export function writeSave(state) {
  try {
    const data = {
      version: 3,
      cash: Math.round(state.cash),
      bank: Math.round(state.bank),
      rep: state.rep,
      health: state.health,
      completed: state.completed,
      visited: state.visited,
      choices: state.choices,
      weapons: state.weapons,
      ammo: state.ammo,
      foot: state.foot,
      activeMission: state.activeMission,
      owned: state.owned,
      shirts: state.shirts,
      outfit: state.outfit,
      groceries: state.groceries,
      water: state.water,
      jobsDone: state.jobsDone,
      legacyStory: state.legacyStory,
      settings: state.settings,
      first: true,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    return false;
  }
}
