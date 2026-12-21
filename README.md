# امت نت – رهنمای راه‌اندازی

## مرحله ۱: GitHub (ضروری)
1. در github.com حساب بسازید، سپس New repository با نام `ummat-net` و حالت **Public** (رمزها در Secrets مخفی می‌مانند).
2. فایل ZIP را باز کنید. در مخزن: Add file ← Upload files، و همه فایل‌ها و پوشه `docs` را بکشید و Commit کنید.
3. Add file ← Create new file، نام را دقیقاً `.github/workflows/scan.yml` بنویسید، محتوای همان فایل را کاپی کنید و Commit کنید.

## مرحله ۲: ترجمه دری (رایگان)
1. در aistudio.google.com یک API key بسازید.
2. مخزن ← Settings ← Secrets and variables ← Actions ← New repository secret
   نام: `GEMINI_API_KEY`، قیمت: کلید شما.
بدون این کلید، عنوان‌ها انگلیسی می‌مانند.

## مرحله ۳: فعال‌سازی
1. Settings ← Actions ← General ← Workflow permissions ← Read and write ← Save.
2. Settings ← Pages ← Deploy from a branch ← `main` و پوشه `/docs` ← Save.
3. Actions ← Ummat Net ← Run workflow.
4. چند دقیقه بعد در موبایل باز کنید: `https://USERNAME.github.io/ummat-net/`

## استفاده روزانه
صفحه را در Chrome موبایل باز کنید ← «نشر در واتساپ» ← گروپ را انتخاب کنید.
اگر متن همراه تصویر نیامد، Paste کنید (متن از قبل کاپی شده است).
**پیش از نشر، لینک اصلی و مهلت را ببینید؛ ترجمه ماشینی ممکن است اشتباه کند.**

## مرحله ۴: فیسبوک (اختیاری)
در developers.facebook.com یک App بسازید، مجوزهای `pages_show_list`، `pages_read_engagement` و `pages_manage_posts` را بگیرید و یک Page Access Token دراز‌مدت بسازید.
دو Secret اضافه کنید: `FB_PAGE_ID` و `FB_PAGE_TOKEN`. اعلان‌های ترجمه‌شده بدون تأیید شما مستقیم نشر می‌شوند.

## مرحله ۵: پاسخ خودکار واتساپ (اختیاری)
1. یک شماره جداگانه در Meta ← WhatsApp Cloud API ثبت کنید.
2. در Cloudflare یک Worker بسازید و محتوای `worker.js` را در آن بگذارید.
3. در Variables and Secrets: `VERIFY_TOKEN` (کلمه دلخواه)، `APP_SECRET`، `WA_TOKEN` (توکن دایمی)، `PHONE_ID`، و `DATA_URL` = `https://USERNAME.github.io/ummat-net/data.json`
4. در Meta ← Webhooks آدرس Worker و همان VERIFY_TOKEN را بدهید و `messages` را Subscribe کنید.

## تغییر منابع
فایل `sources.json` را ویرایش کنید (`JOB` کاریابی، `SCH` تحصیلی). فقط منابع دارای RSS کار می‌کنند.

## اگر مشکلی بود
Actions ← آخرین اجرا ← متن خطا را کاپی کرده برایم بفرستید (رمز و توکن را نفرستید).
