WAVEMIXCHAIN — SON VERSIYA (AZ / EN, GUNDUZ / GECE, TELEGRAM, GEMINI)
========================================================================

1) Bu ZIP-i qovluğa çıxart.
2) Köhnə saytın .env faylını BU qovluğa kopyala.
   Alternativ: .env.example faylının adını .env qoy və öz açarlarını daxil et:

   GEMINI_API_KEY=...
   GEMINI_MODEL=gemini-3.5-flash-lite
   TELEGRAM_BOT_TOKEN=...
   TELEGRAM_CHAT_ID=...
   TELEGRAM_NOTIFY_MESSAGES=true

   API açarlarını heç kimə göndərmə! .env faylını GitHub-a yükləmə.
3) Node.js 20 və ya daha yenisi lazımdır (https://nodejs.org/).
4) Windows: START_WINDOWS.bat faylına iki dəfə kliklə.
   Alternativ: terminalda node server.js
5) Brauzer: http://localhost:3000
6) Əgər köhnə sayt qalırsa, digər terminal/serveri Ctrl+C ilə bağla,
   sonra brauzerdə Ctrl+Shift+R ilə yenilə.

NECE ISTIFADE OLUNUR
- Header-də Ay/Günəş düyməsi: gündüz/gecə mövzusu.
- EN/AZ düyməsi: saytı İngilis və Azərbaycan dili arasında dəyişir.
- Məhsul → Səbət → Sifariş: ad, telefon, çatdırılma, əlavə qeyd.
- Sifarişə ən çox 5 şəkil: JPG, PNG, WEBP, hər biri maksimum 20 MiB.
- Şəkillər orijinal baytlarla Telegram-a DOCUMENT olaraq bir-bir göndərilir.
- Sifarişin mətni əvvəl Telegram-a çatır, sonra şəkillər göndərilir.
- Şəkil göndərişi uğursuz olsa, müştəriyə xəbər verilir və YENİDƏN GÖNDƏR
  düyməsi çıxır. Eyni sifariş ikinci dəfə yaradılmır.
- Wave AI: Gemini açarı olduqda real AI; yoxdursa lokal demo cavabları.
- Telegram-a AI söhbət bildirişi .env-də TELEGRAM_NOTIFY_MESSAGES=true olanda gedir.

QEYLƏR / MƏHDUDİYYƏTLƏR
- Sifarişlər Telegram bildirişidir, avtomatik təsdiq edilmirlər. n8n-in
  əvvəlki Approve/Reject təsdiq prosesi bu versiyada birbaşa qoşulmayıb.
- Sifariş tarixçəsi yalnız cari brauzerdə saxlanır; serverdə baza yoxdur.
- Server yenidən başladılırsa, yarımçıq şəkil yükləmə tokenləri itir.
- Prototip üçün nəzərdə tutulub, internetdən açıq kommersiya saytı kimi
  istifadədən əvvəl login/admin, verilənlər bazası, HTTPS, şəxsi məlumatların
  qorunması və fayl təhlükəsizliyi ayrıca gücləndirilməlidir.
- Məhsul fotoları nümunədir, Wavemixchain-in faktiki məhsulu deyil.
  Xarici saytlardan gəlir, internet lazımdır və istifadəyə icazə yoxlanmalıdır.
- İşləməyən hər hansı xarici foto həmin mənbənin link siyasətindən ola bilər.
- Telegram Bot API sendDocument bulud limitinə uyğun fərdi fayllar işlədilir.

TEST
- http://localhost:3000/api/status saytı və xidmətlərin aktivliyini göstərir.
- Təqdimat üçün real müştəri məlumatı əvəzinə test məlumatlarından istifadə et.
