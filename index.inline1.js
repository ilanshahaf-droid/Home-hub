"use strict";
/* ---------- config ---------- */
const GH = "https://ilanshahaf-droid.github.io/";
const PROJ = {
  budget: { url: "https://pznpibrlcbjpcoxagxns.supabase.co", key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB6bnBpYnJsY2JqcGNveGFneG5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5NjEzMjUsImV4cCI6MjEwMjUzNzMyNX0.dvfKlGyI1U_E7G5POQJkLn28gky7cTyJbQqT3Mie_YU", apps: "סדר יום, תקציב, משק בית, טפסים" },
  down: { url: "https://btbqngxgxsvbcocxxdhk.supabase.co", key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ0YnFuZ3hneHN2YmNvY3h4ZGhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAwNzAwOTUsImV4cCI6MjEwNTY0NjA5NX0.Lf2BYf77Xtkp6zWyuDx8TF9BM9ceEIAG6IFVw3Viso8", apps: "מטלות הבית, חצי חצי, הקופה שלנו" }
};
/* all of Ilan's apps, like the "האפליקציות שלי" page. pkg = native Android app (opened through סדר יום) */
const APPS = [
  { g: "android", n: "סדר יום", i: "ti-checklist", u: "Reminders-web/", c: "#4f46e5", pkg: "com.ilan.reminders" },
  { g: "android", n: "אנשי הקשר", i: "ti-address-book", u: "Contacts-web/", c: "#0284c7", pkg: "com.ilan.contacts" },
  { g: "android", n: "ההודעות", i: "ti-message-circle", u: null, c: "#16a34a", pkg: "com.ilan.messages" },
  { g: "android", n: "הכספת", i: "ti-lock", u: "My-vault/", c: "#334155", pkg: "com.ilan.vault" },
  { g: "android", n: "הבלוטות׳", i: "ti-bluetooth", u: null, c: "#2563eb", pkg: "com.ilan.btmanager" },
  { g: "android", n: "מצב נהיגה", i: "ti-car", u: null, c: "#dc2626", pkg: "com.ilan.carlauncher" },
  { g: "android", n: "הבית שלי", i: "ti-home", u: null, c: "#0d9488", pkg: "com.ilan.homelauncher" },
  { g: "android", n: "פסק זמן", i: "ti-moon-stars", u: null, c: "#7c3aed", pkg: "com.ilan.timeout" },
  { g: "home", n: "תקציב", i: "ti-wallet", u: "My-budget-new/", c: "#16a34a" },
  { g: "home", n: "משק בית", i: "ti-shopping-cart", u: "House-manager/", c: "#f97316" },
  { g: "home", n: "חצי חצי", i: "ti-scale", u: "Hetzi-hetzi/", c: "#db2777" },
  { g: "home", n: "הקופה", i: "ti-pig-money", u: "Ayala-save-money/", c: "#d97706" },
  { g: "home", n: "מטלות", i: "ti-bucket", u: "Family-work/", c: "#0d9488" },
  { g: "home", n: "הזכרונות", i: "ti-photo", u: "Vacation-album/", c: "#9333ea" },
  { g: "home", n: "לאן יוצאים", i: "ti-trees", u: "Where-to-go/", c: "#65a30d" },
  { g: "work", n: "ממלא טפסים", i: "ti-file-text", u: "My-Forms/", c: "#2563eb" },
  { g: "work", n: "הסכמת הורים", i: "ti-signature", u: "My-Forms/consent/", c: "#0891b2" },
  { g: "sites", n: "מדריך חיפה", i: "ti-map-pin", u: "Haifa-guide/", c: "#0891b2" },
  { g: "sites", n: "בריאות בפשטות", i: "ti-heartbeat", u: "Be-Healthy/", c: "#e11d48" },
  { g: "sites", n: "מה לצפות?", i: "ti-device-tv", u: "streaming-app/", c: "#475569" },
  { g: "fun", n: "משחקים", i: "ti-dice-5", u: "Family-games/", c: "#7c3aed" },
  { g: "fun", n: "עד העצם", i: "ti-cards", u: "Down-to-the-bone/", c: "#b45309" },
  { g: "fun", n: "חרטטן!", i: "ti-mood-tongue-wink", u: "Shit-me-not/", c: "#ea580c" },
  { g: "fun", n: "כן·לא·אולי", i: "ti-heart", u: "Ken-lo-ulai/", c: "#e11d48" },
  { g: "fun", n: "כמה מכירים?", i: "ti-hearts", u: "couple-game/", c: "#db2777" },
  { g: "fun", n: "מילון בדרך", i: "ti-language", u: "English-learning/", c: "#0d9488" }
];
const GROUPS = { android: "אפליקציות אנדרואיד", home: "בית ומשפחה", work: "עבודה", sites: "אתרים", fun: "משחקים ולמידה" };
const MY_APPS = GH + "My-apps/";
const APP_BY = Object.fromEntries(APPS.filter(a => a.u).map(a => [a.u, a]));
const TILES = [
  { k: "budget", n: "תקציב החודש", p: "budget", app: "My-budget-new/", icon: "ti-wallet", c: "#16a34a" },
  { k: "shop", n: "רשימת קניות", p: "budget", app: "House-manager/", icon: "ti-shopping-cart", c: "#f97316" },
  { k: "chores", n: "מטלות הבית", p: "down", app: "Family-work/", icon: "ti-bucket", c: "#0d9488" },
  { k: "hetzi", n: "חצי חצי", p: "down", app: "Hetzi-hetzi/", icon: "ti-scale", c: "#db2777" },
  { k: "kupa", n: "הקופה של איילה", p: "down", app: "Ayala-save-money/", icon: "ti-pig-money", c: "#d97706" }
];
/* sections that can be shown/hidden per mode, with defaults */
const SECTIONS = [
  { k: "weather", n: "מזג אוויר", work: true, home: true },
  { k: "travel", n: "יציאה לפגישה הבאה", work: true, home: true },
  { k: "sched", n: "הלו״ז", work: true, home: true },
  { k: "week", n: "השבוע", work: true, home: true },
  ...TILES.map(t => ({ k: "t_" + t.k, n: "כרטיס " + t.n, work: t.k === "tasks", home: true })),
  { k: "qtasks", n: "משימות להיום (סימון בוצע)", work: true, home: true },
  { k: "qchores", n: "אישור מטלות", work: false, home: true },
  { k: "qshop", n: "הוספה לקניות", work: false, home: true },
  { k: "att", n: "דורש תשומת לב", work: true, home: true },
  { k: "upcoming", n: "בשבוע הקרוב (ימי הולדת ואירועים)", work: true, home: true }
];

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const LS = { get(k, d) { try { const v = localStorage.getItem("hub_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
             set(k, v) { try { localStorage.setItem("hub_" + k, JSON.stringify(v)); } catch (e) {} } };
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => "₪" + Math.round(Math.abs(n)).toLocaleString("he-IL");
const pad = n => String(n).padStart(2, "0");
const hm = ms => { const d = new Date(ms); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
const dayStart = (d = new Date(), plus = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + plus).getTime();
const ym = (d = new Date()) => d.getFullYear() + "-" + pad(d.getMonth() + 1);
const localISO = ms => { const d = new Date(ms); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
const DAYS = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "ש׳"];
/* rem_events colours are ARGB integers */
const evColor = v => typeof v === "number" && v !== 0 ? "#" + ((v >>> 0) & 0xffffff).toString(16).padStart(6, "0") : (/^#[0-9a-f]{6}$/i.test(v || "") ? v : "#4f46e5");
/* all-day events are stored with UTC-midnight bounds (end exclusive) */
const evDay = e => e.all_day ? new Date(e.start_ms).toISOString().slice(0, 10) : localISO(e.start_ms);
function evDays(e) {
  if (!e.all_day) return [localISO(e.start_ms)];
  const out = []; for (let t = e.start_ms; t < e.end_ms && out.length < 31; t += 864e5) out.push(new Date(t).toISOString().slice(0, 10));
  return out.length ? out : [evDay(e)];
}
function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }

/* ---------- mode (work / home) ---------- */
const MODE_DEF = { auto: true, days: [0, 1, 2, 3, 4], from: "08:00", to: "17:00" };
const modeCfg = () => Object.assign({}, MODE_DEF, LS.get("modeCfg", {}));
function autoMode() {
  const c = modeCfg(), d = new Date(), t = pad(d.getHours()) + ":" + pad(d.getMinutes());
  return c.days.includes(d.getDay()) && t >= c.from && t < c.to ? "work" : "home";
}
function mode() {
  const m = LS.get("manualMode", null);
  if (m && m.auto === autoMode() && m.until > Date.now()) return m.mode;
  return modeCfg().auto ? autoMode() : (LS.get("fixedMode", "home"));
}
function setMode(m) {
  if (modeCfg().auto) LS.set("manualMode", { mode: m, auto: autoMode(), until: dayStart(new Date(), 1) });
  else LS.set("fixedMode", m);
  safeRender(getCache());
}
function shown(k) {
  const m = mode(), s = LS.get("show2", {}), sec = SECTIONS.find(x => x.k === k);
  if (s[m] && k in s[m]) return s[m][k];
  return sec ? sec[m] : true;
}

/* ---------- native סדר יום links ---------- */
const IS_ANDROID = /Android/i.test(navigator.userAgent);
function nativeHref(a) {
  const fb = a.u ? GH + a.u : MY_APPS;
  if (!IS_ANDROID) return fb;
  if (a.pkg === "com.ilan.reminders") return appHref("Reminders-web/");
  return "intent://open/app/" + a.pkg + "#Intent;scheme=com.ilan.reminders;package=com.ilan.reminders;S.browser_fallback_url=" + encodeURIComponent(fb) + ";end";
}
function appHref(u) {
  if (u === "tasks" || u === "overdue") {
    if (IS_ANDROID) return "intent://open/" + u + "#Intent;scheme=com.ilan.reminders;package=com.ilan.reminders;S.browser_fallback_url=" + encodeURIComponent(GH + "Reminders-web/") + ";end";
    return GH + "Reminders-web/";
  }
  if (u === "Reminders-web/" && IS_ANDROID)
    return "intent://open#Intent;scheme=com.ilan.reminders;package=com.ilan.reminders;S.browser_fallback_url=" + encodeURIComponent(GH + u) + ";end";
  /* on the phone, web apps open in their installed app (Chrome or Samsung Internet) through סדר יום */
  if (IS_ANDROID) return "intent://open/web?u=" + encodeURIComponent(GH + u) + "&n=" + encodeURIComponent((APPS.find(a => a.u === u) || {}).n || "") + "#Intent;scheme=com.ilan.reminders;package=com.ilan.reminders;S.browser_fallback_url=" + encodeURIComponent(GH + u) + ";end";
  return GH + u;
}

/* ---------- supabase ---------- */
const SB = {};
for (const p of Object.keys(PROJ)) {
  SB[p] = window.supabase.createClient(PROJ[p].url, PROJ[p].key, {
    auth: { storageKey: "hub-auth-" + p, flowType: "implicit", detectSessionInUrl: false, persistSession: true, autoRefreshToken: true, lock: async (n, t, fn) => await fn() }
  });
}
async function consumeOAuthHash() {
  const p = LS.get("pending", null);
  if (!p || !location.hash.includes("access_token")) return;
  const h = new URLSearchParams(location.hash.slice(1));
  LS.set("pending", null);
  history.replaceState(null, "", location.pathname);
  await SB[p].auth.setSession({ access_token: h.get("access_token"), refresh_token: h.get("refresh_token") });
}
async function login(p) {
  LS.set("pending", p);
  await SB[p].auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: "select_account" } } });
}
async function logout(p) { await SB[p].auth.signOut({ scope: 'local' }); LS.set("cache", {}); loadAll(); }
const sess = {};
async function getSessions() { for (const p of Object.keys(SB)) { const { data } = await SB[p].auth.getSession(); sess[p] = data.session || null; } }

/* ---------- loaders ---------- */
const L = {};
L.events = async () => {   // today .. +8 days, used by the schedule, the week strip, travel and "upcoming"
  const t0 = dayStart(), t9 = dayStart(new Date(), 9);
  const q = cols => SB.budget.from("rem_events").select(cols).gte("end_ms", t0 - 864e5).lt("start_ms", t9).order("start_ms").limit(600);
  let { data, error } = await q("key,title,start_ms,end_ms,all_day,color,location,cal,travel_min");
  if (error && /travel_min/.test(error.message || "")) ({ data, error } = await q("key,title,start_ms,end_ms,all_day,color,location,cal"));
  if (error) throw error;
  return (data || []).filter(e => e.key !== "__ds" && e.title);
};
L.tasks = async () => {    // same rule as the app's "היום" filter
  const end = dayStart(new Date(), 8);
  const { data, error } = await SB.budget.from("rem_tasks").select("id,title,trigger_at,done,deleted,alert_mode,repeat_mode,fired,important")
    .eq("done", false).lt("trigger_at", end).limit(800);
  if (error) throw error;
  const now = Date.now(), t1 = dayStart(new Date(), 1);
  const live = (data || []).filter(t => !t.deleted && t.title && t.alert_mode !== "NONE");
  const isOver = t => (t.repeat_mode === "NONE" || (t.repeat_mode === "LIST" && t.fired)) && t.trigger_at < now;
  const today = live.filter(t => isOver(t) || t.trigger_at < t1).sort((a, b) => a.trigger_at - b.trigger_at)
    .map(t => ({ id: t.id, title: t.title, at: t.trigger_at, over: isOver(t), once: t.repeat_mode === "NONE" }));
  const week = live.filter(t => t.trigger_at >= t1).map(t => ({ title: t.title, at: t.trigger_at }));
  return { today: today.length, overdue: today.filter(t => t.over).length, list: today.slice(0, 12), week };
};
const bnorm = s => String(s || "").trim().replace(/-/g, "–").replace(/\s+/g, " ");
/* ---------- two-factor (the budget tables now require aal2) ---------- */
let _mfaP = null, _mfaSkipUntil = 0;
function mfaPrompt(factorId) {
  return new Promise(res => {
    const d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(15,18,32,.88);display:flex;align-items:center;justify-content:center;direction:rtl;padding:20px";
    d.innerHTML = '<div style="background:#fff;color:#222;border-radius:18px;padding:20px;width:min(320px,100%);text-align:center;font-family:inherit"><div style="font-size:34px">🛡️</div><b style="display:block;margin:4px 0">אימות דו-שלבי לתקציב</b><div style="font-size:13px;color:#666">הקלד את הקוד בן 6 הספרות מאפליקציית האימות</div><input id="hubMfa" inputmode="numeric" maxlength="6" autocomplete="one-time-code" style="width:100%;box-sizing:border-box;margin:12px 0 6px;padding:12px;font-size:24px;letter-spacing:8px;text-align:center;direction:ltr;border:1px solid #ccd;border-radius:12px"><div id="hubMfaErr" style="color:#c0392b;min-height:20px;font-size:13px"></div><button id="hubMfaOk" style="width:100%;padding:12px;border:0;border-radius:12px;background:#16a34a;color:#fff;font-weight:800;font-size:16px">אימות</button><button id="hubMfaNo" style="width:100%;padding:10px;border:0;background:none;color:#666;margin-top:4px">לא עכשיו</button></div>';
    document.body.appendChild(d);
    const c = SB.budget, inp = d.querySelector("#hubMfa"), err = d.querySelector("#hubMfaErr");
    setTimeout(() => inp.focus(), 80);
    const go = async () => {
      const code = inp.value.trim(); if (!/^\d{6}$/.test(code)) { err.textContent = "6 ספרות"; return; }
      err.textContent = "מאמת…";
      const ch = await c.auth.mfa.challenge({ factorId });
      if (ch.error) { err.textContent = ch.error.message; return; }
      const v = await c.auth.mfa.verify({ factorId, challengeId: ch.data.id, code });
      if (v.error) { err.textContent = "קוד שגוי"; inp.value = ""; return; }
      d.remove(); res(true);
    };
    d.querySelector("#hubMfaOk").onclick = go; inp.oninput = () => { if (inp.value.length === 6) go(); };
    d.querySelector("#hubMfaNo").onclick = () => { d.remove(); res(false); };
  });
}
async function ensureAal2() {
  const c = SB.budget;
  const a = await c.auth.mfa.getAuthenticatorAssuranceLevel();
  if (a.error || !a.data) return true;
  if (!(a.data.nextLevel === "aal2" && a.data.currentLevel !== "aal2")) return true;
  if (Date.now() < _mfaSkipUntil) return false;
  if (!_mfaP) _mfaP = (async () => {
    const f = await c.auth.mfa.listFactors();
    const t = ((f.data && f.data.totp) || []).find(x => x.status === "verified");
    if (!t) return true;
    const ok = await mfaPrompt(t.id);
    if (!ok) _mfaSkipUntil = Date.now() + 10 * 60000;
    return ok;
  })().finally(() => { _mfaP = null; });
  return _mfaP;
}
L.budget = async () => {
  if (!(await ensureAal2())) throw new Error("נדרש אימות דו-שלבי לתקציב");
  const { data, error } = await SB.budget.from("budget_data").select("data,updated_at").order("updated_at", { ascending: false }).limit(1).maybeSingle();
  if (error) throw error;
  const st = (data && data.data) || {};
  const m = ym(), manual = st.manual || [];
  const isExp = x => String(x && x.type || "").toLowerCase() === "expense";
  const splitK = manual.some(x => x && x.source === "קיבוץ" && isExp(x) && String(x.date || "").slice(0, 7) === m);
  const ao = st.amountOverrides || {};
  const rows = (st.spendee || []).filter(x => !(isExp(x) && bnorm(x.category) === "הוצאות קיבוץ" && splitK)).concat(manual);
  let spent = 0;
  for (const x of rows) {
    if (!x || !isExp(x) || String(x.date || "").slice(0, 7) !== m) continue;
    const key = [x.date || "", bnorm(x.type), Number(x.amount || 0).toFixed(2), bnorm(x.wallet), bnorm(x.note)].join("|");
    const o = ao[key];
    spent += Math.abs(o != null && isFinite(+o) ? +o : +x.amount || 0);
  }
  const b = (st.settings && st.settings.budgets) || {};
  return { spent, total: Object.values(b).reduce((s, v) => s + (+v || 0), 0) };
};
/* the same row Buy the way opens: the household's list if you're in one, else your own main list */
async function shopRow() {
  const { data, error } = await SB.budget.from("user_data").select("*").eq("kind", "shopping_lists");
  if (error) throw error;
  const uid = sess.budget.user.id, all = data || [];
  let hid = null;
  try { const r = await SB.budget.from("household_members").select("household_id").eq("user_id", uid).maybeSingle(); if (!r.error && r.data) hid = r.data.household_id; } catch (e) {}
  const own = all.filter(r => r.owner_id === uid);
  return (hid && all.find(r => r.household_id === hid))
    || own.find(r => !r.household_id && r.payload && r.payload.main) || own.find(r => !r.household_id) || own[0] || all[0] || null;
}
/* Buy the way's "current round": items added since the list was last fully bought (its card shows bought/total of it) */
function roundStats(l) {
  const items = l.items || [], bought = new Set(l.bought || []), inList = new Set(items);
  const open = items.filter(i => !bought.has(i));
  let round = Array.isArray(l.round) ? new Set(l.round.filter(i => inList.has(i))) : null;
  const closed = !!l.roundClosed;
  if (!round) round = new Set(open);
  else if (open.length && closed) round = new Set(open);
  else open.forEach(i => round.add(i));
  const done = [...round].filter(i => bought.has(i)).length;
  return { open: open.length, total: open.length ? round.size : 0, done: open.length ? done : 0 };
}
function pickList(payload) {
  const lists = (payload && Object.keys(payload).length) ? payload : { main: { name: "רשימה ראשית", items: [], bought: [] } };
  return { lists, key: lists.main ? "main" : Object.keys(lists)[0] };
}
L.shop = async () => {
  const row = await shopRow();
  const { lists, key } = pickList(row && row.payload);
  const l = lists.main || lists[key] || {}, bought = l.bought || [];
  const open = (l.items || []).filter(i => !bought.includes(i));
  const st = roundStats(l);
  return { count: open.length, done: st.done, total: st.total, sample: open.slice(0, 4), recent: bought.slice(-8).reverse() };
};
L.chores = async () => {
  const [rep, kids, chores] = await Promise.all([
    SB.down.from("ch_reports").select("*").eq("status", "pending").order("created_at").limit(50),
    SB.down.from("ch_profiles").select("*"),
    SB.down.from("ch_chores").select("*")
  ]);
  if (rep.error) throw rep.error;
  const K = Object.fromEntries((kids.data || []).map(k => [k.id, k])), C = Object.fromEntries((chores.data || []).map(c => [c.id, c]));
  const list = (rep.data || []).map(r => ({ ...r, kid: K[r.kid_id] || {}, chore: C[r.chore_id] || null }));
  return { pending: list.length, list };
};
L.hetzi = async () => {
  const { data, error } = await SB.down.from("hetzi_entries").select("type,payer,amount,split").limit(20000);
  if (error) throw error;
  let bal = 0;
  for (const e of data || []) {
    const a = +e.amount || 0, sh = e.type !== "transfer" && (e.split === "a" || e.split === "b") ? (e.split === "a" ? 1 : 0) : .5;
    if (e.type === "expense") bal += (e.payer === "a" ? a : 0) - a * sh;
    else if (e.type === "income") bal += a * sh - (e.payer === "a" ? a : 0);
    else if (e.type === "transfer") bal += e.payer === "a" ? a : -a;
  }
  return { bal };
};
L.kupa = async () => {
  const { data, error } = await SB.down.rpc("kupa_get");
  if (error) throw error;
  const tx = (data && data.tx) || [], req = (data && data.requests) || [];
  const transfers = tx.filter(t => t.type === "transfer").reduce((a, t) => a + (+t.amount || 0), 0);
  const balance = tx.reduce((a, t) => a + (t.type === "transfer" || t.pot === "bonus" ? 0 : (+t.amount || 0)), 0) + transfers;
  return { balance, pending: req.filter(r => r && r.status === "pending").length };
};
/* weather: Open-Meteo, no key; phone location if allowed, Haifa otherwise */
const WMO = c => c === 0 ? ["ti-sun", "בהיר"] : c <= 2 ? ["ti-sun-low", "מעונן חלקית"] : c === 3 ? ["ti-cloud", "מעונן"] : c <= 48 ? ["ti-mist", "ערפל"]
  : c <= 67 || (c >= 80 && c <= 82) ? ["ti-cloud-rain", "גשם"] : c <= 77 || c === 85 || c === 86 ? ["ti-snowflake", "שלג"] : ["ti-cloud-storm", "סופות רעמים"];
async function where() {
  const c = LS.get("geo", null);
  if (c && c.t > Date.now() - 6 * 3600e3) return c;
  if (c || !navigator.geolocation) { refreshGeo(); return c || { lat: 32.794, lon: 34.989, t: 0 }; }   // use the last place now, update it in the background
  return await new Promise(res => {
    if (!navigator.geolocation) return res(c || { lat: 32.794, lon: 34.989, t: 0 });
    navigator.geolocation.getCurrentPosition(p => { const v = { lat: +p.coords.latitude.toFixed(3), lon: +p.coords.longitude.toFixed(3), t: Date.now() }; LS.set("geo", v); res(v); },
      () => res(c || { lat: 32.794, lon: 34.989, t: 0 }), { timeout: 2500, maximumAge: 3 * 3600e3 });
  });
}
function refreshGeo() {
  try { navigator.geolocation.getCurrentPosition(p => LS.set("geo", { lat: +p.coords.latitude.toFixed(3), lon: +p.coords.longitude.toFixed(3), t: Date.now() }), () => {}, { timeout: 10000, maximumAge: 3 * 3600e3 }); } catch (e) {}
}
L.weather = async () => {
  const g = await where();
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${g.lat}&longitude=${g.lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`);
  if (!r.ok) throw new Error("weather " + r.status);
  const j = await r.json();
  return { t: j.current.temperature_2m, code: j.current.weather_code, max: j.daily.temperature_2m_max[0], min: j.daily.temperature_2m_min[0], rain: j.daily.precipitation_probability_max[0] };
};
const JOBS = { events: "budget", tasks: "budget", budget: "budget", shop: "budget", chores: "down", hetzi: "down", kupa: "down", weather: null };

/* ---------- quick actions (same writes as the apps themselves) ---------- */
async function markDone(id) {
  const { error } = await SB.budget.from("rem_tasks").update({ done: true, updated_at: Date.now() }).eq("id", id);
  if (error) throw error;
}
async function approveChore(r) {
  if (r.kind === "task") {
    const { error } = await SB.down.rpc("ch_review_task", { p_report: r.id, p_approve: true, p_note: null, p_total: r.credits });
    if (error) throw error; return;
  }
  const c = r.chore;
  let final = true;   // multi-execution chores pay only when this approval completes the week
  if (c && c.times_per_week > 1 && r.selection_id) {
    const { data, error } = await SB.down.from("ch_reports").select("id").eq("selection_id", r.selection_id).eq("status", "approved").neq("id", r.id);
    if (error) throw error;
    final = (data || []).length + 1 >= c.times_per_week;
  }
  const credits = !final ? 0 : (c && c.credits != null ? c.credits : r.credits);
  const { error } = await SB.down.from("ch_reports").update({ status: "approved", credits, admin_note: null, reviewed_at: new Date().toISOString() }).eq("id", r.id);
  if (error) throw error;
}
const snorm = s => (s || "").trim().replace(/\s+/g, " ");
async function addShop(raw, attempt = 0) {
  const val = snorm(raw); if (!val) return false;
  const row = await shopRow(); if (!row) throw new Error("לא נמצאה רשימת קניות");
  const { data: fresh, error: fe } = await SB.budget.from("user_data").select("*").eq("id", row.id).single();
  if (fe) throw fe;
  const { lists, key } = pickList(fresh.payload);
  const l = lists[key]; l.items = l.items || []; l.bought = l.bought || []; l.quantities = l.quantities || {};
  if (!l.items.includes(val)) {
    l.items.push(val);
    l.addedBy = l.addedBy || {};
    const u = sess.budget.user, meta = u.user_metadata || {};
    l.addedBy[val] = { n: (meta.display_name || (u.email || "").split("@")[0] || "").trim(), e: u.email };
  }
  l.bought = l.bought.filter(i => i !== val);
  const stamp = new Date(Math.max(Date.now(), (Date.parse(fresh.updated_at || "") || 0) + 1)).toISOString();
  let q = SB.budget.from("user_data").update({ payload: lists, updated_at: stamp }).eq("id", row.id);
  q = fresh.updated_at ? q.eq("updated_at", fresh.updated_at) : q.is("updated_at", null);
  const { data: upd, error: ue } = await q.select("updated_at");
  if (ue) throw ue;
  if (!upd || !upd.length) { if (attempt < 3) return addShop(raw, attempt + 1); throw new Error("הרשימה השתנתה, נסה שוב"); }
  try { SB.budget.functions.invoke("notify-shopping", { body: { action: "added", row_id: row.id, list_id: key, items: [val] } }).catch(() => {}); } catch (e) {}
  return true;
}

/* ---------- render ---------- */
function greet() {
  const h = new Date().getHours();
  $("hello").textContent = (h < 5 ? "לילה טוב" : h < 12 ? "בוקר טוב" : h < 17 ? "צהריים טובים" : h < 21 ? "ערב טוב" : "לילה טוב") + ", אילן";
  $("today").textContent = new Date().toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" });
}
let appsAll = false;
function renderApps() {
  const order = mode() === "work" ? ["android", "work", "home", "sites", "fun"] : ["android", "home", "work", "sites", "fun"];
  const show = appsAll ? order : order.slice(0, 3);
  const icon = a => `<a class="app" href="${a.pkg ? nativeHref(a) : appHref(a.u)}" style="--c:${a.c}"><span class="sq"><i class="ti ${a.i}" aria-hidden="true"></i></span>${esc(a.n)}</a>`;
  $("apps").innerHTML = show.map(g => `<div class="glab">${GROUPS[g]}</div><div class="apps">${APPS.filter(a => a.g === g).map(icon).join("")}</div>`).join("")
    + `<div class="appsfoot"><button class="btn" id="appsMore">${appsAll ? "פחות" : "עוד אתרים ומשחקים"}<i class="ti ti-chevron-${appsAll ? "up" : "down"}"></i></button><a class="btn" href="${MY_APPS}"><i class="ti ti-download"></i>הורדות ועדכונים</a></div>`;
}
function renderConn() {
  const missing = Object.keys(PROJ).filter(p => !sess[p]);
  $("connBanner").hidden = !missing.length;
  $("connBtns").innerHTML = missing.map(p => `<button class="btn pri" data-login="${p}"><i class="ti ti-brand-google"></i>${esc(PROJ[p].apps)}</button>`).join("");
}
function tileHTML(t, D) {
  const d = t.k === "tasks" ? D.tasks : D[t.k];
  let num = "—", hint = "", cls = "", extra = "", badge = 0, href = appHref(t.app);
  if (!sess[t.p]) hint = "לא מחובר";
  else if (d === undefined) num = "…";
  else if (d && d.err) { hint = "שגיאה בטעינה"; cls = "bad"; }
  else if (t.k === "tasks") { num = d.today; hint = d.overdue ? d.overdue + " באיחור" : "אין באיחור"; cls = d.overdue ? "warn" : "ok"; badge = d.overdue; if (d.overdue) href = appHref("overdue"); }
  else if (t.k === "budget") {
    num = money(d.spent);
    if (d.total > 0) { const pc = d.spent / d.total * 100; hint = Math.round(pc) + "% מתוך " + money(d.total); cls = pc > 100 ? "bad" : pc > 85 ? "warn" : "";
      extra = `<div class="bar"><i class="${pc > 100 ? "over" : ""}" style="width:${Math.min(100, pc).toFixed(0)}%"></i></div>`; }
    else hint = "הוצאות החודש";
  }
  else if (t.k === "shop") { const tot = d.total != null ? d.total : d.count, dn = d.done || 0;
    num = `<span dir="ltr">${dn}/${tot}</span>`; hint = d.count ? "נשארו " + d.count + " לקנות" : "הכול נקנה";
    if (tot) extra = `<div class="bar"><i style="width:${Math.round(dn / tot * 100)}%"></i></div>`; }
  else if (t.k === "chores") { num = d.pending; hint = d.pending ? "ממתינים לאישור" : "אין ממתינים"; cls = d.pending ? "warn" : "ok"; badge = d.pending; }
  else if (t.k === "hetzi") { num = money(d.bal); hint = Math.abs(d.bal) < 0.5 ? "מאוזן" : d.bal > 0 ? "קרן חייבת לך" : "אתה חייב לקרן"; }
  else if (t.k === "kupa") { num = money(d.balance); hint = d.pending ? (d.pending === 1 ? "בקשה חדשה" : d.pending + " בקשות חדשות") : "יתרה בקופה"; cls = d.pending ? "warn" : ""; badge = d.pending; }
  return `<a class="tile" href="${href}" style="--c:${t.c}">${badge ? `<span class="badge">${badge}</span>` : ""}<span class="ico"><i class="ti ${t.icon}" aria-hidden="true"></i></span><div class="lab">${esc(t.n)}</div><div class="num">${num}</div>${extra}<div class="hint ${cls}">${esc(hint)}</div></a>`;
}
function evRow(e, withLoc) {
  return `<div class="ev" style="--ec:${evColor(e.color)}"><span class="strip"></span><div><div class="n">${esc(e.title)}</div><div class="t">${e.all_day ? "כל היום" : hm(e.start_ms) + " – " + hm(e.end_ms)}</div>${withLoc && e.location ? `<div class="loc"><i class="ti ti-map-pin"></i>${esc(e.location)}</div>` : ""}</div></div>`;
}
function schedOf(ev) {
  const now = Date.now(), ti = localISO(now), tm = localISO(dayStart(new Date(), 1));
  const today = ev.filter(e => evDays(e).includes(ti) && (e.all_day || e.end_ms > now));
  if (today.length) return { label: "היום", list: today };
  return { label: "מחר", list: ev.filter(e => evDays(e).includes(tm)) };
}
let selDay = null;
function renderWeek(D) {
  const ev = D.events && !D.events.err ? D.events : [], tk = D.tasks && !D.tasks.err ? D.tasks : null;
  const cells = [];
  for (let i = 0; i < 7; i++) {
    const ms = dayStart(new Date(), i), iso = localISO(ms), d = new Date(ms);
    const evs = ev.filter(e => evDays(e).includes(iso));
    const tks = tk ? (i === 0 ? tk.list : tk.week.filter(t => localISO(t.at) === iso)) : [];
    const cols = [...new Set(evs.map(e => evColor(e.color)))].slice(0, 3);
    if (tks.length && cols.length < 3) cols.push("#94a3b8");
    cells.push(`<button class="day ${i === 0 ? "today" : ""} ${selDay === iso ? "sel" : ""}" data-day="${iso}"><span class="dn">${DAYS[d.getDay()]}</span><span class="dd">${d.getDate()}</span><span class="dots">${cols.map(c => `<i style="--c2:${c}"></i>`).join("")}</span></button>`);
  }
  $("week").innerHTML = cells.join("");
  if (!selDay) { $("dayList").hidden = true; return; }
  const evs = ev.filter(e => evDays(e).includes(selDay));
  const tks = tk ? (selDay === localISO(Date.now()) ? tk.list : tk.week.filter(t => localISO(t.at) === selDay)) : [];
  const rows = [...evs.map(e => `<div class="mini"><span>${e.all_day ? "כל היום" : hm(e.start_ms)}</span><span>${esc(e.title)}</span></div>`),
                ...tks.map(t => `<div class="mini"><span>${hm(t.at)}</span><span>☑️ ${esc(t.title)}</span></div>`)];
  $("dayList").hidden = false;
  $("dayList").innerHTML = rows.length ? rows.join("") : '<div class="empty">יום פנוי</div>';
}
function renderTravel(D) {
  const el = $("travel");
  const ev = D.events && !D.events.err ? D.events : null;
  if (!ev || !shown("travel")) { el.hidden = true; return; }
  const now = Date.now();
  const next = ev.find(e => !e.all_day && e.location && e.start_ms > now && e.start_ms - now < 14 * 3600e3);
  if (!next) { el.hidden = true; return; }
  const leave = next.travel_min ? next.start_ms - next.travel_min * 60e3 : 0;
  const waze = "https://waze.com/ul?q=" + encodeURIComponent(next.location) + "&navigate=yes";
  el.hidden = false;
  el.innerHTML = `<span class="ico"><i class="ti ti-car"></i></span><div class="txt">${leave ? `לצאת ב-<b>${hm(leave)}</b> · ${next.travel_min} דק׳ נסיעה` : `<b>${esc(next.title)}</b> ב-${hm(next.start_ms)}`}<small>${leave ? esc(next.title) + " ב-" + hm(next.start_ms) + " · " : ""}${esc(next.location)}</small></div><a class="waze" href="${waze}"><i class="ti ti-navigation"></i>Waze</a>`;
}
function renderWeather(D) {
  const w = D.weather;
  if (!shown("weather") || !w || w.err) { $("wx").innerHTML = ""; return; }
  const [ic, txt] = WMO(w.code);
  $("wx").innerHTML = `<i class="ti ${ic}"></i><div><b>${Math.round(w.t)}°</b><small>${txt} · ${Math.round(w.min)}°–${Math.round(w.max)}°${w.rain >= 20 ? " · " + w.rain + "% גשם" : ""}</small></div>`;
}
function renderQTasks(D) {
  const t = D.tasks;
  $("qOver").textContent = t && !t.err && t.overdue ? "· " + t.overdue + " באיחור" : "";
  if (!sess.budget) { $("qTasks").innerHTML = '<div class="empty">צריך להתחבר</div>'; return; }
  if (!t) { $("qTasks").innerHTML = '<div class="empty">טוען…</div>'; return; }
  if (t.err) { $("qTasks").innerHTML = '<div class="empty">לא נטען</div>'; return; }
  if (!t.list.length) { $("qTasks").innerHTML = '<div class="empty"><i class="ti ti-circle-check"></i>אין משימות להיום</div>'; return; }
  $("qTasks").innerHTML = t.list.slice(0, 6).map(x => `<div class="qrow"><button class="chk ${x.once ? "" : "ro"}" ${x.once ? `data-done="${x.id}"` : `title="משימה חוזרת: מסמנים באפליקציה"`} aria-label="בוצע"><i class="ti ti-check"></i></button><div class="grow ${x.over ? "late" : ""}">${esc(x.title)}<small>${x.over ? "באיחור · " : ""}${localISO(x.at) === localISO(Date.now()) ? hm(x.at) : new Date(x.at).toLocaleDateString("he-IL", { day: "numeric", month: "numeric" }) + " " + hm(x.at)}</small></div></div>`).join("")
    + (t.list.length > 6 ? `<div class="qrow"><a class="grow" href="${appHref("tasks")}" style="color:var(--c)">ועוד ${t.list.length - 6}…</a></div>` : "");
}
function renderQChores(D) {
  const c = D.chores, card = $("cardChores");
  card.hidden = !shown("qchores") || !c || c.err || !c.list || !c.list.length;
  if (card.hidden) return;
  $("qChores").innerHTML = c.list.map(r => {
    const title = r.chore ? r.chore.title : (r.title || "משימה");
    const em = (r.chore && r.chore.emoji) || r.emoji || "✅";
    return `<div class="qrow"><span class="kid">${esc(r.kid.avatar || em)}</span><div class="grow">${esc(title)}<small>${esc(r.kid.display_name || "")} · ${new Date(r.created_at).toLocaleDateString("he-IL", { weekday: "short", day: "numeric", month: "numeric" })}</small></div><button class="okbtn" data-approve="${esc(r.id)}"><i class="ti ti-check"></i>אישור</button></div>`;
  }).join("");
}
function renderShopSugg(D) {
  const s = D.shop;
  $("shopSugg").innerHTML = s && !s.err && s.recent ? s.recent.slice(0, 6).map(x => `<button data-sugg="${esc(x)}">+ ${esc(x)}</button>`).join("") : "";
}
function renderUpcoming(D) {
  const ev = D.events && !D.events.err ? D.events : null;
  if (!ev) { $("cardUp").hidden = true; return; }
  const t1 = localISO(Date.now()), t8 = localISO(dayStart(new Date(), 8));
  const bday = e => /הולד|birthday|יום ההולדת|contacts|אנשי קשר/i.test((e.cal || "") + " " + e.title);
  const seen = new Set();
  const items = ev.filter(e => e.all_day && evDay(e) >= t1 && evDay(e) < t8).filter(e => { const k = e.title + evDay(e); if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => (bday(b) - bday(a)) || a.start_ms - b.start_ms).slice(0, 8).sort((a, b) => a.start_ms - b.start_ms);
  $("cardUp").hidden = !shown("upcoming") || !items.length;
  const when = iso => { const d = new Date(iso + "T12:00:00"); const diff = Math.round((dayStart(d) - dayStart()) / 864e5);
    return diff === 0 ? "היום" : diff === 1 ? "מחר" : "יום " + DAYS[d.getDay()] + " " + d.getDate() + "." + (d.getMonth() + 1); };
  $("upList").innerHTML = items.map(e => `<div class="up"><span class="em">${bday(e) ? "🎂" : "📌"}</span><span class="when">${when(evDay(e))}</span><span>${esc(e.title)}</span></div>`).join("");
}
function render(D) {
  greet(); renderConn();
  const m = mode();
  document.body.classList.toggle("work", m === "work");
  document.querySelectorAll("#modeSeg button").forEach(b => b.classList.toggle("on", b.dataset.mode === m));
  // tiles
  $("tiles").innerHTML = TILES.filter(t => shown("t_" + t.k)).map(t => tileHTML(t, D)).join("");
  $("tiles").hidden = !$("tiles").innerHTML;
  $("tiles").style.gridTemplateColumns = TILES.filter(t => shown("t_" + t.k)).length === 1 ? "1fr" : "";
  // schedule
  $("cardSched").hidden = !shown("sched");
  if (!sess.budget) $("schedBody").innerHTML = '<div class="empty">צריך להתחבר כדי לראות את היומן</div>';
  else if (D.events === undefined) $("schedBody").innerHTML = '<div class="empty">טוען…</div>';
  else if (D.events.err) $("schedBody").innerHTML = '<div class="empty">היומן לא נטען</div>';
  else {
    const s = schedOf(D.events);
    $("schedTitle").textContent = "הלו״ז · " + s.label;
    $("schedBody").innerHTML = s.list.length ? s.list.slice(0, 6).map(e => evRow(e, true)).join("") : '<div class="empty">אין אירועים ' + (s.label === "היום" ? "נוספים היום" : "מחר") + "</div>";
  }
  const part = f => { try { f(); } catch (e) { console.warn("part", e); } };
  $("cardWeek").hidden = !shown("week") || !sess.budget; part(() => renderWeek(D));
  part(() => renderTravel(D)); part(() => renderWeather(D));
  $("cardTasks").hidden = !shown("qtasks"); part(() => renderQTasks(D));
  part(() => renderQChores(D));
  $("cardShop").hidden = !shown("qshop") || !sess.budget; part(() => renderShopSugg(D));
  part(() => renderUpcoming(D));
  // attention
  $("cardAtt").hidden = !shown("att");
  const items = [], dis = LS.get("dismiss", {});
  const add = (id, icon, text, url, c, work) => { if (!dis[id] && (m === "home" || work)) items.push({ id, icon, text, url, c: c || (APP_BY[url] || {}).c || "#e11d48" }); };
  if (D.tasks && !D.tasks.err && D.tasks.overdue) add("ov" + dayStart() + "_" + D.tasks.overdue, "ti-clock-exclamation",
    (D.tasks.overdue === 1 ? "משימה באיחור: " : D.tasks.overdue + " משימות באיחור: ") + D.tasks.list.filter(t => t.over).slice(0, 3).map(t => t.title).join(", "), "overdue", "#4f46e5", true);
  if (D.chores && !D.chores.err && D.chores.pending && !shown("qchores")) add("ch" + D.chores.pending + "_" + dayStart(), "ti-bucket", D.chores.pending + " דיווחי מטלות מחכים לאישור שלך", "Family-work/");
  if (D.kupa && !D.kupa.err && D.kupa.pending) add("ku" + D.kupa.pending + "_" + dayStart(), "ti-pig-money", (D.kupa.pending === 1 ? "בקשה חדשה" : D.kupa.pending + " בקשות חדשות") + " מאיילה בקופה", "Ayala-save-money/");
  if (D.shop && !D.shop.err && D.shop.count) add("sh" + D.shop.sample.join(), "ti-shopping-cart", "ברשימת הקניות: " + D.shop.sample.join(", ") + (D.shop.count > 4 ? " ועוד " + (D.shop.count - 4) : ""), "House-manager/");
  const d = new Date();
  if (d.getDate() <= 5) add("att" + ym(), "ti-file-text", "כרטיס נוכחות ודוח גפ״ן לחודש " + new Date(d.getFullYear(), d.getMonth() - 1, 1).toLocaleDateString("he-IL", { month: "long" }), "My-Forms/", null, true);
  if (D.budget && !D.budget.err && D.budget.total > 0 && D.budget.spent > D.budget.total) add("bo" + ym(), "ti-alert-triangle", "חרגת מהתקציב החודשי ב-" + money(D.budget.spent - D.budget.total), "My-budget-new/");
  $("attList").innerHTML = items.length
    ? items.map(x => `<li data-id="${esc(x.id)}" style="--c:${x.c}"><span class="ico"><i class="ti ${x.icon}" aria-hidden="true"></i></span><a href="${appHref(x.url)}">${esc(x.text)}</a><button class="x" data-dis="${esc(x.id)}" aria-label="הסתר"><i class="ti ti-x"></i></button></li>`).join("")
    : '<li class="empty"><i class="ti ti-circle-check"></i>הכול מטופל. אין משהו שמחכה לך.</li>';
  // chips
  const c = [];
  if (D.events && !D.events.err) { const s = schedOf(D.events); c.push(`<span class="chip"><i class="ti ti-calendar"></i><b>${s.list.length}</b> אירועים ${s.label}</span>`); }
  if (D.tasks && !D.tasks.err) c.push(`<span class="chip"><i class="ti ti-checklist"></i><b>${D.tasks.today}</b> משימות</span>`);
  const pend = ((D.chores && D.chores.pending) || 0) + ((D.kupa && D.kupa.pending) || 0);
  if (pend && m === "home") c.push(`<span class="chip"><i class="ti ti-bell"></i><b>${pend}</b> לאישור</span>`);
  $("chips").innerHTML = c.join("");
  document.querySelectorAll("[data-app]").forEach(el => el.href = appHref(el.dataset.app));
  if (renderApps.lastMode !== m) { renderApps.lastMode = m; renderApps(); }
}
function renderSettings() {
  $("setConn").innerHTML = Object.keys(PROJ).map(p => `<div class="row"><div>${esc(PROJ[p].apps)}<small>${sess[p] ? "מחובר: " + esc(sess[p].user.email) : "לא מחובר"}</small></div>${sess[p] ? `<button class="btn" data-logout="${p}">התנתקות</button>` : `<button class="btn pri" data-login="${p}"><i class="ti ti-brand-google"></i>התחברות</button>`}</div>`).join("");
  const mc = modeCfg();
  $("setMode").innerHTML = `<label class="row"><div>מעבר אוטומטי לפי שעות העבודה<small>אפשר תמיד להחליף ידנית בכותרת</small></div><input type="checkbox" class="sw" id="mAuto" ${mc.auto ? "checked" : ""}></label>
    <div class="row" ${mc.auto ? "" : "hidden"}><span>ימי עבודה</span><div class="days" id="mDays">${DAYS.slice(0, 6).map((n, i) => `<button data-wd="${i}" class="${mc.days.includes(i) ? "on" : ""}">${n}</button>`).join("")}</div></div>
    <div class="row" ${mc.auto ? "" : "hidden"}><span>שעות</span><span><input type="time" id="mFrom" value="${mc.from}"> – <input type="time" id="mTo" value="${mc.to}"></span></div>`;
  $("setShow").innerHTML = `<div class="row"><b style="font-weight:600">רכיב</b><div class="two"><label>בית</label><label>עבודה</label></div></div>` +
    SECTIONS.map(s => { const v = md => { const st = LS.get("show2", {}); return st[md] && s.k in st[md] ? st[md][s.k] : s[md]; };
      return `<div class="row"><span>${esc(s.n)}</span><div class="two"><label><input type="checkbox" class="sw" data-show="home:${s.k}" ${v("home") ? "checked" : ""}></label><label><input type="checkbox" class="sw" data-show="work:${s.k}" ${v("work") ? "checked" : ""}></label></div></div>`; }).join("") +
    `<div class="row"><span>להחזיר התראות שהוסתרו</span><button class="btn" id="undis">החזרה</button></div>`;
}

/* ---------- load ---------- */
const CACHE_V = 4;   // bump when the shape of saved data changes, so old saved data is never drawn with new code
function getCache() { const c = LS.get("cache", {}); return c && c.v === CACHE_V ? c : { v: CACHE_V }; }
let busy = false;
async function loadAll() {
  if (busy) return; busy = true; $("refreshBtn").classList.add("spin");
  try {
    await getSessions();
    const cache = getCache();
    safeRender(cache);
    const D = Object.assign({}, cache);
    let pendingDraw = false;
    const draw = () => { if (pendingDraw) return; pendingDraw = true; requestAnimationFrame(() => { pendingDraw = false; safeRender(D); }); };
    await Promise.all(Object.entries(JOBS).map(async ([k, p]) => {
      if (p && !sess[p]) { delete D[k]; return; }
      try { D[k] = await L[k](); } catch (e) { console.warn(k, e); if (!cache[k]) D[k] = { err: String(e.message || e) }; }
      draw();   // each part appears as soon as its own data arrives
    }));
    const keep = { v: CACHE_V }; for (const k in D) if (D[k] && !D[k].err) keep[k] = D[k];
    keep.v = CACHE_V;
    LS.set("cache", keep);
    safeRender(D);
    $("upd").textContent = "עודכן " + hm(Date.now());
  } catch (e) { console.warn(e); }
  finally { busy = false; $("refreshBtn").classList.remove("spin"); }
}
/* a broken part must never stop the rest of the page */
function safeRender(D) {
  try { render(D); } catch (e) { console.warn("render", e); LS.set("cache", { v: CACHE_V }); }
}

/* ---------- events ---------- */
document.addEventListener("click", async e => {
  if (e.target.closest("#appsMore")) { appsAll = !appsAll; renderApps(); return; }
  const b = e.target.closest("[data-login],[data-logout],[data-dis],#undis,[data-mode],[data-day],[data-done],[data-approve],[data-sugg],[data-wd]");
  if (!b) return;
  if (b.dataset.login) login(b.dataset.login);
  else if (b.dataset.logout) { logout(b.dataset.logout).then(renderSettings); }
  else if (b.dataset.dis) { e.preventDefault(); const d = LS.get("dismiss", {}); d[b.dataset.dis] = Date.now(); LS.set("dismiss", d); safeRender(getCache()); }
  else if (b.id === "undis") { LS.set("dismiss", {}); safeRender(getCache()); }
  else if (b.dataset.mode) setMode(b.dataset.mode);
  else if (b.dataset.day) { selDay = selDay === b.dataset.day ? null : b.dataset.day; renderWeek(getCache()); }
  else if (b.dataset.wd != null) { const c = modeCfg(), i = +b.dataset.wd; c.days = c.days.includes(i) ? c.days.filter(x => x !== i) : [...c.days, i]; LS.set("modeCfg", c); renderSettings(); safeRender(getCache()); }
  else if (b.dataset.done) {
    b.classList.add("done"); b.disabled = true;
    try { await markDone(+b.dataset.done); toast("סומן כבוצע ✓"); } catch (err) { b.classList.remove("done"); b.disabled = false; toast("לא נשמר: " + (err.message || err)); return; }
    const c = getCache(); if (c.tasks) { c.tasks.list = c.tasks.list.filter(t => t.id !== +b.dataset.done); c.tasks.today = c.tasks.list.length; c.tasks.overdue = c.tasks.list.filter(t => t.over).length; LS.set("cache", c); }
    setTimeout(() => safeRender(getCache()), 350);
  }
  else if (b.dataset.approve) {
    const c = getCache(), r = c.chores && c.chores.list.find(x => String(x.id) === b.dataset.approve);
    if (!r) return;
    b.disabled = true;
    try { await approveChore(r); toast("אושר ✓"); } catch (err) { b.disabled = false; toast("האישור נכשל: " + (err.message || err)); return; }
    c.chores.list = c.chores.list.filter(x => x !== r && String(x.id) !== b.dataset.approve); c.chores.pending = c.chores.list.length; LS.set("cache", c); safeRender(c);
  }
  else if (b.dataset.sugg) { $("shopIn").value = b.dataset.sugg; $("shopForm").requestSubmit(); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset && t.dataset.show) { const [md, k] = t.dataset.show.split(":"); const s = LS.get("show2", {}); s[md] = s[md] || {}; s[md][k] = t.checked; LS.set("show2", s); safeRender(getCache()); }
  else if (t.id === "mAuto") { const c = modeCfg(); c.auto = t.checked; if (!c.auto) LS.set("fixedMode", mode()); LS.set("modeCfg", c); LS.set("manualMode", null); renderSettings(); safeRender(getCache()); }
  else if (t.id === "mFrom" || t.id === "mTo") { const c = modeCfg(); c[t.id === "mFrom" ? "from" : "to"] = t.value; LS.set("modeCfg", c); safeRender(getCache()); }
});
$("shopForm").addEventListener("submit", async e => {
  e.preventDefault();
  const v = $("shopIn").value; if (!snorm(v)) return;
  const btn = e.target.querySelector("button"); btn.disabled = true;
  try { await addShop(v); toast(`"${snorm(v)}" נוסף לקניות ✓`); $("shopIn").value = ""; $("shopIn").blur();
    const c = getCache(); if (c.shop) { c.shop.count++; c.shop.recent = (c.shop.recent || []).filter(x => x !== snorm(v)); LS.set("cache", c); safeRender(c); } }
  catch (err) { toast("לא נוסף: " + (err.message || err)); }
  btn.disabled = false;
});
$("setBtn").onclick = () => { renderSettings(); $("sheet").classList.add("on"); };
$("closeSet").onclick = () => $("sheet").classList.remove("on");
$("sheet").onclick = e => { if (e.target.id === "sheet") $("sheet").classList.remove("on"); };
$("refreshBtn").onclick = loadAll;
document.addEventListener("visibilitychange", () => { if (!document.hidden) loadAll(); });

(async () => {
  renderApps(); greet();
  try { await consumeOAuthHash(); } catch (e) { console.warn(e); }
  loadAll();
  setInterval(() => { if (!document.hidden) loadAll(); }, 5 * 60 * 1000);
  setInterval(() => { if (!document.hidden && !busy) safeRender(getCache()); }, 60 * 1000);   // mode / travel / greeting follow the clock
})();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
