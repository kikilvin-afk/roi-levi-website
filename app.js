{
"use strict";
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cfg = window.SITE_CONFIG || {};
const store = { get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { sessionStorage.setItem(k,v); } catch(e){} } };

/* ---------- content ---------- */
const icons = {
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  pen:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  map:'<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gift:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3"/>'
};
const ic = (k) => `<div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg></div>`;

const trust = [["gift","ייעוץ ותכנון בחינם"],["user","עבודה ישירה מולי"],["key","האתר רשום על שמך"],["pen","ליווי גם אחרי ההשקה"]];
const services = [
  ["phone","מותאם לנייד","רוב הלקוחות גולשים מהטלפון. כל אתר נבנה קודם כול למסך קטן."],
  ["bolt","מהיר במיוחד","אתר שנטען מהר משאיר את הלקוח, ונחשב טוב יותר גם בגוגל."],
  ["search","מוכן לגוגל","מבנה, כותרות ותיאורים נכונים, כדי שימצאו אותך בחיפוש."],
  ["chat","פנייה בלחיצה","כפתור וואטסאפ, חיוג וטופס פנייה, תמיד במקום בולט."],
  ["lock","מאובטח","חיבור מאובטח, הגנה מספאם ועדכונים שוטפים."],
  ["pen","עדכונים אחרי ההשקה","רוצה לשנות מחיר או תמונה? הודעה אחת ואני מעדכן."]
];
const cmpNo = ["לקוחות לא מוצאים אותך בגוגל","קשה להבין מה אתה מציע ובכמה","הלקוח עובר למתחרה שיש לו אתר"];
const cmpYes = ["מופיעים כשלקוחות מחפשים את השירות שלך","כל המידע במקום אחד, נגיש מהטלפון","לקוחות פונים אליך בלחיצה, גם בלילה"];
const steps = [
  ["שיחת ייעוץ","מדברים על העסק ועל מה שהאתר צריך להשיג.","בחינם"],
  ["תכנון ועיצוב","מתכננים את המבנה ומעצבים לפי הסגנון שלך.","בחינם עד האישור"],
  ["בנייה ובדיקות","בונה ובודק בטלפון, במחשב ובכל הדפדפנים.",""],
  ["השקה וליווי","האתר עולה לאוויר, ואני ממשיך ללוות ולעדכן.",""]
];
const reviews = [
  ["נדב אוליסקר","תודה רבה רועי, המחיר יצא ממש משתלם ועד עכשיו אני מקבל יותר לקוחות בפער."],
  ["עמית שלף","האתר יצא מעולה. ניסיתי לעבוד לפני שפגשתי את רועי עם עוד כמה אנשים, לא היו רציניים ולא זמינים. עד היום רועי עוזר לי במידה ואני רוצה לשנות מחירים וכו׳... ממליץ מאוד."],
  ["ים יעקב","לא נתקלתי בשירות כל כך אדיב בחיים. האתר מאוד עזר לי ומאוד מצליח, נראה בדיוק כמו מה שתכננו. תודה."],
  ["ליאור אלקון","ממליץ מאוד על רועי, הוא עזר לי מאוד, היה נחמד והסביר על הכול."],
  ["יפתח יוסף","הרבה לקוחות אמרו לי שאני צריך אתר. חבר המליץ לי על רועי וצדק, בנה לי אתר בדיוק כמו שרציתי, נוח ומשתלם."]
];
const tips = [
  ["phone","קודם כול הטלפון","טקסט קריא בלי הגדלה, כפתורים גדולים ותפריט פשוט."],
  ["chat","פעולה אחת ברורה","החלט מה הלקוח צריך לעשות (להתקשר, וואטסאפ, תור) ושים את זה למעלה."],
  ["map","פרופיל עסק בגוגל","מחברים אותו לאתר, וככה מופיעים גם במפות ובחיפוש מקומי."],
  ["star","ביקורות אמיתיות","בקש מלקוחות מרוצים לכתוב. זה משכנע יותר מכל משפט שיווקי."],
  ["img","תמונות של העסק","תמונות אמיתיות שלך ושל העבודות בונות אמון יותר מתמונות מאגר."],
  ["key","הדומיין על שמך","כך תמיד תוכל לעדכן או לעבור, בלי תלות באף אחד."]
];
const faq = [
  ["כמה עולה אתר?","תלוי בהיקף: כמה עמודים ואילו פיצ׳רים. הייעוץ והתכנון בחינם, ובסופם תקבל הצעת מחיר מסודרת בלי התחייבות."],
  ["כמה זמן זה לוקח?","אתר תדמית רגיל לוקח בדרך כלל ימים עד שבועות בודדים. נקבע לוח זמנים כבר בשיחה הראשונה."],
  ["צריך להכין טקסטים ותמונות?","עדיף תמונות אמיתיות של העסק. את הטקסטים נכתוב יחד."],
  ["אפשר לשנות דברים אחרי ההשקה?","כן. שולחים לי הודעה (מחירים, תמונות, שעות) ואני מעדכן."],
  ["למה לבחור במישהו בן 16?","כי מה שקובע זה התוצאה והשירות: זמינות, רצינות ואתר שעובד. תקרא מה הלקוחות כתבו."]
];

