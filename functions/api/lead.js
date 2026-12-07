// פניות מטופס האתר. רץ ב-Cloudflare Pages Functions בכתובת /api/lead.
// בודק את הפרטים ומעביר לאוטומציה ב-Airtable (לוח הלידים של סגל אוטומציות),
// שיוצרת ליד חדש ושולחת מייל לאריה. כתובת האוטומציה שמורה כסוד AIRTABLE_HOOK ב-Cloudflare, לא בקוד.

const ORIGINS = ['https://segalautomations.com', 'https://www.segalautomations.com'];
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const clean = (v, n) => String(v ?? '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);

function check(b) {
  const name = clean(b.name, 60);
  const digits = String(b.phone ?? '').replace(/\D/g, '');
  const message = clean(b.message, 1000);
  const source = clean(b.source || 'אתר', 80);
  if (name.length < 2) return { error: 'נא למלא שם.' };
  if (!/^0\d{8,9}$/.test(digits)) return { error: 'נא לבדוק את מספר הטלפון.' };
  const phone = digits.length === 10 ? `${digits.slice(0, 3)}-${digits.slice(3)}` : `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return { lead: { name, phone, message, source, kind: source.includes('הדגמה') ? 'הדגמה' : 'אתר', whatsapp: `https://wa.me/972${digits.slice(1)}` } };
}

async function forward(env, lead) {
  const received = new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem', dateStyle: 'short', timeStyle: 'short' });
  const r = await fetch(env.AIRTABLE_HOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...lead, received }) });
  return r.ok;
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && !ORIGINS.includes(origin)) return json({ ok: false }, 403);
  let b;
  try { b = await request.json(); } catch { return json({ ok: false, message: 'הבקשה לא תקינה.' }, 400); }
  if (b && b.website) return json({ ok: true }); // מלכודת לבוטים: שדה נסתר שאדם לא ממלא
  const { error, lead } = check(b || {});
  if (error) return json({ ok: false, message: error }, 400);
  if (!env.AIRTABLE_HOOK) return json({ ok: false }, 500);
  return (await forward(env, lead)) ? json({ ok: true }) : json({ ok: false }, 502);
}

// בדיקה חד-פעמית בהתקנה: GET /api/lead?selftest=<SELFTEST_KEY> שולח פנייה לדוגמה.
// פעיל רק כל עוד הסוד SELFTEST_KEY מוגדר ב-Cloudflare; אחרי ההתקנה מוחקים אותו.
export async function onRequestGet({ request, env }) {
  const key = new URL(request.url).searchParams.get('selftest');
  if (!env.SELFTEST_KEY || !env.AIRTABLE_HOOK || key !== env.SELFTEST_KEY) return json({ ok: false }, 404);
  const ok = await forward(env, { name: 'בדיקת התקנה', phone: '052-7178299', message: 'פנייה לדוגמה מהתקנת הטופס. אפשר למחוק.', source: 'בדיקה', kind: 'הדגמה', whatsapp: 'https://wa.me/972527178299' });
  return json({ ok });
}
