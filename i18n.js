'use strict';

(() => {

  // ========================================
  // DARK / LIGHT MODE CSS
  // ========================================

  const themeStyle = document.createElement('style');

  themeStyle.textContent = `
    html[data-theme="dark"] {
      --ink: #f6f0fc;
      --muted: #bbb1c5;
      --paper: #17131d;
      --white: #241e2b;
      --line: #45384f;
      --dark: #100e15;
      --violet: #c6a5ff;
      color-scheme: dark;
    }

    html[data-theme="dark"] body {
      background: #17131d;
      color: #f6f0fc;
    }

    html[data-theme="dark"] :is(
      .header, .mobile-nav, .section-shop,
      .drawer, .modal, .chat,
      .faq-grid details, .footer
    ) {
      background: #211b29;
      color: #f6f0fc;
      border-color: #45384f;
    }

    html[data-theme="dark"] :is(
      .pref-btn, .cart-button, .shop-pill,
      .search-field, .tools select, .close,
      .upload-thumb, .quantity, .chat-fab,
      .product-image .tag, .quick-plus,
      .modal-photo-note, .upload-progress,
      .hero .eyebrow
    ) {
      background: #302737;
      color: #f5eafd !important;
      border-color: #554567;
    }

    html[data-theme="dark"] :is(
      .icon-btn, .brand, .nav a,
      .product-meta button, .quantity button
    ) {
      color: #f6ecff;
    }

    html[data-theme="dark"] :is(
      .hero-copy > p,
      .section-heading p,
      .hero-detail,
      .product-meta small,
      .product-disclaimer,
      .faq-grid p,
      .drawer-bottom > p,
      .cart-item small,
      .checkout-modal > p,
      .orders-modal > p,
      .success-modal > p,
      .modal-details p,
      .admin-order span,
      .empty-state,
      .no-products,
      .upload-count
    ) {
      color: #c5b7d0;
    }

    html[data-theme="dark"] :is(
      .drawer-content, .drawer-bottom,
      .drawer-head, .cart-item,
      .admin-order, .checkout-total,
      .chat-input
    ) {
      border-color: #44374d;
    }

    html[data-theme="dark"] .btn.primary {
      background: #b99bea;
      color: #21172b;
    }

    html[data-theme="dark"] .btn.secondary {
      background: #473357;
      color: #f3e3ff;
    }

    html[data-theme="dark"] .chip {
      color: #d1c4da;
      border-color: #5a4c62;
    }

    html[data-theme="dark"] :is(
      .chip.active, .chip:hover
    ) {
      background: #c4abef;
      color: #1c1526;
      border-color: #c4abef;
    }

    html[data-theme="dark"] :is(
      input, select, textarea
    ) {
      background: #312739;
      color: #f2e9f7;
      border-color: #564563;
    }

    html[data-theme="dark"] .about-banner {
      background: #382944;
    }

    html[data-theme="dark"] .about-banner p {
      color: #d2bfdf;
    }

    html[data-theme="dark"] .chat-messages {
      background: #1b1722;
    }

    html[data-theme="dark"] .bubble.bot {
      background: #352b3f;
      color: #f4ebfc;
    }

    html[data-theme="dark"] .bubble.user {
      background: #694c87;
      color: #fff;
    }

    html[data-theme="dark"] .chat-suggestions button {
      background: #4a385d;
      color: #efdbff;
    }

    html[data-theme="dark"] #customerImage {
      background: #372943;
      border-color: #8d6ec6;
    }

    html[data-theme="dark"] .product-image img,
    html[data-theme="dark"] .category img {
      background: #eae8ec;
    }

    html[data-theme="light"] {
      color-scheme: light;
    }
  `;

  document.head.append(themeStyle);

  // ========================================
  // AZ / EN TRANSLATIONS
  // ========================================

  const translations = new Map(Object.entries({

    'Musiqini özünlə daşı':
      'Carry your music with you',

    'Fərdi dizayn':
      'Custom designs',

    'Bakı üzrə çatdırılma':
      'Delivery in Baku',

    'Kateqoriyalar': 'Categories',
    'Məhsullar': 'Products',
    'NFC necə işləyir?': 'How does NFC work?',
    'Haqqımızda': 'About us',
    'Səbət': 'Cart',

    'SƏNİN MUSİQİN. SƏNİN STİLİN.':
      'YOUR MUSIC. YOUR STYLE.',

    'Musiqini': 'Carry your',
    'özünlə': 'music',
    'daşı': 'with you',

    'Sevdiyin albomları və xatirələri kiçik, fərdi aksesuarlara çevir. NFC CD breloklar, pinlər və daha çoxu.':
      'Turn your favorite albums and memories into personalized accessories. NFC CD keychains, pins and more.',

    'Kolleksiyanı kəşf et':
      'Explore the collection',

    'Wave AI ilə danış':
      'Chat with Wave AI',

    'Sevdiyin musiqiyə yeni forma ver':
      'Give your favorite music a new form',

    'Hər zövqə uyğun musiqi aksesuarları':
      'Music accessories for every style',

    'Öz': 'Find your',
    'vibe': 'vibe',
    '-ını seç.': '',

    'Hamısına bax': 'View all',
    'Seçilmiş': 'Featured',
    'məhsullar.': 'products.',

    'Fərqli musiqi zövqləri üçün fərqli seçimlər':
      'Different picks for every music taste',

    '✳ 7 məhsul seçimi': '✳ 7 product options',
    'Məhsul axtar...': 'Search products...',
    'Seçilmişlər': 'Featured',
    'Qiymət: ucuzdan': 'Price: low to high',
    'Qiymət: bahadan': 'Price: high to low',
    'Məhsulları sırala': 'Sort products',
    'Məhsul axtar': 'Search products',

    'Fotolar məhsul növünü düzgün göstərən real nümunə fotolardır. Onlar Wavemixchain-in öz məhsulları deyil və yalnız tədris təqdimatı üçündür. İstifadə mənbələri: FOTO_MENBELERI.md.':
      'Real product reference photos are used for educational demonstration only. They do not depict actual Wavemixchain stock. See the photo source notes.',

    'Kiçik aksesuar.': 'Small accessory.',
    'Böyük hiss.': 'Big feeling.',

    'NFC ilə musiqiyə keçid sadədir: telefonunu uyğun breloka yaxınlaşdır, əlaqə açılır və sevdiyin mahnıya keçirsən.':
      'NFC makes it easy: tap a compatible phone on the keychain to open a link to your favorite music.',

    'Albomu seç': 'Pick your album',

    'İstədiyin ifaçı, albom və ya şəxsi dizayn':
      'Your favorite artist, album or personal design',

    'Linki göndər': 'Share the link',

    'Spotify və ya uyğun musiqi keçidi':
      'Spotify or another supported music link',

    'Musiqini yanında daşı':
      'Take music everywhere',

    'NFC dəstəyi olan telefonla linki aç':
      'Open the link on an NFC-enabled phone',

    'Qeyd: NFC məhsul özü musiqi səsləndirmir, telefonda link açır.':
      'Note: the NFC accessory does not play audio by itself. It opens a link on your phone.',

    'Məhsul seç': 'Choose a product',
    'Bir aksesuar deyil.': 'Not just an accessory.',
    'Bir xatirədir.': 'A memory to keep.',

    'Wavemixchain musiqi sevənlər üçün fərdi aksesuarlar hazırlayır. İstədiyin albom, sənin seçimin, sənin hekayən.':
      'Wavemixchain creates personalized accessories for music lovers. Your album, your choice, your story.',

    'Sualın var? Wave AI-dan soruş':
      'Questions? Ask Wave AI',

    'Tez-tez': 'Frequently',
    'soruşulanlar.': 'asked questions.',

    'NFC CD brelok musiqi oxudur?':
      'Does the NFC CD keychain play music?',

    'Xeyr. Brelokun içindəki NFC çip telefonda musiqi linkini açmağa kömək edir. Səsi telefonunuz verir.':
      'No. The NFC chip opens a music link on a compatible phone. Your phone plays the sound.',

    'Öz albomumla sifariş edə bilərəm?':
      'Can I order with my own album art?',

    'Bəli, sifariş zamanı albom adını, istədiyiniz dizaynı və uyğun musiqi linkini qeyd edə bilərsiniz.':
      'Yes. Include the album name, design instructions and your music link when ordering.',

    'Çatdırılma neçə manatdır?':
      'How much is delivery?',

    'M. Əcəmi metro çıxışı pulsuz, Nizami–Dərnəgül xətti 2 AZN, digər metrolar 4 AZN. Digər çatdırılma üsulları ayrıca dəqiqləşdirilir.':
      'M. Ajami metro pickup is free, Nizami–Darnagul stations cost 2 AZN and other metro stations 4 AZN. Courier delivery is quoted separately.',

    'Sifariş nə vaxt hazır olur?':
      'When will my order be ready?',

    'Adi hazırlıq müddəti təxminən 3 gündür. Xüsusi məhsullarda müddət dəyişə bilər.':
      'Standard items take about 3 days. Special products may take longer.',

    'Bizi izlə': 'Follow us',
    'Sifarişlərim': 'My orders',

    '© 2026 Wavemixchain · Tədris üçün demo mağaza':
      '© 2026 Wavemixchain · Educational demo shop',

    'Real nümunə fotolar ·':
      'Real sample photos ·',

    'Mənbələr və istifadə qeydi':
      'Sources and usage notice',

    'Səbətin': 'Your cart',
    'Məhsulların cəmi': 'Product subtotal',

    'Çatdırılma növbəti addımda hesablanır.':
      'Delivery will be calculated at checkout.',

    'Sifarişə keç': 'Checkout',

    'Bu məhsulun nümunə fotosudur, Wavemixchain-in faktiki malının fotosu deyil.':
      'This is an example product photo, not a photo of actual Wavemixchain stock.',

    'Foto mənbəyi': 'Photo source',
    'Albomu / dizayn qeydi': 'Album / design notes',
    '(istəyə görə)': '(optional)',

    'Məsələn, Duman — Senden Daha Güzel':
      'e.g. Duman — Senden Daha Güzel',

    'Məzmuna keç': 'Skip to content',
    'Hazır albom kataloqu': 'Ready album catalog',
    'Axtar və seç. Siyahıda yoxdursa, öz albomunu yaz.': 'Search and pick. Not listed? Type your own album.',
    'Bir toxunuşla musiqi': 'Music in one tap',
    'Telefonu yaxınlaşdır, musiqi linki açılsın.': 'Hold your phone close and your music link opens.',
    '~3 gün': '~3 days',
    'Sürətli hazırlıq': 'Fast preparation',
    'Standart sifarişlər təxminən 3 günə hazır olur.': 'Standard orders are ready in about 3 days.',
    'Bakı': 'Baku',
    'Metroda təhvil': 'Metro pickup',
    'M. Əcəmi çıxışında çatdırılma pulsuzdur.': 'Delivery at M. Ajami exit is free.',
    'Önizləmə təxmini görüntüdür, real məhsulun dizaynı deyil.': 'Preview is approximate, not the final product design.',
    'Məlumatların yalnız sifarişi hazırlamaq və səninlə əlaqə saxlamaq üçün mağaza sahibinə göndərilir.': 'Your details are sent to the store owner only to prepare your order and contact you.',
    'Məhsullara bax': 'Browse products',
    'Dizayn qeydi': 'Design notes',
    'Rəng, yazı, albom linkləri və ya xüsusi istəklər...': 'Colors, text, album links or special requests...',
    'Albom axtar': 'Search album',
    '(200+ albom)': '(200+ albums)',
    'İfaçı və ya albom adı yaz...': 'Type an artist or album...',
    'Musiqi linki': 'Music link',
    'Say': 'Quantity',
    'Səbətə əlavə et': 'Add to cart',
    'Sifarişini tamamla.': 'Complete your order.',

    'Telegram bildirişi qoşulubsa sifariş mağaza sahibinə göndərilir və təsdiq gözləyir. Qoşulmayıbsa demo kimi brauzerdə saxlanır.':
      'If Telegram is connected, your order is sent to the owner for confirmation. Otherwise, it remains a local demo order.',

    'Sifariş Telegram-a göndərilir və təsdiq gözləyir. Dizayn şəkilləri ayrıca, keyfiyyəti dəyişmədən ötürülür.':
      'Orders are sent to Telegram for approval. Design images are sent separately without quality loss.',

    'Ad və soyad *': 'Full name *',
    'Ad Soyad': 'Full name',
    'Telefon nömrəsi *': 'Phone number *',
    'Çatdırılma üsulu *': 'Delivery method *',

    'M. Əcəmi metrosu — pulsuz':
      'M. Ajami metro — free',

    'Nizami–Dərnəgül metroları — 2 AZN':
      'Nizami–Darnagul stations — 2 AZN',

    'Digər metro stansiyaları — 4 AZN':
      'Other metro stations — 4 AZN',

    'Kuryer / poçt — qiymət dəqiqləşdiriləcək':
      'Courier / post — price on request',

    'Əlavə qeyd': 'Additional notes',

    'İstədiyin dizayn, görüş yeri və s.':
      'Design instructions, preferred location, etc.',

    'Dizayn şəkilləri (istəyə görə)':
      'Design photos (optional)',

    'Maksimum 5 şəkil · hər biri 20 MB · JPG, PNG, WEBP · orijinal keyfiyyətdə Telegram-a göndərilir.':
      'Up to 5 images · 20 MB each · JPG, PNG, WEBP · sent to Telegram in original quality.',

    '0 / 5 şəkil seçildi':
      '0 / 5 images selected',

    'Yekun məbləğ': 'Total',
    'Sifarişi göndər': 'Submit order',

    'Bu brauzerdən yaradılmış sifarişlərin tarixçəsi. Telegram bildirişi sahibin təsdiqi deyil.':
      'Order history on this browser. Telegram notification is not store-owner approval.',

    'Bu brauzerdə yaradılmış sifarişlərin tarixçəsi. Telegram bildirişi mağaza sahibinin təsdiqi deyil.':
      'Order history on this browser. A Telegram notification is not store-owner approval.',

    'Hazırdır!': 'Order submitted!',
    'Mağazaya qayıt': 'Back to shop',
    'Şəkilləri yenidən göndər': 'Retry image upload',

    '● onlayn köməkçi': '● online assistant',

    'Mağaza köməkçisi · demo':
      'Shop assistant · demo',

    'Qeyd: Yazdığın mesajlar mağaza sahibinə Telegram bildirişi kimi göndərilə bilər.':
      'Note: chat messages may be sent to the store owner as Telegram notifications.',

    'Qeyd: yazdığın mesajlar, bu funksiya aktivdirsə, mağaza sahibinə bildiriş kimi göndərilə bilər.':
      'Note: your messages may be forwarded to the store owner when chat notifications are enabled.',

    'Qiymətlər 💿': 'Prices 💿',
    'Çatdırılma 🚚': 'Delivery 🚚',
    'NFC nədir? ✨': 'What is NFC? ✨',
    'Sualını yaz...': 'Ask a question...',

    'Hamısı': 'All',
    'NFC breloklar': 'NFC keychains',
    'Pin və rozetlər': 'Pins and badges',
    'NFC maqnitlər': 'NFC magnets',
    'Digital aksesuarlar': 'Digital accessories',
    'Y2K aksesuarlar': 'Y2K accessories',
    'Hədiyyə setləri': 'Gift sets',

    'NFC CD brelok': 'NFC CD keychain',
    'Musiqi pin / rozet': 'Music pin / badge',
    'NFC Vinyl maqnit': 'NFC Vinyl magnet',
    'Y2K LED saat': 'Y2K LED watch',
    'NFC CD — 5+1 set': 'NFC CD — 5+1 bundle',
    'NFC CD — 10 ədəd set': 'NFC CD — 10-piece bundle',

    'Sevdiyin albom üçün fərdiləşdirilən mini NFC CD brelok. NFC vasitəsilə telefonunda musiqi linki açıla bilər.':
      'Custom miniature NFC CD keychain for your favorite album. It can open a music link on a compatible phone.',

    'Çantana, gödəkçənə və ya kolleksiyana əlavə edə biləcəyin fərdi çaplı rozet.':
      'A custom printed badge for your bag, jacket or collection.',

    'Vinil üslubunda fərdi NFC maqnit. Xüsusi sifarişlə hazırlanır; müddət və detalları təsdiqlət.':
      'Personalized vinyl-style NFC fridge magnet. Made to order; confirm timing and details.',

    'Rəqəmsal displeyli fərdi pin aksesuarı. Mövcud imkanlar sifarişdən əvvəl dəqiqləşdirilir.':
      'Digital display pin accessory. Confirm the exact features before ordering.',

    '2000-ci illərin estetikasından ilhamlanan retro Y2K saat.':
      'Retro Y2K watch inspired by the early 2000s.',

    '6 ədəd NFC CD brelok üçün 5+1 kampaniyası. Əlavə dizayn qeydlərini sifarişdə göstər.':
      '5+1 offer on six NFC CD keychains. Add design notes during checkout.',

    '10 ədəd NFC CD brelok. 10 ədədlik paketə 5+1 kampaniyası əlavə edilmir.':
      'Ten NFC CD keychains. The 5+1 offer does not apply to this bundle.',

    'NÜMUNƏ FOTO': 'SAMPLE PHOTO',

    'Bu axtarış üçün məhsul tapılmadı. Başqa söz yoxla.':
      'No products found. Try another search.',

    'Səbətin hələ boşdur.': 'Your cart is empty.',

    'Bəyəndiyin məhsulları əlavə et.':
      'Add some of your favorites.',

    'Sil': 'Remove',
    'Şəkil seçilməyib': 'No images selected',
    'Şəkilləri yenidən göndər ↻': 'Retry photo upload ↻',
    'Sifariş hazırlanır...': 'Preparing your order...',
    'Yazır...': 'Typing...',
    '✳ WAVE AI': '✳ WAVE AI'
  }));

  // ========================================
  // SAVE USER PREFERENCES
  // ========================================

  const originalNodes = new WeakMap();
  const originalAttrs = new WeakMap();

  function saved(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  }

  let lang =
    saved('wavemix_lang') === 'en' ? 'en' : 'az';

  let theme =
    saved('wavemix_theme') === 'dark'
      ? 'dark'
      : 'light';

  // ========================================
  // TRANSLATE PAGE TEXT
  // ========================================

  function translateText(node) {

    if (
      !node ||
      !node.parentElement ||
      node.parentElement.closest(
        'script,style,.chat-messages,.upload-grid,.pref-controls'
      )
    ) {
      return;
    }

    let state = originalNodes.get(node);

    if (!state || node.nodeValue !== state.last) {
      state = {
        original: node.nodeValue,
        last: node.nodeValue
      };

      originalNodes.set(node, state);
    }

    const original = state.original;
    const trimmed = original.trim();

    if (!translations.has(trimmed)) return;

    const translated =
      lang === 'en'
        ? translations.get(trimmed)
        : trimmed;

    const value = original.replace(
      trimmed,
      translated
    );

    state.last = value;

    if (node.nodeValue !== value) {
      node.nodeValue = value;
    }
  }

  function translateAttrs(el) {

    if (
      !(el instanceof Element) ||
      el.matches('script,style') ||
      el.closest('.pref-controls')
    ) {
      return;
    }

    const names = [
      'placeholder',
      'aria-label',
      'title'
    ];

    if (!originalAttrs.has(el)) {
      const originals = {};

      for (const attr of names) {
        if (el.hasAttribute(attr)) {
          originals[attr] = el.getAttribute(attr);
        }
      }

      originalAttrs.set(el, originals);
    }

    const originals = originalAttrs.get(el);

    for (
      const [attr, original]
      of Object.entries(originals)
    ) {

      const value =
        lang === 'en'
          ? translations.get(original) || original
          : original;

      if (el.getAttribute(attr) !== value) {
        el.setAttribute(attr, value);
      }
    }
  }

  // ========================================
  // APPLY THEME AND LANGUAGE
  // ========================================

  function applyTranslations() {

    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        'content',
        theme === 'dark'
          ? '#17131d'
          : '#faf9f6'
      );

    document.title =
      lang === 'en'
        ? 'Wavemixchain — Carry your music.'
        : 'Wavemixchain — Musiqini özünlə daşı.';

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      translateText(node);
    }

    for (
      const el of document.body.querySelectorAll('*')
    ) {
      translateAttrs(el);
    }

    const icon =
      document.querySelector('#themeIcon');

    const tag =
      document.querySelector('#themeLabel');

    const langBtn =
      document.querySelector('#langToggle');

    if (icon) {
      const value = theme === 'dark' ? '☀' : '☾';

      if (icon.textContent !== value) {
        icon.textContent = value;
      }
    }

    if (tag) {

      const value =
        lang === 'en'
          ? theme === 'dark' ? 'Light' : 'Dark'
          : theme === 'dark' ? 'Gündüz' : 'Gecə';

      if (tag.textContent !== value) {
        tag.textContent = value;
      }
    }

    if (langBtn) {

      const value = lang === 'en' ? 'AZ' : 'EN';
      const label = langBtn.querySelector('#langLabel');

      if (label && label.textContent !== value) {
        label.textContent = value;
      }

      langBtn.setAttribute(
        'aria-label',
        lang === 'en'
          ? 'Switch to Azerbaijani'
          : 'Switch to English'
      );
    }

    const toggle =
      document.querySelector('#themeToggle');

    if (toggle) {

      toggle.setAttribute(
        'aria-label',
        lang === 'en'
          ? theme === 'dark'
            ? 'Switch to light mode'
            : 'Switch to dark mode'
          : theme === 'dark'
            ? 'Gündüz rejiminə keç'
            : 'Gecə rejiminə keç'
      );
    }

    const suggestions =
      document.querySelectorAll(
        '#chatSuggestions [data-prompt]'
      );

    const values = lang === 'en'
      ? [
          'How much is an NFC keychain?',
          'How much is delivery?',
          'How does NFC work?'
        ]
      : [
          'NFC brelok neçə manatdır?',
          'Çatdırılma necədir?',
          'NFC necə işləyir?'
        ];

    suggestions.forEach((button, index) => {
      if (values[index]) {
        button.dataset.prompt = values[index];
      }
    });
  }

  // ========================================
  // BUTTON CLICK EVENTS
  // ========================================

  function initialize() {

    document
      .querySelector('#themeToggle')
      ?.addEventListener('click', () => {

        theme =
          theme === 'light' ? 'dark' : 'light';

        save('wavemix_theme', theme);

        applyTranslations();
      });

    document
      .querySelector('#langToggle')
      ?.addEventListener('click', () => {

        lang = lang === 'az' ? 'en' : 'az';

        save('wavemix_lang', lang);

        applyTranslations();

        if (
          typeof chatHistory !== 'undefined' &&
          chatHistory.length === 1 &&
          chatHistory[0].role === 'bot'
        ) {

          chatHistory[0].text =
            lang === 'en'
              ? 'Hi, music lover! 👋 I’m Wave AI. Ask me about our products, prices, customization and delivery.'
              : 'Salam, musiqisevər! 👋 Mən Wave AI. Sənə məhsul seçməkdə, qiymət və çatdırılma suallarında kömək edə bilərəm. Nə axtarırsan?';

          if (typeof storage !== 'undefined') {
            storage.set('wave_chat_v2', chatHistory);
          }

          if (typeof renderMessages === 'function') {
            renderMessages();
          }
        }
      });

    applyTranslations();

    // Dynamically rendered products and cart

    const options = {
      childList: true,
      subtree: true,
      characterData: true
    };

    const observer = new MutationObserver(() => {

      observer.disconnect();

      try {
        applyTranslations();
      } finally {
        observer.observe(document.body, options);
      }
    });

    observer.observe(document.body, options);

    // English fallback assistant

    if (typeof checkChatPhrase === 'function') {

      const old = checkChatPhrase;

      checkChatPhrase = function(message) {

        if (document.documentElement.lang !== 'en') {
          return old(message);
        }

        const q = String(message || '').toLowerCase();

        if (/dress|cloth|outfit|wear|shoe/.test(q)) {
          return 'Wavemixchain does not sell clothes, but our pins, NFC CD keychains and Y2K watch pair well with dark, simple outfits. 🖤 Full AI answers need the Gemini key to be connected.';
        }

        if (/instagram|insta|\big\b|contact/.test(q)) {
          return 'Our Instagram is instagram.com/wavemixchain. You can message us there with questions or custom orders.';
        }

        if (/hello|hi|hey/.test(q)) {
          return 'Hi! 💜 Welcome to Wavemixchain. What can I help you find?';
        }

        if (/deliver|shipping|pickup/.test(q)) {
          return 'Delivery: M. Ajami metro pickup is free, Nizami–Darnagul stations 2 AZN, other metro stations 4 AZN. Courier rates are confirmed separately.';
        }

        if (
          /nfc|how.*work/.test(q) &&
          !/price|cost|how much/.test(q)
        ) {
          return 'An NFC keychain opens a music link when you tap it with a compatible phone. The keychain itself does not play audio.';
        }

        if (/digital.*pin|smart.*badge/.test(q)) {
          return 'The Smart Digital Pin costs 30 AZN.';
        }

        if (/pin|badge/.test(q)) {
          return 'A regular printed pin badge costs 1.50 AZN. A Smart Digital Pin costs 30 AZN.';
        }

        if (/vinyl|magnet/.test(q)) {
          return 'The NFC vinyl-style fridge magnet costs 90 AZN and is made to order.';
        }

        if (/watch|y2k/.test(q)) {
          return 'The Y2K LED watch costs 25 AZN.';
        }

        if (/bundle|5\+1|discount/.test(q)) {
          return 'Six NFC CD keychains cost 65 AZN with the 5+1 offer. A 10-piece bundle is 100 AZN.';
        }

        if (/keychain|cd|price|cost|how much/.test(q)) {
          return 'The NFC CD keychain costs 13 AZN. 5+1 bundle: 65 AZN; 10-piece bundle: 100 AZN.';
        }

        if (/order|buy/.test(q)) {
          return 'Choose your product, add it to your cart and submit your order. The owner receives a Telegram notification and will review it.';
        }

        return 'A full AI answer is not available right now. 💜 I can help with prices, NFC accessories, orders and delivery, or you can message us on Instagram (instagram.com/wavemixchain).';
      };
    }
  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initialize,
      { once: true }
    );

  } else {

    initialize();

  }

})();