$("trust").innerHTML = trust.map(([k,t]) => `<div>${ic(k)}<span>${esc(t)}</span></div>`).join("");
$("servicesGrid").innerHTML = services.map(([k,t,d]) => `<div class="item">${ic(k)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("");
$("cmpNo").innerHTML = cmpNo.map((t) => `<li>${esc(t)}</li>`).join("");
$("cmpYes").innerHTML = cmpYes.map((t) => `<li>${esc(t)}</li>`).join("");
$("steps").innerHTML = steps.map(([t,d,n]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span>${n?`<br><small>${esc(n)}</small>`:""}</li>`).join("");
$("quotes").innerHTML = reviews.map(([n,q],i) => `<figure class="q"><blockquote>״${esc(q)}״</blockquote><figcaption><span class="av c${i}" aria-hidden="true">${esc(n.charAt(0))}</span><div><b>${esc(n)}</b><span>לקוח</span></div></figcaption></figure>`).join("");
$("faces").innerHTML = reviews.map(([n],i) => `<span class="c${i}">${esc(n.charAt(0))}</span>`).join("");
$("tipsGrid").innerHTML = tips.map(([k,t,d]) => `<div class="item">${ic(k)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("");
$("faqList").innerHTML = faq.map(([q,a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
$("year").textContent = new Date().getFullYear();

/* direct contact links (only if configured) */
{
  const parts = [];
  const wa = String(cfg.whatsapp || "").replace(/\D/g, "");
  if (wa.length >= 9) parts.push(`<a class="btn wa" href="https://wa.me/${wa}" target="_blank" rel="noopener noreferrer">שליחת וואטסאפ</a>`);
  const ph = String(cfg.phone || "");
  if (/^[0-9\- ]{9,14}$/.test(ph)) parts.push(`<a class="btn ghost" href="tel:${esc(ph.replace(/\D/g, ""))}" dir="ltr">${esc(ph)}</a>`);
  const em = String(cfg.email || "");
  if (/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(em)) parts.push(`<a class="btn ghost" href="mailto:${esc(em)}">${esc(em)}</a>`);
  $("direct").innerHTML = parts.join("");
}

/* ---------- backend ---------- */
let sb = null;
try {
  if (cfg.supabaseUrl && cfg.supabaseAnonKey && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(cfg.supabaseUrl) && window.supabase) {
    sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" } });
  }
} catch (e) { sb = null; }
const OFFLINE = "החיבור לשרת עדיין לא הוגדר. האפשרות תיפתח כשהאתר יעלה לאוויר.";

const say = (el, text, ok) => { el.textContent = text; el.className = "msg " + (ok ? "ok" : "err"); };
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 120;
const passOk = (v) => v.length >= 8 && v.length <= 72 && /[A-Za-z֐-׿]/.test(v) && /\d/.test(v);
const phoneOk = (v) => /^[0-9+\-() ]{9,20}$/.test(v);
const busy = (form, on) => form.querySelectorAll("button[type=submit]").forEach((b) => { b.disabled = on; });

/* simple client-side brake on repeated attempts (the server has its own rate limits) */
const brake = { fails: 0, until: 0 };
const braked = () => Date.now() < brake.until;
const failed = () => { brake.fails++; if (brake.fails >= 5) { brake.until = Date.now() + 60000; brake.fails = 0; } };

/* ---------- dialogs ---------- */
const openDlg = (d) => { document.querySelectorAll("dialog[open]").forEach((o) => { if (o !== d) o.close(); }); if (typeof d.showModal === "function") { if (!d.open) d.showModal(); } else d.setAttribute("open", ""); };
document.querySelectorAll("dialog").forEach((d) => {
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
});

/* ---------- lead capture (popup + contact form) ---------- */
const leadDlg = $("leadDlg");
const openLead = () => { $("leadMsg").textContent = ""; store.set("leadSeen", "1"); openDlg(leadDlg); };
document.querySelectorAll("[data-open-lead]").forEach((b) => b.addEventListener("click", openLead));

async function sendLead(f, m, hp, fields) {
  if (hp.value) return; // bot
  if (fields.name.length < 2) return say(m, "נא לכתוב שם.", false);
  if (!phoneOk(fields.phone)) return say(m, "נא לכתוב מספר טלפון תקין.", false);
  if (!sb) return say(m, OFFLINE, false);
  busy(f, true);
  const { error } = await sb.from("messages").insert(fields);
  busy(f, false);
  if (error) return say(m, "השליחה נכשלה. נסה שוב בעוד רגע.", false);
  f.reset(); store.set("leadSent", "1"); say(m, "תודה! קיבלתי את הפרטים ואחזור אליך בהקדם.", true);
}
$("leadForm").addEventListener("submit", (e) => {
  e.preventDefault();
  sendLead(e.currentTarget, $("leadMsg"), $("ldWeb"), { name: $("ldName").value.trim(), phone: $("ldPhone").value.trim(), business: "", message: "ייעוץ ותכנון בחינם (חלון קופץ)" });
});
$("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  sendLead(e.currentTarget, $("contactMsg"), $("cWeb"), { name: $("cName").value.trim(), phone: $("cPhone").value.trim(), business: $("cBiz").value.trim(), message: $("cMsg").value.trim() });
});
/* show the popup once per visit, a few seconds after arriving */
setTimeout(() => {
  if (store.get("leadSeen") || store.get("leadSent") || currentUser || document.querySelector("dialog[open]")) return;
  openLead();
}, 7000);

/* ---------- auth dialog ---------- */
const dlg = $("authDlg"), aMsg = $("authMsg");
const views = ["guestView", "userView", "resetView"];
const show = (v) => views.forEach((id) => { $(id).hidden = id !== v; });
const setTab = (signup) => {
  $("tabLogin").setAttribute("aria-selected", String(!signup));
  $("tabSignup").setAttribute("aria-selected", String(signup));
  $("loginForm").hidden = signup; $("signupForm").hidden = !signup;
  aMsg.textContent = "";
};
const openAuth = () => { aMsg.textContent = ""; openDlg(dlg); };
document.querySelectorAll("[data-open-auth]").forEach((b) => b.addEventListener("click", openAuth));
$("tabLogin").addEventListener("click", () => setTab(false));
$("tabSignup").addEventListener("click", () => setTab(true));
$("tabLogin").addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") { setTab(true); $("tabSignup").focus(); } });
$("tabSignup").addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { setTab(false); $("tabLogin").focus(); } });

$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const email = $("lEmail").value.trim().toLowerCase(), password = $("lPass").value;
  if (!emailOk(email) || !password) return say(aMsg, "נא למלא אימייל וסיסמה.", false);
  if (braked()) return say(aMsg, "יותר מדי ניסיונות. נסה שוב בעוד דקה.", false);
  if (!sb) return say(aMsg, OFFLINE, false);
  busy(f, true);
  const { error } = await sb.auth.signInWithPassword({ email, password });
  busy(f, false);
  if (error) { failed(); $("lPass").value = ""; return say(aMsg, /confirm/i.test(error.message) ? "צריך קודם לאשר את המייל ששלחנו לך." : "האימייל או הסיסמה לא נכונים.", false); }
  f.reset();
});

$("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  if ($("sWeb").value) return; // bot
  const full_name = $("sName").value.trim(), email = $("sEmail").value.trim().toLowerCase();
  const password = $("sPass").value, p2 = $("sPass2").value;
  if (full_name.length < 2 || full_name.length > 80) return say(aMsg, "נא לכתוב שם מלא.", false);
  if (!emailOk(email)) return say(aMsg, "כתובת האימייל לא תקינה.", false);
  if (!passOk(password)) return say(aMsg, "הסיסמה צריכה לפחות 8 תווים, עם אות ומספר.", false);
  if (password !== p2) return say(aMsg, "הסיסמאות לא זהות.", false);
  if (braked()) return say(aMsg, "יותר מדי ניסיונות. נסה שוב בעוד דקה.", false);
  if (!sb) return say(aMsg, OFFLINE, false);
  busy(f, true);
  const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name }, emailRedirectTo: location.origin + location.pathname } });
  busy(f, false);
  if (error) { failed(); return say(aMsg, /password/i.test(error.message) ? "הסיסמה חלשה מדי, בחר סיסמה אחרת." : "ההרשמה נכשלה. נסה שוב.", false); }
  f.reset();
  // same message whether or not the email already exists, so accounts can't be discovered
  if (!data.session) { setTab(false); say(aMsg, "כמעט סיימנו! שלחנו לך מייל לאישור החשבון.", true); }
});

$("forgot").addEventListener("click", async () => {
  const email = $("lEmail").value.trim().toLowerCase();
  if (!emailOk(email)) return say(aMsg, "כתוב את האימייל שלך בשדה למעלה ואז לחץ שוב.", false), $("lEmail").focus();
  if (braked()) return say(aMsg, "יותר מדי ניסיונות. נסה שוב בעוד דקה.", false);
  if (!sb) return say(aMsg, OFFLINE, false);
  failed();
  await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  say(aMsg, "אם הכתובת רשומה, נשלח אליה קישור לאיפוס סיסמה.", true);
});

$("resetForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget, pw = $("nPass").value;
  if (!passOk(pw)) return say(aMsg, "הסיסמה צריכה לפחות 8 תווים, עם אות ומספר.", false);
  if (!sb) return say(aMsg, OFFLINE, false);
  busy(f, true);
  const { error } = await sb.auth.updateUser({ password: pw });
  busy(f, false);
  if (error) return say(aMsg, "לא הצלחנו לשמור. בקש קישור איפוס חדש.", false);
  f.reset(); say(aMsg, "הסיסמה עודכנה.", true); render(currentUser);
});

/* ---------- logged-in area ---------- */
let currentUser = null;
const fmt = new Intl.DateTimeFormat("he-IL", { day: "numeric", month: "numeric", year: "numeric" });
const li = (text) => { const el = document.createElement("li"); el.textContent = text; return el; };
async function loadRequests() {
  const list = $("reqList"); list.textContent = "";
  if (!sb || !currentUser) return;
  const { data, error } = await sb.from("project_requests").select("business,created_at,status").order("created_at", { ascending: false }).limit(20);
  if (error) return list.append(li("לא הצלחנו לטעון את הבקשות."));
  if (!data.length) return list.append(li("עדיין לא שלחת בקשות."));
  const st = { new: "התקבלה", in_progress: "בטיפול", done: "הושלמה" };
  for (const r of data) {
    const el = li(r.business);
    const s = document.createElement("small"); s.textContent = `${fmt.format(new Date(r.created_at))} · ${st[r.status] || "התקבלה"}`;
    el.append(s); list.append(el);
  }
}
function render(user) {
  currentUser = user || null;
  if (currentUser) {
    const name = (currentUser.user_metadata && currentUser.user_metadata.full_name) || "";
    const first = name.split(" ")[0];
    $("uHello").textContent = first ? `ברוכים הבאים, ${first}` : "ברוכים הבאים";
    $("uEmail").textContent = currentUser.email || "";
    $("sideLabel").textContent = "האזור שלי";
    show("userView"); loadRequests();
  } else {
    $("sideLabel").textContent = "התחברות / הרשמה";
    show("guestView");
  }
}
$("reqForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const business = $("rBiz").value.trim(), details = $("rDetails").value.trim();
  if (business.length < 2 || details.length < 5) return say(aMsg, "נא למלא את שם העסק ופרטים.", false);
  if (!sb || !currentUser) return say(aMsg, OFFLINE, false);
  busy(f, true);
  const { error } = await sb.from("project_requests").insert({ business, details });
  busy(f, false);
  if (error) return say(aMsg, "השליחה נכשלה. נסה שוב.", false);
  f.reset(); say(aMsg, "הבקשה נשלחה! אחזור אליך בהקדם.", true); loadRequests();
});
$("logout").addEventListener("click", async () => {
  if (sb) await sb.auth.signOut();
  render(null); say(aMsg, "התנתקת.", true);
});

if (sb) {
  let recovering = false;
  // defer: Supabase advises against awaiting its own calls inside this callback
  sb.auth.onAuthStateChange((event, session) => setTimeout(() => {
    if (event === "PASSWORD_RECOVERY") { recovering = true; currentUser = session && session.user; show("resetView"); openAuth(); return; }
    if (recovering && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
    recovering = false;
    render(session && session.user);
  }, 0));
}
render(null);
}
