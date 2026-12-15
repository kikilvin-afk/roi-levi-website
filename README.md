# האתר של רועי לוי – איך מעלים לאוויר

## מה יש בתיקייה
- `index.html`, `style.css`, `app.js`: האתר עצמו
- `config.js`: **הקובץ היחיד שצריך למלא** (וואטסאפ, מייל, פרטי Supabase)
- `vendor/supabase.js`: ספריית ההתחברות (נשמרת מקומית, לא נטענת מאתר חיצוני)
- `supabase-setup.sql`: הטבלאות וההרשאות של מסד הנתונים
- `_headers` (ל-Netlify) ו-`vercel.json` (ל-Vercel): כותרות אבטחה

## שלב 1: חשבון Supabase (חינם, לאפשר הרשמה והתחברות)
1. נרשמים ב-supabase.com, ואז New project.
2. SQL Editor > New query: מדביקים את כל `supabase-setup.sql` ולוחצים Run.
3. Authentication > Sign In / Providers > Email: מוודאים ש-"Confirm email" **דלוק**.
4. Authentication > URL Configuration: ב-Site URL מכניסים את כתובת האתר (למשל https://roilevi.co.il).
5. Project Settings > API: מעתיקים את Project URL ואת מפתח ה-**anon public** לקובץ `config.js`.
   לעולם לא את מפתח ה-service_role!

## שלב 2: למלא את config.js
- `whatsapp`: למשל `972501234567` (בלי + ובלי 0 בהתחלה)
- `email`: המייל שלך

## שלב 3: להעלות (Netlify או Vercel, חינם)
- Netlify: גוררים את כל התיקייה ל-app.netlify.com/drop
- או Vercel: מעלים את התיקייה ל-GitHub ומחברים ב-vercel.com

לאחר מכן מחברים דומיין משלך בהגדרות של Netlify או Vercel.

## איפה רואים פניות ובקשות
ב-Supabase: Table Editor, בטבלאות `messages` (טופס צור קשר) ו-`project_requests` (בקשות מהאזור האישי).
בטבלת `project_requests` אפשר לשנות את `status` ל-`in_progress` או ל-`done`, והלקוח יראה את זה באזור האישי שלו.
