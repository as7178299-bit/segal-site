# סגל אוטומציות · האתר

האתר הראשי של סגל אוטומציות: https://segalautomations.com

- `src/` מקור הדפים (site.html הוא דף הבית). עורכים כאן.
- `site/` מה שמוגש בפועל. נוצר מ-`src` עם `python3 tools/build.py`, שמוציא את הקוד מהדפים לקבצים ב-`js/` (בשביל CSP קשיחה).
- הגשה: Cloudflare Pages (פרויקט segal-site), מתיקיית `site/`. כל שמירה ב-main עולה לאתר תוך כדקה. כותרות האבטחה ב-`site/_headers`.
- `src/bot/` הבוט באתר (קוד מקורי, בלי ספריות): תשובות קבועות, ופניות דרך `/api/lead` עם המקור "בוט באתר". האפיון במסמך "אפיון בוט האתר" בפרויקט.
- `functions/api/lead.js` טופס הפניות: בודק את הפרטים ומעביר לאוטומציה ב-Airtable, שיוצרת ליד בלוח הלידים ושולחת מייל לאריה. כתובת האוטומציה שמורה כסוד `AIRTABLE_HOOK` בהגדרות הפרויקט ב-Cloudflare.

אין במאגר סודות. הטופס מוגן בבדיקת מקור, מלכודת לבוטים ובדיקת שדות.

## קרדיט לתמונות
התמונות ב-`site/img/hx/` מ-Unsplash (רישיון Unsplash: שימוש חופשי, גם מסחרי, בלי חובת קרדיט). צלמים: Ryan Stone, Polina Kuzovkova, The Anam, Clay Banks, Iglucraft, Ella Olsson, Orkun Orcan, Tim Toomey, iman zaker, ABHISHEK HAJARE, Laura Peruchi, Reshma Mallecha, Antonio Groß, Alex Marc Wagner, Nina Mercado, Cecep Rahmat, Rohit Choudhari, Sander Yigin, Artem Balashevsky, Kasem Sleem (הכנרת).

תמונות רכבים מ-Wikimedia Commons, ברישיון CC BY-SA 4.0 (מותר שימוש מסחרי עם קרדיט):
- `car-i30.webp`: "2017 hyundai i30 front-side", צלם: Ki hoon, נחתך והוקטן.
- `car-corolla.webp`: "Lateral Toyota Corolla Hybrid CRI 10 2021 1613", צלם: Mariordo (Mario Roberto Durán Ortiz), נחתך והוקטן.

המפה (`map-rehovot.webp`): © OpenStreetMap contributors, רישיון ODbL. הקרדיט מוצג על המפה עצמה.
הדמיות הדלתות (`door-*.svg`) וצללית הרכב (`car-sil.svg`): ציור מקורי.
