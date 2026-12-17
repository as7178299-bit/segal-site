/* סגל אוטומציות · הבוט באתר
   קוד מקורי, בלי ספריות חיצוניות. כל התשובות כתובות מראש ומבוססות על האתר:
   הבוט לא ממציא מחירים, זמנים או הבטחות.
   פניות נשלחות ל-/api/lead (functions/api/lead.js), כמו הטופס: משם ללוח הלידים ב-Airtable ומייל לאריה. */
(() => {
'use strict';
if (window.__sgb) return; window.__sgb = 1;

const TEL = n => `<span dir="ltr" style="unicode-bidi:isolate;white-space:nowrap">${n}</span>`;
const CFG = {
  lead: '/api/lead',
  wa: 'https://wa.me/972527178299',
  tel: '052-7178299',
  privacy: 'privacy.html',
  demos: [
    { name: 'אור הספר', what: 'מערכת הזמנות למוסד חינוך', url: 'https://orhasefer.segalautomations.com' },
    { name: 'עלווה', what: 'אתר לכפר נופש', url: 'https://alva.segalautomations.com' }
  ]
};
const KEY = 'sgb-v1';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => matchMedia('(max-width: 700px)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- סמלים (קו דק, משפחה אחת) ---------- */
const S_PATH = 'M324 581Q187 581 121 514Q55 447 55 330V169.7C76.1 185 102 194 130 194C157.6 194 183.1 185.3 204 170.5V328Q204 387 235.5 415.5Q267 444 324 444Q395 444 422 417.5Q449 391 451 331Q452 321 452 304V272Q452 256 451 246Q449 188 420.5 159.5Q392 131 329 131H240.3C251.5 111.9 258 89.7 258 66C258 41.9 251.3 19.3 239.7 -0L334 0Q434 0 492 29Q550 58 576.5 112Q603 166 606 241Q607 251 607 269V307Q607 326 606 336Q603 412 575.5 467Q548 522 487 551.5Q426 581 324 581Z';
const mark = (ink, dot, run) => `<svg viewBox="-4.5 -49.5 660 660" aria-hidden="true"><path fill="${ink}" d="${S_PATH}"/><circle cx="130" cy="66" r="86" fill="${dot}"/>${run ? `<circle class="sgb-run" cx="0" cy="0" r="34" fill="${run}"/>` : ''}</svg>`;
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  close: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
  restart: ic('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>'),
  wa: ic('<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/>'),
  send: ic('<path d="M20 12H5M11 6l-6 6 6 6"/>'),
  ext: ic('<path d="M9 5h10v10M19 5L6 18"/>'),
  play: ic('<path d="M8 5.5l10 6.5-10 6.5z"/>')
};

/* ---------- ידע: תשובות קבועות מתוך האתר ---------- */
const MENU = [
  { id: 'fit', l: 'מה מתאים לעסק שלי' },
  { id: 'price', l: 'כמה זה עולה' },
  { id: 'process', l: 'איך עובדים' },
  { id: 'demo', l: 'לראות מערכת בפעולה' },
  { id: 'talk', l: 'לתיאום שיחת היכרות' }
];
const TYPES = [
  { id: 'vac', l: 'נופש וצימרים', to: 'לנופש וצימרים', hero: 0, ex: 'אחרי התשלום באתר האורח מקבל אישור, הוראות הגעה וקוד כניסה.', k: ['צימר', 'נופש', 'וילה', 'אירוח', 'בית הארחה', 'מלון'] },
  { id: 'cat', l: 'קייטרינג ואירועים', to: 'לקייטרינג ואירועים', hero: 1, ex: 'המשפחה בוחרת מנות מהטלפון, והכמויות למטבח מחושבות במערכת.', k: ['קייטרינג', 'אולם', 'אירוע', 'שמחות', 'מסעד'] },
  { id: 'gar', l: 'מוסך', to: 'למוסך', hero: 2, ex: 'בסיום הטיפול נשלחת ללקוח הודעה עם קישור לתשלום.', k: ['מוסך', 'רכב', 'מכונאי', 'פחח'] },
  { id: 'door', l: 'דלתות ונגרות', to: 'לנגרייה', hero: 3, ex: 'כל שלב בייצור מתעדכן, ומועד ההתקנה נשלח ללקוח.', k: ['דלת', 'נגר', 'מטבח', 'רהיט', 'ייצור'] },
  { id: 'mov', l: 'הובלות ושליחויות', to: 'להובלות ושליחויות', hero: 4, ex: 'הלקוח מקבל זמן הגעה משוער, והמסירה נשמרת עם צילום וחתימה.', k: ['הובל', 'שליח', 'משלוח', 'הפצה', 'משאית'] },
  { id: 'other', l: 'תחום אחר', to: 'לעסק שלך' }
];
const PAINS = [
  { id: 'leads', l: 'פניות שנופלות בין הכיסאות', b: 'לקוחות ופניות', d: 'כל פנייה מהאתר, מהטלפון ומהוואטסאפ במקום אחד, עם תזכורת לחזור ומעקב עד הסגירה.' },
  { id: 'pay', l: 'הצעות מחיר ותשלומים', b: 'הזמנות ותשלומים', d: 'הצעת מחיר, הזמנה, תשלום וקבלה מחוברים זה לזה, עם מעקב יתרות.' },
  { id: 'remind', l: 'תזכורות ותיאומים', b: 'תזכורות והודעות', d: 'מיילים והודעות שיוצאים בזמן הנכון, ללקוחות, לצוות ולספקים.' },
  { id: 'team', l: 'ניהול העבודה והצוות', b: 'ניהול העבודה', d: 'לוח עבודה לפי שלבים, וכל אחד בצוות רואה מה מחכה לו היום.' },
  { id: 'view', l: 'אין תמונת מצב', b: 'תמונת מצב', d: 'מסך בית שמראה מה מחכה לטיפול, ודוח שמגיע לבד במייל.' }
];
const TODAY = [
  { id: 'wa', l: 'וואטסאפ ונייר', b: 'נקודת הפתיחה', d: 'מה שהיום מפוזר בהודעות ובפתקים, מרוכז במקום אחד.' },
  { id: 'xl', l: 'אקסל וטבלאות', b: 'נקודת הפתיחה', d: 'הטבלאות הופכות למסכים עם הרשאות לפי תפקיד, ותזכורות שיוצאות לבד.' },
  { id: 'sys', l: 'מערכת שלא מתאימה', b: 'נקודת הפתיחה', d: 'המערכת נבנית לפי הדרך שבה העסק שלך עובד, ולא להפך.' },
  { id: 'mix', l: 'שילוב של כמה דרכים', b: 'נקודת הפתיחה', d: 'מה שהיום מפוזר בין כמה מקומות, מרוכז במערכת אחת.' }
];

/* סדר הרשימה הוא גם סדר העדיפות כשיש תיקו */
const KB = [
  { id: 'hello', short: true, k: ['שלום', 'היי', 'הי', 'בוקר טוב', 'ערב טוב', 'צהריים טובים', 'אהלן', 'הלו'],
    a: ['שלום! ניתן לשאול כאן כל שאלה, או לבדוק בשלוש שאלות קצרות מה ניתן לבנות לעסק שלך.'], next: 'menu' },
  { id: 'thanks', short: true, k: ['תודה', 'מעולה', 'סבבה', 'אחלה', 'מצוין', 'יופי'],
    a: ['בשמחה. משהו נוסף?'], next: 'menu' },
  { id: 'talk', k: ['לדבר', 'להתקשר', 'מספר', 'וואטסאפ', 'ווטסאפ', 'ווצאפ', 'צור קשר', 'ליצור קשר', 'נציג', 'בן אדם', 'אריה', 'שיחה', 'פגישה', 'לפגוש', 'מייל', 'טלפון שלכם', 'טלפון שלך', 'יחזרו', 'תחזרו'],
    a: [`ניתן לכתוב בוואטסאפ, להתקשר למספר ${TEL(CFG.tel)}, או להשאיר כאן שם וטלפון ונחזור אליך.`], next: ['talk', 'wa', 'fit'] },
  { id: 'ai', k: ['בוט', 'צאט', 'צ\'אט', 'בינה', 'gpt', 'ai', 'רובוט', 'עוזר דיגיטלי'],
    a: ['גם עוזר כזה ניתן לבנות לעסק שלך: עונה ללקוחות על השאלות שחוזרות, ומעביר אליך פנייה מסודרת עם כל הפרטים.', 'הוא מתחבר למערכת של העסק, כך שכל פנייה נשמרת במקום אחד.'], next: ['fit', 'talk'] },
  { id: 'monthly', k: ['חודשי', 'בחודש', 'לחודש', 'מנוי', 'עלויות קבועות', 'תחזוקה', 'אחסון', 'עלויות שוטפות', 'תשלום קבוע'],
    a: ['המערכת רצה על שירותים חיצוניים כמו אחסון ושליחת מיילים.', 'העלויות שלהם מפורטות בהצעת המחיר מראש, והחשבונות רשומים על שמך.'], next: ['price', 'own', 'talk'] },
  { id: 'price', k: ['מחיר', 'עולה', 'עלות', 'עלויות', 'תקציב', 'יקר', 'זול', 'הצעת מחיר', 'שקל', '₪', 'כסף', 'תמחור', 'משלמים'],
    a: ['המחיר נקבע אחרי האפיון, לפי מספר המסכים, האוטומציות והחיבורים למערכות אחרות.', 'ההצעה גלובלית, עם אבני דרך ברורות, כך שהמחיר ידוע מראש.'], next: ['fit', 'monthly', 'talk'] },
  { id: 'time', k: ['זמן', 'מתי', 'מהר', 'שבועות', 'חודשים', 'להקים', 'הקמה', 'לוקח', 'דחוף', 'לוח זמנים'],
    a: ['לוח הזמנים נקבע במסמך האפיון ותלוי בהיקף.', 'לאורך הדרך רואים מסכים אמיתיים ומאשרים כל שלב לפני שממשיכים.'], next: ['process', 'talk'] },
  { id: 'data', k: ['מידע', 'נתונים', 'אבטח', 'פרטיות', 'דליפ', 'גיבוי', 'הרשא', 'בטוח', 'סיסמ', 'האקר'],
    a: ['המידע נשמר במסד נתונים מאובטח, עם הרשאות לפי תפקיד: כל משתמש רואה רק את מה שהוא צריך.', 'לפני המסירה המערכת עוברת בדיקת אבטחה.'], next: ['own', 'talk'] },
  { id: 'own', k: ['בעלות', 'שייך', 'מסירה', 'למסור', 'תלות', 'תלוי', 'להעביר', 'אחרי שמסיימים', 'אחרי הפרויקט', 'הקוד', 'של מי', 'בסוף'],
    a: ['בסוף הפרויקט המערכת, החשבונות והנתונים עוברים לבעלותך, על שמך.', 'המסירה כוללת הדרכה ומסמך מסירה בעברית פשוטה, כך שהמערכת עובדת בלי תלות בנו.'], next: ['change', 'process', 'talk'] },
  { id: 'change', k: ['לשנות', 'שינוי', 'שינויים', 'להוסיף', 'תוספת', 'הרחב', 'לעדכן', 'בהמשך', 'לגדול', 'צמיחה'],
    a: ['המערכת מתועדת ובנויה בכלים מוכרים, כך שניתן להרחיב אותה בכל שלב.', 'שינויים ותוספות מתומחרים בהצעה נפרדת.'], next: ['own', 'talk'] },
  { id: 'easy', k: ['לא טכני', 'טכני', 'מסובך', 'מורכב', 'קשה לי', 'להסתדר', 'אסתדר', 'ללמוד', 'לתפעל', 'הדרכה'],
    a: ['המערכת נבנית לפי הדרך שבה העסק עובד היום.', 'בשלב העיצוב רואים כל מסך ומאשרים אותו לפני שהוא נבנה, כך שמה שלא ברור מתוקן מראש. במסירה יש הדרכה ומסמך בעברית פשוטה.'], next: ['process', 'demo', 'talk'] },
  { id: 'process', k: ['תהליך', 'שלבים', 'איך עובד', 'איך זה עובד', 'איך עובדים', 'אפיון', 'מתחילים', 'שלב', 'עיצוב', 'פיתוח'],
    a: ['ארבעה שלבים, ובכל אחד יודעים מה הלאה:', 'PROCESS'], next: ['fit', 'time', 'talk'] },
  { id: 'demo', k: ['דוגמ', 'הדגמ', 'לנסות', 'לראות', 'פרויקט', 'תיק עבודות', 'עבודות', 'לקוחות שלכם', 'המלצ'],
    a: ['DEMOS'], next: ['fit', 'talk'] },
  { id: 'devices', k: ['טלפון', 'נייד', 'סלולר', 'מחשב', 'אפליקצי', 'אייפון', 'אנדרואיד', 'להתקין', 'התקנה', 'טאבלט'],
    a: ['המערכת עובדת בדפדפן, בטלפון ובמחשב, ונבנית כך שתהיה נוחה בשניהם.'], next: ['demo', 'fit'] },
  { id: 'tech', k: ['טכנולוג', 'כלים', 'פלטפורמ', 'בנוי', 'בנויה', 'supabase', 'n8n', 'airtable', 'וורדפרס', 'wordpress', 'קוד פתוח', 'שרת'],
    a: ['המערכות נבנות בכלים מוכרים ומתועדים: מסד נתונים מנוהל בענן, מסכים שעובדים בכל דפדפן, ותהליכים אוטומטיים לשליחת הודעות ומיילים.', 'הכלי נבחר לפי מה שהעסק צריך, ונרשם על שמך במסירה.'], next: ['own', 'fit'] },
  { id: 'about', k: ['מי אתם', 'מי אתה', 'מי עומד', 'על העסק שלכם', 'ניסיון', 'מי זה', 'סגל אוטומציות', 'החברה'],
    a: ['סגל אוטומציות בונה מערכות ניהול ואוטומציה בהתאמה אישית: אפיון, עיצוב, פיתוח ומסירה.', 'העבודה בתהליך קבוע, מהשיחה הראשונה ועד שהמערכת עובדת אצלך.'], next: ['demo', 'process', 'talk'] },
  { id: 'what', k: ['מה אתם', 'מה ניתן', 'מה אפשר', 'לבנות', 'מערכת', 'crm', 'אוטומצי', 'ניהול', 'מה עושים', 'שירות', 'תזכורות', 'קבלות', 'לקוחות'],
    a: ['כל מה שהעסק מנהל היום בטבלאות, בהודעות ובזיכרון. התחומים שחוזרים כמעט בכל פרויקט:', 'WHAT'], next: ['fit', 'demo'] }
];
const CHIP = {
  fit: 'מה מתאים לעסק שלי', price: 'כמה זה עולה', monthly: 'עלויות חודשיות', time: 'כמה זמן זה לוקח',
  process: 'איך עובדים', demo: 'לראות מערכת בפעולה', talk: 'לתיאום שיחת היכרות', own: 'של מי המערכת בסוף',
  change: 'ואם ארצה לשנות בהמשך', easy: 'אני לא טכני, אסתדר?', wa: 'כתיבה בוואטסאפ', ask: 'יש לי שאלה'
};

/* ---------- זיהוי שאלה חופשית ---------- */
const norm = t => (' ' + String(t).toLowerCase().replace(/[״"׳]/g, m => m === '׳' ? "'" : '"').replace(/[.,!?;:()\[\]{}\-–—]/g, ' ').replace(/\s+/g, ' ') + ' ');
const strip = t => t.split(' ').map(w => w.length > 3 ? w.replace(/^(וה|שה|וב|ול|ומ|כש|מה|לה|בה|ו|ה|ב|ל|מ|ש|כ)(?=..)/, '') : w).join(' ');
function detect(text) {
  const a = norm(text), b = strip(a), words = a.trim().split(' ').length;
  let best = null, score = 0;
  KB.forEach((it, i) => {
    if (it.short && words > 4) return;
    let s = 0;
    it.k.forEach(k => { const kk = k.toLowerCase(); if (a.includes(kk) || b.includes(kk)) s += kk.length > 4 ? 2 : 1; });
    if (s > score) { score = s; best = it; }
  });
  const type = TYPES.find(t => t.k && t.k.some(k => a.includes(k) || b.includes(k)));
  const fitWords = ['מתאים', 'מתאימה', 'לעסק שלי', 'העסק שלי', 'יש לי עסק', 'אני בעל', 'בעל עסק'];
  const wantsFit = fitWords.some(k => a.includes(k)) || (type && (!best || score < 2 || ['what', 'hello', 'thanks', 'ai'].includes(best.id)));
  return { item: best, score, type, wantsFit };
}

/* ---------- מצב, נשמר רק בלשונית הנוכחית ---------- */
let st = { log: [], fit: null, lead: false, last: '' };
try { const s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && Array.isArray(s.log)) st = Object.assign(st, s); } catch (e) {}
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

/* ---------- בניית הממשק ---------- */
const root = document.createElement('div');
root.className = 'sgb';
root.innerHTML = `
<div class="sgb-tease" id="sgbTease" role="status">
  <p><b>שלום, נעים להכיר.</b><span>יש שאלה על מערכת לעסק? כאן נשמח לעזור לכם עם יותר מידע.</span></p>
  <button class="sgb-tx" type="button" aria-label="סגירת ההודעה">${I.close}</button>
</div>
<div class="sgb-panel" id="sgbPanel" role="dialog" aria-labelledby="sgbTitle" aria-hidden="true">
  <header class="sgb-head">
    <span class="sgb-av">${mark('#fff', '#3FD9C6')}</span>
    <div class="sgb-ht" tabindex="-1" id="sgbHt"><b id="sgbTitle">סגל אוטומציות</b><span><i></i>הבוט שלנו, זמין לשירותך</span></div>
    <button class="sgb-hb" type="button" id="sgbRestart" aria-label="התחלה מחדש" title="התחלה מחדש">${I.restart}</button>
    <a class="sgb-hb" href="${CFG.wa}" target="_blank" rel="noopener" aria-label="כתיבה בוואטסאפ (נפתח בלשונית חדשה)" title="וואטסאפ">${I.wa}</a>
    <button class="sgb-hb" type="button" id="sgbClose" aria-label="סגירת החלון" title="סגירה">${I.close}</button>
  </header>
  <div class="sgb-log" id="sgbLog" role="log" aria-live="polite" aria-relevant="additions"></div>
  <form class="sgb-foot" id="sgbForm">
    <div class="sgb-row">
      <label class="sgb-sr" for="sgbText">שאלה</label>
      <textarea id="sgbText" rows="1" maxlength="400" placeholder="ניתן לשאול כל שאלה…" enterkeyhint="send"></textarea>
      <button class="sgb-sb" type="submit" id="sgbSend" aria-label="שליחה" disabled>${I.send}</button>
    </div>
    <p class="sgb-note">בוט עם תשובות קבועות. למענה אנושי אנחנו זמינים בוואטסאפ.</p>
  </form>
</div>
<button class="sgb-launch" type="button" id="sgbLaunch" aria-expanded="false" aria-controls="sgbPanel" aria-label="פתיחת הבוט של סגל אוטומציות">
  <svg class="sgb-bub" viewBox="0 0 64 64" aria-hidden="true"><path d="M33 3a28 28 0 1 1-14.2 52.1L5.5 60l4.3-12.9A28 28 0 0 1 33 3z"/></svg>
  <span class="sgb-mark">${mark('#fff', '#3FD9C6', '#16A394')}</span>
  <span class="sgb-lbl" aria-hidden="true">שאלה? בואו לבדוק עם הבוט שלנו</span>
  <span class="sgb-tag" aria-hidden="true">בוט</span>
  <span class="sgb-x">${I.close}</span>
  <span class="sgb-badge"></span>
</button>`;
document.body.appendChild(root);

const $ = id => document.getElementById(id);
const log = $('sgbLog'), panel = $('sgbPanel'), launch = $('sgbLaunch'), text = $('sgbText'), sendB = $('sgbSend'), tease = $('sgbTease');
let busy = false, open = false;

/* ---------- הודעות ---------- */
const toEnd = () => { log.scrollTop = log.scrollHeight; };
function add(cls, html, keep = true) {
  const el = document.createElement('div');
  el.className = cls;
  el.innerHTML = html;
  log.appendChild(el);
  toEnd();
  if (keep) { st.log.push({ c: cls, h: html }); if (st.log.length > 80) st.log = st.log.slice(-80); save(); }
  return el;
}
function typing() {
  const el = document.createElement('div');
  el.className = 'sgb-typing';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<svg viewBox="-4.5 -49.5 660 660"><path class="sgb-s" d="${S_PATH}"/><circle class="sgb-k" cx="0" cy="0" r="86"/></svg><span>מקליד…</span>`;
  log.appendChild(el); toEnd();
  return el;
}
async function say(html) {
  const plain = html.replace(/<[^>]+>/g, '');
  const t = typing();
  await wait(reduce ? 120 : Math.min(1300, 420 + plain.length * 9));
  t.remove();
  const body = html.startsWith('<') ? html : `<p>${html}</p>`;
  return add('sgb-m sgb-bot', body);
}
const me = t => add('sgb-m sgb-me', `<p>${esc(t)}</p>`);
function clearChips() { log.querySelectorAll('.sgb-qr:not(.sgb-used)').forEach(q => q.classList.add('sgb-used')); }

/* כפתורי תשובה. multi: בחירה מרובה עם כפתור המשך */
function chips(list, onPick, opt = {}) {
  clearChips();
  const box = document.createElement('div');
  box.className = 'sgb-qr';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', opt.label || 'אפשרויות');
  const picked = new Set();
  let go;
  list.forEach(o => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sgb-q'; b.textContent = o.l;
    if (opt.multi) b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      if (busy) return;
      if (opt.multi) {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on); on ? picked.add(o) : picked.delete(o);
        go.disabled = !picked.size;
        go.textContent = picked.size ? `המשך (${picked.size === 1 ? 'נבחר אחד' : 'נבחרו ' + picked.size})` : 'המשך';
        return;
      }
      box.classList.add('sgb-used');
      if (!opt.silent) me(o.l);
      onPick(o);
    });
    box.appendChild(b);
  });
  if (opt.multi) {
    go = document.createElement('button');
    go.type = 'button'; go.className = 'sgb-q sgb-go'; go.textContent = 'המשך'; go.disabled = true;
    go.addEventListener('click', () => {
      if (busy || !picked.size) return;
      const arr = list.filter(o => picked.has(o));
      box.classList.add('sgb-used');
      me(arr.map(o => o.l).join(', '));
      onPick(arr);
    });
    box.appendChild(go);
  }
  log.appendChild(box); toEnd();
  return box;
}
const menu = (ids) => {
  const list = (ids === 'menu' || !ids ? MENU.map(m => m.id) : ids).map(id => ({ id, l: CHIP[id] || id }));
  chips(list, o => route(o.id), { label: 'שאלות נפוצות' });
};

/* ---------- תוכן עשיר ---------- */
function processHtml() {
  const steps = [['אפיון', 'לומדים איך העסק עובד היום, ומסכמים במסמך מה נבנה, כמה זה עולה ומתי.'], ['עיצוב', 'רואים את המסכים לפני שהם נבנים, בטלפון ובמחשב, ומאשרים כל אחד.'], ['פיתוח', 'בונים את המערכת והאוטומציות, ובודקים כל תהליך מקצה לקצה.'], ['מסירה', 'הדרכה ומסמך מסירה בעברית פשוטה. המערכת, החשבונות והנתונים עוברים לבעלותך.']];
  return `<div class="sgb-card"><ul class="sgb-cl">${steps.map((s, i) => `<li class="sgb-in"><span class="sgb-n">${i + 1}</span><span><b>${s[0]}</b><span>${s[1]}</span></span></li>`).join('')}</ul></div>`;
}
function whatHtml() {
  const it = [['לקוחות ופניות', 'כל פנייה נכנסת למקום אחד, עם היסטוריה מלאה ומעקב עד הסגירה.'], ['הזמנות ותשלומים', 'הצעות מחיר, הזמנות, תשלומים וקבלות, מחוברים זה לזה.'], ['תזכורות והודעות', 'מיילים והודעות שיוצאים בזמן הנכון, ללקוחות, לצוות ולספקים.'], ['דוחות ותמונת מצב', 'מסך בית שמראה מה מחכה לטיפול היום, ודוח שמגיע לבד.']];
  return `<div class="sgb-card"><ul class="sgb-cl">${it.map(s => `<li class="sgb-in"><span class="sgb-tk"></span><span><b>${s[0]}</b><span>${s[1]}</span></span></li>`).join('')}</ul></div>`;
}
function demosHtml() {
  return `<div class="sgb-card"><div class="sgb-ch"><small>פרויקטי קונספט</small><b>מערכות מלאות שניתן לנסות</b></div>
  <ul class="sgb-cl">${CFG.demos.map(d => `<li class="sgb-in"><span class="sgb-tk"></span><span><b>${d.name}</b><span>${d.what}</span><br><a class="sgb-lk" href="${d.url}" target="_blank" rel="noopener">לפתיחה${I.ext}<span class="sgb-sr">(נפתח בלשונית חדשה)</span></a></span></li>`).join('')}</ul>
  <div class="sgb-ex">השמות, התמונות והנתונים בפרויקטי הקונספט בדויים.</div></div>`;
}
const WA_NUDGE = () => `<p>יש עדיין שאלות? בואו לדבר איתנו ישירות בוואטסאפ.</p><p><a class="sgb-wa" href="${CFG.wa}" target="_blank" rel="noopener">${I.wa}לשיחה בוואטסאפ<span class="sgb-sr">(נפתח בלשונית חדשה)</span></a></p>`;
async function answer(it) {
  st.answered = (st.answered || 0) + 1; save();
  for (const p of it.a) {
    if (p === 'PROCESS') await sayRich(processHtml());
    else if (p === 'WHAT') await sayRich(whatHtml());
    else if (p === 'DEMOS') { await say('מערכות מלאות שנבנו לעסקים לדוגמה, וניתן לנסות בעצמך:'); await sayRich(demosHtml()); }
    else await say(p);
  }
  /* אחרי שלוש תשובות בלי פנייה, הצעה אחת לשיחה ישירה */
  if (st.answered >= 3 && !st.nudged && !st.lead) { st.nudged = true; save(); await say(WA_NUDGE()); }
  menu(it.next);
}
async function sayRich(html) {
  const t = typing(); await wait(reduce ? 120 : 700); t.remove();
  return add('sgb-rich', html);
}

/* ---------- הזרימה המרכזית: מה מתאים לעסק שלי ---------- */
async function flowFit(pre, fresh) {
  /* בדיקה שכבר הושלמה לא מתחילה מחדש בלי לשאול */
  const f0 = st.fit;
  if (!fresh && !pre && f0 && f0.today) {
    const t = TYPES.find(x => x.id === f0.type);
    await say(`כבר בדקנו יחד מה מתאים ${f0.typeText ? 'לעסק שלך' : (t ? t.to : 'לעסק שלך')}. להציג שוב את ההמלצה, או לבדוק מחדש?`);
    return chips([{ id: 'again', l: 'להציג שוב את ההמלצה' }, { id: 'new', l: 'בדיקה חדשה' }], o => run(() => o.id === 'again' ? showFit() : flowFit(null, true)), { label: 'בדיקה קודמת' });
  }
  st.fit = { type: null, typeText: '', pains: [], today: null }; save();
  if (pre) { st.fit.type = pre.id; await say(`${pre.l}, מצוין.`); return askPains(); }
  await say('שלוש שאלות קצרות, ובסוף תראה מה ניתן לבנות לעסק שלך.');
  await say('נתחיל: במה העסק עוסק?');
  chips(TYPES, async t => {
    st.fit.type = t.id; save();
    if (t.id === 'other') { await say('במשפט אחד: במה העסק עוסק?'); st.await = 'type'; save(); text.focus(); return; }
    askPains();
  }, { label: 'סוג העסק' });
}
async function askPains() {
  await say('<p>מה גוזל היום הכי הרבה זמן?</p><p class="sgb-hint">ניתן לבחור יותר מתשובה אחת</p>');
  chips(PAINS, arr => { st.fit.pains = arr.map(p => p.id); save(); askToday(); }, { multi: true, label: 'מה גוזל זמן' });
}
async function askToday() {
  await say('ואיך זה מנוהל היום?');
  chips(TODAY, t => { st.fit.today = t.id; save(); showFit(); }, { label: 'איך זה מנוהל היום' });
}
async function showFit() {
  const f = st.fit, type = TYPES.find(t => t.id === f.type) || TYPES[5];
  const today = TODAY.find(t => t.id === f.today);
  const items = [];
  if (today && today.d) items.push(today);
  PAINS.filter(p => f.pains.includes(p.id)).forEach(p => items.push(p));
  const title = f.typeText ? 'מערכת אחת לעסק שלך' : `מערכת אחת ${type.to}`;
  await say('הנה מה שניתן לבנות, לפי מה שסיפרת:');
  const t = typing(); await wait(reduce ? 120 : 900); t.remove();
  const html = `<div class="sgb-card"><div class="sgb-ch"><small>מה ניתן לבנות לעסק שלך</small><b>${esc(title)}</b>${f.typeText ? `<small style="color:#C7D2DF;font-weight:400">${esc(f.typeText)}</small>` : ''}</div>
    <ul class="sgb-cl">${items.map(p => `<li><span class="sgb-tk"></span><span><b>${p.b}</b><span>${p.d}</span></span></li>`).join('')}</ul>
    ${type.ex ? `<div class="sgb-ex"><b>דוגמה מעסק דומה</b>${type.ex}${document.getElementById('hxchips') ? `<br><button type="button" data-hero="${type.hero}">${I.play}להצגת הדוגמה באתר</button>` : ''}</div>` : ''}</div>`;
  const el = add('sgb-rich', html.replace(/<li>/g, '<li class="sgb-in">'), true);
  el.innerHTML = html;  // בתצוגה הראשונה השורות נבנות אחת אחרי השנייה
  const lis = [...el.querySelectorAll('.sgb-cl li')];
  for (const li of lis) { await wait(reduce ? 0 : 380); li.classList.add('sgb-in'); }
  toEnd();
  await say('הצעד הבא הוא שיחת היכרות קצרה, בלי התחייבות. בסופה תדע אם מערכת כזו מתאימה לעסק שלך, ומאיפה נכון להתחיל.');
  menu(['talk', 'ask', 'demo']);
}
log.addEventListener('click', e => {
  const b = e.target.closest('[data-hero]'); if (!b) return;
  const i = +b.dataset.hero, c = document.querySelectorAll('#hxchips button')[i];
  if (mobile()) close(false);
  const top = document.getElementById('top');
  if (top) top.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  if (c) setTimeout(() => c.click(), mobile() ? 350 : 0);
});

/* ---------- השארת פרטים ---------- */
const phoneOk = v => /^0\d{8,9}$/.test(v.replace(/[\s-]/g, ''));
function summary() {
  const f = st.fit; const parts = [];
  if (f && f.type) { const t = TYPES.find(x => x.id === f.type); parts.push('תחום: ' + (f.typeText || (t ? t.l : ''))); }
  if (f && f.pains && f.pains.length) parts.push('גוזל זמן: ' + PAINS.filter(p => f.pains.includes(p.id)).map(p => p.l).join(', '));
  if (f && f.today) { const t = TODAY.find(x => x.id === f.today); if (t) parts.push('היום: ' + t.l); }
  if (st.last) parts.push('שאלה אחרונה: ' + st.last);
  return ('פנייה מהבוט. ' + parts.join(' · ')).slice(0, 480);
}
async function leadForm() {
  if (st.lead) { await say('הפרטים כבר אצלנו, ונחזור אליך בהקדם לתיאום שיחה. להמשך מיידי ניתן לכתוב בוואטסאפ.'); return menu(['wa', 'ask']); }
  await say('מצוין. שם וטלפון, ונחזור אליך לתיאום שיחה קצרה בזמן שנוח לך.');
  clearChips();
  const id = 'f' + Date.now();
  const el = document.createElement('form');
  el.className = 'sgb-form'; el.noValidate = true;
  el.innerHTML = `<label><span>שם</span><input name="name" id="${id}n" autocomplete="name" required aria-describedby="${id}e"></label>
    <label><span>טלפון</span><input name="phone" id="${id}p" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:right" placeholder="050-0000000" required aria-describedby="${id}e"></label>
    <div aria-hidden="true" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><input name="website" tabindex="-1" autocomplete="off"></div>
    <p class="sgb-ferr" id="${id}e" role="alert"></p>
    <button class="sgb-send" type="submit"><span class="sgb-spin" aria-hidden="true"></span><span class="sgb-st">שליחת הפרטים</span></button>
    <p class="sgb-priv">הפרטים משמשים רק כדי לחזור אליך, ולא מועברים לאף גורם. <a href="${CFG.privacy}" target="_blank" rel="noopener">מדיניות פרטיות</a></p>`;
  log.appendChild(el); toEnd();
  const nm = el.querySelector('[name=name]'), ph = el.querySelector('[name=phone]'), er = el.querySelector('.sgb-ferr'), bt = el.querySelector('.sgb-send'), bl = el.querySelector('.sgb-st');
  if (!mobile()) setTimeout(() => nm.focus(), 50);
  ph.addEventListener('input', () => { if (ph.getAttribute('aria-invalid') === 'true' && phoneOk(ph.value)) { ph.removeAttribute('aria-invalid'); er.textContent = ''; } });
  nm.addEventListener('input', () => { if (nm.value.trim()) { nm.removeAttribute('aria-invalid'); if (!ph.getAttribute('aria-invalid')) er.textContent = ''; } });
  el.addEventListener('submit', async ev => {
    ev.preventDefault();
    if (!nm.value.trim()) { nm.setAttribute('aria-invalid', 'true'); er.textContent = 'נא למלא שם.'; nm.focus(); return; }
    if (!phoneOk(ph.value)) { ph.setAttribute('aria-invalid', 'true'); er.textContent = 'נא לבדוק את מספר הטלפון: 9 או 10 ספרות, מתחיל ב-0.'; ph.focus(); return; }
    er.textContent = ''; bt.disabled = true; bt.classList.add('sgb-busy'); bl.textContent = 'שולח…';
    const fail = msg => { bt.disabled = false; bt.classList.remove('sgb-busy'); bl.textContent = 'שליחת הפרטים'; er.innerHTML = msg || `השליחה לא הצליחה. ניתן לנסות שוב, או לכתוב <a href="${CFG.wa}" target="_blank" rel="noopener">בוואטסאפ</a>.`; };
    try {
      const r = await fetch(CFG.lead, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nm.value, phone: ph.value, message: summary(), website: el.querySelector('[name=website]').value, source: 'בוט באתר' }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return fail(j.message ? esc(j.message) : '');
    } catch (e) { return fail(); }
    st.lead = true; save();
    el.remove();
    add('sgb-done', `<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="sgb-ring" cx="32" cy="32" r="28" transform="rotate(-90 32 32)"/><path class="sgb-ck" d="M20 33l8 8 16-17"/></svg>
      <b>תודה, הפרטים התקבלו</b><p>נחזור אליך בהקדם לתיאום שיחה קצרה. להמשך מיידי ניתן לכתוב בוואטסאפ.</p>
      <a class="sgb-wa" href="${CFG.wa}" target="_blank" rel="noopener">${I.wa}המשך בוואטסאפ<span class="sgb-sr">(נפתח בלשונית חדשה)</span></a>`);
    menu(['ask']);
  });
}

/* ---------- ניתוב ---------- */
async function run(fn) { if (busy) return; busy = true; try { await fn(); } finally { busy = false; } }
function route(id) {
  run(async () => {
    if (id === 'fit') return flowFit();
    if (id === 'talk') return leadForm();
    if (id === 'wa') { await say(`<p>למענה אנושי אנחנו זמינים בוואטסאפ, במספר ${TEL(CFG.tel)}.</p><p><a class="sgb-wa" href="${CFG.wa}" target="_blank" rel="noopener">${I.wa}פתיחת וואטסאפ<span class="sgb-sr">(נפתח בלשונית חדשה)</span></a></p>`); return menu(['ask']); }
    if (id === 'ask') { await say('בשמחה. ניתן לכתוב את השאלה למטה, או לבחור:'); menu(['price', 'time', 'monthly', 'easy', 'own', 'change']); if (!mobile()) text.focus(); return; }
    const it = KB.find(k => k.id === id); if (it) return answer(it);
  });
}
async function onText(t) {
  me(t);
  st.last = t.slice(0, 160); save();
  if (st.await === 'type') { st.await = null; st.fit.typeText = t.slice(0, 60); save(); return askPains(); }
  const d = detect(t);
  if (d.wantsFit) return flowFit(d.type && d.type.id !== 'other' ? d.type : null);
  if (d.item && d.score) return answer(d.item);
  await say('לא בטוח שהבנתי. ניתן לנסח אחרת, או לבחור אחת מהשאלות.');
  st.nudged = true; save();
  await say(WA_NUDGE());
  menu(['fit', 'price', 'process']);
}

/* ---------- פתיחה וסגירה ---------- */
async function start() {
  await say('שלום, כאן הבוט של סגל אוטומציות. אני דוגמה קטנה למה שניתן לבנות: עונה מיד, מסביב לשעון, ומעביר פנייה מסודרת.');
  await say('ניתן לשאול כל שאלה, או לבדוק בשלוש שאלות קצרות מה מתאים לעסק שלך.');
  menu('menu');
}
let opener = null;
function openP() {
  if (open) return; open = true; opener = document.activeElement;
  hideTease(true); launch.classList.remove('sgb-wide');
  root.classList.add('sgb-open'); panel.setAttribute('aria-hidden', 'false');
  launch.setAttribute('aria-expanded', 'true'); launch.setAttribute('aria-label', 'סגירת הבוט'); launch.classList.remove('sgb-unread');
  if (mobile()) { document.documentElement.style.overflow = 'hidden'; panel.setAttribute('aria-modal', 'true'); }
  if (!log.childElementCount) {
    if (st.log.length) { st.log.forEach(m => add(m.c, m.h, false)); log.querySelectorAll('.sgb-m,.sgb-rich,.sgb-done').forEach(n => n.style.animation = 'none'); menu('menu'); }
    else run(start);
  }
  setTimeout(() => { toEnd(); (mobile() ? $('sgbHt') : text).focus({ preventScroll: true }); }, 60);
}
function close(back = true) {
  if (!open) return; open = false;
  root.classList.remove('sgb-open'); panel.setAttribute('aria-hidden', 'true'); panel.removeAttribute('aria-modal');
  launch.setAttribute('aria-expanded', 'false'); launch.setAttribute('aria-label', 'פתיחת הבוט של סגל אוטומציות');
  document.documentElement.style.overflow = '';
  if (back) (opener && opener.focus ? opener : launch).focus({ preventScroll: true });
}
launch.addEventListener('click', () => open ? close() : openP());
$('sgbClose').addEventListener('click', () => close());
$('sgbRestart').addEventListener('click', () => {
  if (busy) return;
  st = { log: [], fit: null, lead: st.lead, last: '', answered: 0, nudged: false }; save();
  log.innerHTML = ''; run(start);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { e.preventDefault(); close(); } });
/* במסך מלא בטלפון הפוקוס נשאר בתוך החלון */
panel.addEventListener('keydown', e => {
  if (e.key !== 'Tab' || !mobile()) return;
  const f = [...panel.querySelectorAll('button:not([disabled]),a[href],textarea,input:not([tabindex="-1"])')].filter(x => x.offsetParent);
  if (!f.length) return;
  const a = f[0], z = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
  else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
});

/* שורת ההקלדה */
const grow = () => { text.style.height = 'auto'; text.style.height = Math.min(110, text.scrollHeight) + 'px'; sendB.disabled = !text.value.trim(); };
text.addEventListener('input', grow);
text.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('sgbForm').requestSubmit(); } });
$('sgbForm').addEventListener('submit', e => {
  e.preventDefault();
  const t = text.value.trim(); if (!t || busy) return;
  text.value = ''; grow();
  run(() => onText(t));
});

/* ---------- בועת פתיחה: פעם אחת בביקור ---------- */
let teaseT = 0;
function showTease() {
  if (open || sessionStorage.getItem('sgb-tease')) return;
  try { sessionStorage.setItem('sgb-tease', '1'); } catch (e) {}
  tease.classList.add('sgb-on'); launch.classList.add('sgb-unread');
  launch.classList.remove('sgb-hello'); void launch.offsetWidth; launch.classList.add('sgb-hello');
  teaseT = setTimeout(() => hideTease(), 14000);
}
function hideTease(keepBadge) { clearTimeout(teaseT); tease.classList.remove('sgb-on'); if (!keepBadge) launch.classList.remove('sgb-unread'); }
tease.addEventListener('click', e => { if (e.target.closest('.sgb-tx')) { e.stopPropagation(); hideTease(); return; } openP(); });
let seen = false;
try { seen = !!sessionStorage.getItem('sgb-tease'); } catch (e) {}
if (!seen) {
  const t0 = setTimeout(showTease, 20000);
  const work = document.getElementById('work');
  if (work && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); clearTimeout(t0); setTimeout(showTease, 1200); } }, { threshold: .35 });
    io.observe(work);
  }
}

/* הכפתור מופיע עם ריצת הנקודה סביב ה-ס'. בכיוון ג' התווית "הבוט עונה מיד" נפתחת לכמה שניות ובריחוף */
root.dataset.launch = (window.SegalBotLaunch || 'c');
const wide = on => launch.classList.toggle('sgb-wide', on && !open);
if (root.dataset.launch === 'c') {
  setTimeout(() => wide(true), 900); setTimeout(() => { if (!launch.matches(':hover,:focus-visible')) wide(false); }, 7500);
  launch.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') wide(true); });
  launch.addEventListener('pointerleave', () => wide(false));
  launch.addEventListener('focus', () => wide(true)); launch.addEventListener('blur', () => wide(false));
}
launch.classList.add('sgb-pop');
setTimeout(() => launch.classList.add('sgb-hello'), 700);
launch.addEventListener('animationend', e => { if (e.animationName === 'sgbRun') launch.classList.remove('sgb-hello'); });

/* הפס התחתון של האתר בטלפון: הכפתור עולה מעליו */
const dock = document.getElementById('dock');
if (dock) {
  const sync = () => root.classList.toggle('sgb-dock', dock.classList.contains('show'));
  new MutationObserver(sync).observe(dock, { attributes: true, attributeFilter: ['class'] }); sync();
}

/* API קטן לשימוש מהאתר: SegalBot.open() / SegalBot.ask('fit') */
window.SegalBot = { open: openP, close: () => close(), ask: id => { openP(); setTimeout(() => route(id), 400); } };
})();
