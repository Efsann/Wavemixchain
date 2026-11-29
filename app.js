'use strict';
const photos = {
  cd: 'https://sc04.alicdn.com/kf/He71330fc0dc04f50aa2f6d9f235bc6cfI.jpg',
  pin: 'https://thebanyantee.com/cdn/shop/products/Black-Sabbath-Badge-sold-my-soul.jpg?v=1669971669&width=1946',
  vinyl: 'https://img.myshopline.com/image/store/1730773154660/BXT0P872X07-1.jpg?h=1000&w=1000',
  digital: 'https://nordecohk.com/cdn/shop/files/10_f594d99f-cfa3-4850-a5ca-99fc9b519cba.png?v=1770191660',
  watch: 'https://pitani.de/cdn/shop/files/main_imageH631524c77431407394057344f56feccea.jpg?v=1760601512&width=1946',
  set: 'https://s.alicdn.com/%40sc04/kf/H9153871674864ca98c89b2f0d1d0524aI/Factory-Wholesale-Custom-Plastic-NFC-Acrylic-Mini-Album-Idol-CD-Music-Album-Keychain-Mini-Album-Charms-DIY-Anime-Built-in-NFC.jpg',
};
const fallbackPhotos = {
  cd: 'https://shopcdnpro.grainajz.com/category/405991/3909/2941a74749404421161744752c30dfd6/CD01.jpg',
  pin: 'https://www.badgeboy.co.uk/wp-content/uploads/2017/08/58mm-button.jpg',
  vinyl: 'https://img.myshopline.com/image/store/1733380126357/BXT0P879X08_1445x.jpg?h=1000&w=1000',
  digital: 'https://marnetic.com/cdn/shop/files/ea91d3bf5db03d2cf69baaf2bfb8cb24dbe91da5.jpg?v=1777050887',
  watch: 'https://venusorion.com/cdn/shop/products/New-Fashion-Transparent-Digital-Watch-Square-Women-Watches-Sports-Electronic-Wrist-Watch-Reloj-Mujer-Clock-Dropshipping.jpg_640x640_8e1a6991-715b-4103-b05e-b7ee88592168_1445x.jpg?v=1653355381',
  set: 'https://sc04.alicdn.com/kf/He71330fc0dc04f50aa2f6d9f235bc6cfI.jpg',
};
const photoSources = {
  cd: 'https://www.doccreatives.com/product-personalized-gift-custom-play-your-favorite-music-mini-album-cd-keychain-with-nfc',
  pin: 'https://thebanyantee.com/products/black-sabbath-badge-sold-my-soul-for-rock-n-roll-9',
  vinyl: 'https://fridgebeats.ca/products/new-upgrade-musical-fridge-magnet-fridge-beats-can-customize-1-6-vinyl-and-songs',
  digital: 'https://nordecohk.com/products/oshi-display-badge',
  watch: 'https://pitani.de/products/led-armbanduhr-mit-roter-blauer-uhrzeitanzeige-elettronico-multifunzione-no-4162',
  set: 'https://www.alibaba.com/showroom/custom-acrylic-cd-case-keychain.html',
};
const categories = [
  { id: 'cd', name: 'NFC breloklar', short: 'CD & NFC', image: photos.cd },
  { id: 'pin', name: 'Pin və rozetlər', short: 'COLLECTIBLES', image: photos.pin },
  { id: 'vinyl', name: 'NFC maqnitlər', short: 'VINYL', image: photos.vinyl },
  { id: 'digital', name: 'Digital aksesuarlar', short: 'TECH', image: photos.digital },
  { id: 'watch', name: 'Y2K aksesuarlar', short: 'RETRO', image: photos.watch },
  { id: 'set', name: 'Hədiyyə setləri', short: 'BUNDLES', image: photos.set }
];
const products = [
  { id: 'cd', name: 'NFC CD brelok', cat: 'cd', price: 13, tag: 'BESTSELLER', image: photos.cd, description: 'Sevdiyin albom üçün fərdiləşdirilən mini NFC CD brelok. NFC vasitəsilə telefonunda musiqi linki açıla bilər.' },
  { id: 'pin', name: 'Musiqi pin / rozet', cat: 'pin', price: 1.5, tag: 'COLLECTIBLE', image: photos.pin, description: 'Çantana, gödəkçənə və ya kolleksiyana əlavə edə biləcəyin fərdi çaplı rozet.' },
  { id: 'vinyl', name: 'NFC Vinyl maqnit', cat: 'vinyl', price: 90, tag: 'SPECIAL', image: photos.vinyl, description: 'Vinil üslubunda fərdi NFC maqnit. Xüsusi sifarişlə hazırlanır; müddət və detalları təsdiqlət.' },
  { id: 'digital', name: 'Smart Digital Pin', cat: 'digital', price: 30, tag: 'DIGITAL', image: photos.digital, description: 'Rəqəmsal displeyli fərdi pin aksesuarı. Mövcud imkanlar sifarişdən əvvəl dəqiqləşdirilir.' },
  { id: 'watch', name: 'Y2K LED saat', cat: 'watch', price: 25, tag: 'RETRO', image: photos.watch, description: '2000-ci illərin estetikasından ilhamlanan retro Y2K saat.' },
  { id: 'bundle', name: 'NFC CD — 5+1 set', cat: 'set', price: 65, was: 78, tag: 'SAVE MORE', image: photos.set, description: '6 ədəd NFC CD brelok üçün 5+1 kampaniyası. Əlavə dizayn qeydlərini sifarişdə göstər.' },
  { id: 'cd10', name: 'NFC CD — 10 ədəd set', cat: 'set', price: 100, was: 130, tag: 'TOPDAN', image: photos.set, description: '10 ədəd NFC CD brelok. 10 ədədlik paketə 5+1 kampaniyası əlavə edilmir.' }
];
const $ = s => document.querySelector(s);
const fmt = n => `${(Math.round(n * 100) / 100).toLocaleString('az-AZ', { maximumFractionDigits: 2 })} AZN`;
const storage = {
  get(k, fallback) { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } },
  set(k, value) { try { localStorage.setItem(k, JSON.stringify(value)); } catch {} }
};
let cart = storage.get('wave_cart_v2', []);
if (!Array.isArray(cart)) cart = [];
let filter = 'all', search = '', sort = 'featured', currentProduct = null, currentQty = 1, lastFocus = null;
const categoryName = id => categories.find(c => c.id === id)?.name || '';
const productById = id => products.find(p => p.id === id);
function clean(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function toast(message) { const box = $('#toast'); box.textContent = message; box.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => box.classList.remove('show'), 3100); }
function safePhotoTag(src, alt, loading = 'lazy') {
  const key = Object.keys(photos).find(k => photos[k] === src);
  const fallback = key ? fallbackPhotos[key] : '';
  return `<img loading="${loading}" src="${src}" data-fallback="${fallback}" referrerpolicy="no-referrer" alt="${clean(alt)}" onerror="if(this.dataset.fallback && !this.dataset.tried){this.dataset.tried='1';this.src=this.dataset.fallback}else{this.style.display='none';this.parentElement.classList.add('photo-unavailable')}"/>`;
}
function renderCategories() {
  $('#categoriesGrid').innerHTML = categories.map((c, index) => `<button class="category" data-cat="${c.id}" aria-label="${clean(c.name)} kateqoriyasını aç">${safePhotoTag(c.image, c.name + ' üçün real məhsul tipinin nümunə fotosu')}<span class="photo-chip">NÜMUNƏ FOTO</span><span class="cat-arrow">↗</span><span class="cat-body"><small>${String(index + 1).padStart(2, '0')} / ${clean(c.short)}</small><strong>${clean(c.name)}</strong></span></button>`).join('');
}
function renderFilters() {
  const options = [{ id: 'all', name: 'Hamısı' }, ...categories.map(c => ({id:c.id,name:c.name}))];
  $('#filterChips').innerHTML = options.map(c => `<button class="chip ${filter === c.id ? 'active' : ''}" data-filter="${c.id}">${clean(c.name)}</button>`).join('');
}
function renderProducts() {
  let list = products.filter(p => (filter === 'all' || p.cat === filter) && (p.name + ' ' + categoryName(p.cat)).toLocaleLowerCase('az').includes(search.toLocaleLowerCase('az')));
  if (sort === 'low') list.sort((a,b) => a.price - b.price);
  if (sort === 'high') list.sort((a,b) => b.price - a.price);
  if (sort === 'az') list.sort((a,b) => a.name.localeCompare(b.name, 'az'));
  $('#productsGrid').innerHTML = list.length ? list.map(p => `<article class="product-card"><div class="product-image">${safePhotoTag(p.image, p.name + ' məhsul növünü göstərən nümunə foto')}<span class="tag">${clean(p.tag)}</span><span class="sample-label">NÜMUNƏ FOTO</span><button class="quick-plus" type="button" aria-label="${clean(p.name)} məhsulunu səbətə əlavə et" data-quick="${p.id}">+</button></div><div class="product-meta"><button data-product="${p.id}"><h3>${clean(p.name)}</h3><small>${clean(categoryName(p.cat))}</small></button><strong>${p.was?`<s class="was">${fmt(p.was)}</s> `:''}${fmt(p.price)}</strong></div></article>`).join('') : '<div class="no-products">Bu axtarış üçün məhsul tapılmadı. Başqa söz yoxla.</div>';
}
function setFilter(next) { filter = next; search = ''; $('#productSearch').value = ''; renderFilters(); renderProducts(); document.querySelector('#shop').scrollIntoView({behavior:'smooth'}); }
function linePrice(item) { const p = productById(item.id); if (!p) return 0; return p.id === 'cd' && item.qty >= 10 ? 10 * item.qty : p.price * item.qty; }
function cartAmount() { return cart.reduce((sum, item) => sum + linePrice(item), 0); }
function cartCount() { return cart.reduce((sum, i) => sum + i.qty * (i.id === 'bundle' ? 6 : i.id === 'cd10' ? 10 : 1), 0); }
function saveCart() { storage.set('wave_cart_v2', cart); renderCart(); }
function addCart(id, qty = 1, album = '', link = '', albums = []) {
  const p = productById(id); if (!p) return;
  const signature = id + '|' + album + '|' + link + '|' + albums.join('¦');
  const found = albums.length ? null : cart.find(x => x.signature === signature);
  if (found) found.qty += qty; else cart.push({id,qty,album,link,albums,signature});
  saveCart(); toast(`${p.name} səbətə əlavə edildi ✓`);
}
function removeCart(index) { cart.splice(index,1); saveCart(); }
function renderCart() {
  $('#cartCount').textContent = cartCount();
  $('#drawerCount').textContent = `(${cartCount()})`;
  $('#cartSubtotal').textContent = fmt(cartAmount());
  $('#cartItems').innerHTML = cart.length ? cart.map((item, index) => {
    const p = productById(item.id); if (!p) return '';
    const al = item.albums || [], meta = [...al.map((a,i)=>(al.length>1?(i+1)+'. ':'')+a), item.album, item.link].filter(Boolean).map(clean).join('<br/>');
    return `<div class="cart-item">${safePhotoTag(p.image,p.name)}<div><h4>${clean(p.name)}</h4><small>${meta}</small><div class="cart-qty"><button type="button" data-dec="${index}" aria-label="Azalt">−</button><span>${item.qty}</span><button type="button" data-inc="${index}" aria-label="Artır">+</button><button class="tiny-remove" data-remove="${index}">Sil</button></div></div><strong>${fmt(linePrice(item))}</strong></div>`;
  }).join('') : '<div class="empty-state"><div class="empty-icon">🛍</div>Səbətin hələ boşdur.<br/>Bəyəndiyin məhsulları əlavə et.<br/><button class="btn secondary" type="button" data-empty-shop="1" style="margin-top:18px">Məhsullara bax <span>↗</span></button></div>';
}
function showShade() { $('#shade').hidden = false; document.body.style.overflow = 'hidden'; lastFocus = document.activeElement; }
function closeAll() { ['cartDrawer','productModal','checkoutModal','ordersModal','successModal'].forEach(id => { const el = $('#'+id); el.classList.remove('open'); el.setAttribute('aria-hidden','true'); }); $('#shade').hidden=true; document.body.style.overflow=''; if (lastFocus?.focus) lastFocus.focus(); }
function openPanel(id) { closeAll(); showShade(); const el = $('#'+id); el.classList.add('open'); el.setAttribute('aria-hidden','false'); const close = el.querySelector('.close'); if (close) setTimeout(()=>{ if (el.classList.contains('open') && !el.contains(document.activeElement)) close.focus(); },75); }
function openProduct(id) { const p = productById(id); if (!p) return; currentProduct = p; currentQty=1; $('#modalPhoto').src = p.image; $('#modalPhoto').alt = p.name + ' məhsul növünü göstərən nümunə foto'; $('#modalCategory').textContent=categoryName(p.cat); $('#modalName').textContent=p.name; $('#modalDescription').textContent=p.description; $('#modalPrice').textContent=fmt(p.price); $('#modalAlbum').value=''; $('#modalLink').value=''; $('#qtyValue').textContent=1; const photoKey=Object.keys(photos).find(k=>photos[k]===p.image); if(photoKey) $('#modalPhotoSource').href=photoSources[photoKey]; resetAlbumPicker(p.id); const en=document.documentElement.lang==='en',note=$('#modalPriceNote'); note.hidden=!(p.id==='cd'||p.was); note.textContent=p.id==='cd'?(en?'Offer: 10 or more pieces cost 10 AZN each.':'Kampaniya: 10 və daha çox ədəddə hər biri 10 AZN.'):p.was?(en?`Regular price ${fmt(p.was)} — you save ${fmt(p.was-p.price)}.`:`Adi qiymət ${fmt(p.was)} — qənaət ${fmt(p.was-p.price)}.`):''; openPanel('productModal'); }

// ===== Albom axtarışı (NFC CD brelok, setlər, vinil maqnit) =====
// Hər məhsul vahidi üçün neçə albom seçilə bilər (5+1 set = 6, 10-luq set = 10)
const ALBUM_SLOTS = { cd: 1, bundle: 6, cd10: 10, vinyl: 1 };
const NOTE_ONLY_PRODUCTS = ['pin'];
let chosenAlbums = [];
const albumNorm = s => String(s ?? '').toLocaleLowerCase('en').replace(/ə/g,'e').replace(/ı/g,'i').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const albumIndex = (typeof ALBUM_CATALOG !== 'undefined' ? ALBUM_CATALOG : []).map(([artist,title,year]) => ({artist,title,year,key:albumNorm(artist+' '+title),tkey:albumNorm(title),akey:albumNorm(artist)}));
let albumMatches = [], albumActive = -1;
function searchAlbums(q) {
  const tokens = albumNorm(q).split(' ').filter(Boolean);
  if (!tokens.length) return [];
  return albumIndex.filter(a => tokens.every(t => a.key.includes(t)))
    .map(a => ({a, score: (a.tkey.startsWith(tokens[0]) ? 3 : 0) + (a.akey.startsWith(tokens[0]) ? 2 : 0) + (a.key.startsWith(tokens.join(' ')) ? 2 : 0)}))
    .sort((x,y) => y.score - x.score || x.a.year - y.a.year).slice(0, 8).map(x => x.a);
}
function albumLabel(a) { return `${a.artist} — ${a.title}`; }
function renderAlbumResults() {
  const q = $('#albumSearch').value.trim(), box = $('#albumResults');
  if (!q) { box.hidden = true; $('#albumSearch').setAttribute('aria-expanded','false'); return; }
  albumMatches = searchAlbums(q); albumActive = albumMatches.length ? 0 : -1;
  const en = document.documentElement.lang === 'en';
  const rows = albumMatches.map((a,i) => `<button type="button" role="option" class="album-opt ${i===albumActive?'active':''}" data-album="${i}"><strong>${clean(a.title)}</strong><small>${clean(a.artist)} · ${a.year}</small></button>`);
  const miss = albumMatches.length ? '' : `<div class="album-empty">${en?'Not in our catalog.':'Kataloqda tapılmadı.'}</div>`;
  const custom = `<button type="button" role="option" class="album-opt album-custom" data-album-custom="1"><strong>✎ ${en?'Use my own':'Öz albomumu əlavə et'}: “${clean(q)}”</strong><small>${en?'We will make it for any album':'İstənilən albom üçün hazırlayırıq'}</small></button>`;
  box.innerHTML = rows.join('') + miss + custom; box.hidden = false;
  $('#albumSearch').setAttribute('aria-expanded','true');
}
function slotCount() { return currentProduct ? (ALBUM_SLOTS[currentProduct.id] || 0) * currentQty : 0; }
function renderChosen() {
  const max = slotCount(), en = document.documentElement.lang === 'en';
  $('#albumChosen').innerHTML = chosenAlbums.map((a, i) => `<li><span>${max > 1 ? `<b>${i + 1}</b>` : ''}${clean(a)}</span><button type="button" data-rm-album="${i}" aria-label="${en ? 'Remove' : 'Sil'}">×</button></li>`).join('');
  $('#albumChosen').hidden = !chosenAlbums.length;
  $('#albumCounter').textContent = max > 1 ? (en ? `${chosenAlbums.length} / ${max} albums selected` : `${chosenAlbums.length} / ${max} albom seçildi`) : '';
  updateCdPreview(chosenAlbums[chosenAlbums.length - 1] || '');
}
function syncAlbumSlots() {
  const max = slotCount();
  if (max && chosenAlbums.length > max) chosenAlbums = chosenAlbums.slice(0, max);
  renderChosen();
  const lf = $('#linkField'); if (lf) lf.hidden = max > 1 || !!(currentProduct && NOTE_ONLY_PRODUCTS.includes(currentProduct.id));
}
function chooseAlbum(text, silent) {
  text = String(text || '').trim().slice(0, 120); if (!text) return;
  const max = slotCount(), en = document.documentElement.lang === 'en';
  if (max <= 1) chosenAlbums = [text];
  else if (chosenAlbums.length >= max) return toast(en ? `Maximum ${max} albums for this selection.` : `Bu seçim üçün maksimum ${max} albom seçmək olar.`);
  else chosenAlbums.push(text);
  $('#albumSearch').value = ''; $('#albumResults').hidden = true; $('#albumSearch').setAttribute('aria-expanded','false');
  renderChosen();
  if (!silent) toast((en ? 'Album added: ' : 'Albom əlavə edildi: ') + text);
}
function hueOf(str) { let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function updateCdPreview(text) {
  const box = $('#cdPreview'); if (!box) return;
  const en = document.documentElement.lang === 'en', t = String(text || '').trim();
  let artist = '', title = '';
  if (t) { const i = t.indexOf(' — '); if (i > 0) { artist = t.slice(0, i); title = t.slice(i + 3); } else title = t; }
  $('#cdArtist').textContent = artist || (t ? '\u00a0' : (en ? 'Artist' : 'İfaçı'));
  $('#cdTitle').textContent = title || (en ? 'Your album' : 'Sənin albomun');
  box.style.setProperty('--h', t ? hueOf(t) : 262);
}
function resetAlbumPicker(id) {
  const album = Object.hasOwn(ALBUM_SLOTS, id), note = album || NOTE_ONLY_PRODUCTS.includes(id);
  chosenAlbums = [];
  $('#cdPreview').hidden = !album; $('#albumPicker').hidden = !album; $('#noteFields').hidden = !note;
  $('#albumSearch').value = ''; $('#albumResults').hidden = true; $('#albumResults').innerHTML = '';
  syncAlbumSlots();
}
function setupAlbumPicker() {
  const input = $('#albumSearch'), box = $('#albumResults');
  $('#albumChosen').addEventListener('click', e => { const b = e.target.closest('[data-rm-album]'); if (b) { chosenAlbums.splice(+b.dataset.rmAlbum, 1); renderChosen(); } });
  input.addEventListener('input', renderAlbumResults);
  input.addEventListener('focus', renderAlbumResults);
  input.addEventListener('keydown', e => {
    if (box.hidden && e.key !== 'Enter') return;
    const opts = box.querySelectorAll('.album-opt');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!opts.length) return;
      albumActive = (albumActive + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
      opts.forEach((o,i) => o.classList.toggle('active', i === albumActive)); opts[albumActive].scrollIntoView({block:'nearest'});
    } else if (e.key === 'Enter') {
      e.preventDefault(); const q = input.value.trim(); if (!q) return;
      const opt = opts[albumActive]; if (opt && opt.dataset.album !== undefined) chooseAlbum(albumLabel(albumMatches[+opt.dataset.album])); else chooseAlbum(q);
    }
  });
  box.addEventListener('mousedown', e => e.preventDefault());
  box.addEventListener('click', e => {
    const b = e.target.closest('.album-opt'); if (!b) return;
    if (b.dataset.album !== undefined) chooseAlbum(albumLabel(albumMatches[+b.dataset.album])); else chooseAlbum(input.value.trim());
  });
  input.addEventListener('blur', () => setTimeout(() => { box.hidden = true; }, 120));
}
function deliveryAmount() { const d = $('#deliverySelect').value; return d === 'majami' ? 0 : d === 'nizami' ? 2 : d === 'other' ? 4 : null; }
function updateCheckoutTotal() { const d=deliveryAmount(); $('#checkoutTotal').textContent= d === null ? fmt(cartAmount()) + ' + çatdırılma' : fmt(cartAmount()+d); }
function checkChatPhrase(raw) {
  const text=String(raw||'').toLocaleLowerCase('az').trim().replaceAll('ə','e').replaceAll('ı','i').replaceAll('ö','o').replaceAll('ü','u').replaceAll('ş','s').replaceAll('ç','c').replaceAll('ğ','g');
  const has=(...words)=>words.some(w=>text.includes(w));
  if (has('salam','sabahiniz','hello','hi ','merhaba','selam','hey')) return 'Salam! 💜 Wavemixchain-ə xoş gəlmisən. NFC CD brelok, pin, maqnit, saat, sifariş və çatdırılma haqqında suallarını verə bilərsən.';
  if (has('tesekkur','sag ol','thanks','thank you','saol')) return 'Nə demək! 💜 Başqa sualın olsa, buradayam.';
  if (has('sifaris','sifaris et','alma','almaq','order','nece al')) return 'Sifariş üçün “Məhsullar” bölməsindən bəyəndiyin məhsulu seç, “Səbətə əlavə et” bas və sifariş formasını doldur. Telegram qoşulubsa mağaza sahibinə bildiriş gedəcək; yoxdursa sifariş demo olaraq saxlanır.';
  if (has('catdir','kargo','metro','poct','kurye','delivery')) return 'Çatdırılma 📦\n• M. Əcəmi metro çıxışı: pulsuz\n• Nizami–Dərnəgül metroları: 2 AZN\n• Digər metro stansiyaları: 4 AZN\n• Kuryer/poçt: qiymət ayrıca razılaşdırılır.';
  if (has('ne vaxt','nece gun','hazirlan','muddet','gun cek')) return 'Standart sifarişlər təxminən 3 günə hazırlanır. NFC Vinyl maqnit kimi xüsusi məhsullar üçün daha uzun müddət tələb oluna bilər.';
  if (has('nece isleyir','nfc nedir','nfc ne','telefon','spotify','link','musigi ac')) return 'NFC CD brelokun içində kiçik NFC çip olur. Uyğun telefonu breloka yaxınlaşdıranda yazılmış Spotify, YouTube və ya başqa musiqi linki açılır. 🎵 Brelokun özündən səs çıxmır.';
  if (has('5+1','5 1','endirim','kampaniya','10 eded','topdan','6 eded')) return 'NFC CD brelok kampaniyaları: 5+1 set = 65 AZN (6 ədəd). 10 ədəd NFC CD brelok üçün birinin qiyməti 10 AZN, cəmi 100 AZN-dir. Bu iki endirim birləşdirilmir.';
  if (has('ne qeder','qiymet','necey','manat','azn','cost','price','pric','kac tl','kac manat')) {
    if (has('digital','rəqəmsal','reqemsal')) return 'Smart Digital Pin-in qiyməti 30 AZN-dir.';
    if (has('pin','rozet')) return 'Pin/rozetin bir ədədinin qiyməti 1.50 AZN-dir. ✳';
    if (has('maqnit','magnet','vinyl','vinil')) return 'NFC Vinyl maqnitin qiyməti 90 AZN-dir. Xüsusi hazırlanır.';
    if (has('saat','watch','y2k')) return 'Y2K LED saatın qiyməti 25 AZN-dir.';
    if (has('set','5+1')) return 'NFC CD 5+1 setinin qiyməti 65 AZN-dir — 6 ədəd brelok.';
    if (has('brelok','cd','disk')) return 'NFC CD brelok 13 AZN-dir. 5+1 set: 65 AZN. 10 ədəd üçün: 100 AZN.';
    return 'Qiymətlər: NFC CD brelok 13 AZN · Pin 1.50 AZN · NFC Vinyl maqnit 90 AZN · Smart Digital Pin 30 AZN · Y2K saat 25 AZN · NFC CD 5+1 set 65 AZN. Hansı məhsulla maraqlanırsan?';
  }
  if (has('digital','reqemsal')) return 'Smart Digital Pin 30 AZN-dir. Bu, şəkil və GIF nümayiş etdirən kiçik ekranlı elektron rozet tipidir. Konkret modelin imkanları sifariş zamanı dəqiqləşdirilir.';
  if (has('pin','rozet')) return 'Pin/rozet 1.50 AZN-dir. Musiqi mövzulu dizaynları “Pin və rozetlər” kateqoriyasında seçə bilərsən.';
  if (has('maqnit','magnet','vinyl','vinil')) return 'NFC Vinyl maqnit 90 AZN-dir. Fərdi dizaynla hazırlanır. Hansı albomu istəyirsən?';
  if (has('saat','watch','y2k')) return 'Y2K LED saat 25 AZN-dir. Məhsullara baxaraq səbətə əlavə edə bilərsən.';
  if (has('brelok','cd','disk','albom','duman','manga','billie','rock','metallica')) return 'İstədiyin alboma uyğun NFC CD brelok sifariş edə bilərsən! 💿 Qiyməti 13 AZN-dir. Albomun adını və musiqi linkini sifarişdə qeyd et.';
  if (has('kart','odenis','pul','pay','cash')) return 'Ödəniş nağd və ya karta ola bilər. Bu demo saytda real onlayn ödəniş alınmır.';
  if (has('dress','dres','geyim','paltar','koynek','ayaqqabi','clothes','outfit','kostyum')) return 'Wavemixchain geyim satmır, amma aksesuarla kombin üçün kömək edə bilərəm: qaranlıq və sadə geyimlərə pin, NFC CD brelok və ya Y2K saat yaxşı yaraşır. 🖤 Tam AI cavabları üçün Gemini açarı qoşulmalıdır.';
  if (/(^|\s)ig(\s|$)/.test(text) || has('insta','instagram','elaqe','unvan','harada','location')) return 'Wavemixchain-in Instagram səhifəsi: instagram.com/wavemixchain — sualların və xüsusi sifarişlər üçün oraya yaza bilərsən. Çatdırılma üçün M. Əcəmi metro çıxışı da mövcuddur.';
  if (has('unvan','harada','location','elaqe','instagram')) return 'Wavemixchain ilə Instagram üzərindən əlaqə yarada bilərsən. Çatdırılma üçün M. Əcəmi metro çıxışı da mövcuddur.';
  return 'Bu sual üçün hazırda tam AI cavabı əlçatan deyil. 💜 Məhsullar, qiymətlər, NFC, çatdırılma və fərdi sifarişlər barədə kömək edə bilərəm; başqa suallar üçün Instagram-da (instagram.com/wavemixchain) yaza bilərsən.';
}
const HISTORY_KEY='wave_chat_v2';
// Konfiqurasiyadan asılı olaraq demo və Telegram bildiriş rejimləri.
let telegramOrdersActive=false;
async function checkStoreStatus(){if(location.protocol==='file:')return;try{const r=await fetch('/api/status');if(r.ok){const data=await r.json();telegramOrdersActive=!!data.telegramNotifications;}}catch{}}

let chatHistory=storage.get(HISTORY_KEY,[]);
if(!Array.isArray(chatHistory)) chatHistory=[];
if(chatHistory.length===0) chatHistory=[{role:'bot',text:'Salam, musiqisevər! 👋 Mən Wave AI. Sənə məhsul seçməkdə, qiymət və çatdırılma suallarında kömək edə bilərəm. Nə axtarırsan?'}];
function renderMessages(){ const box=$('#chatMessages'); box.innerHTML=''; chatHistory.slice(-30).forEach(item=>{const div=document.createElement('div');div.className='bubble '+(item.role==='user'?'user':'bot'); if(item.role==='bot'){const head=document.createElement('span');head.className='bubble-label';head.textContent='✳ WAVE AI';div.append(head)}const msg=document.createElement('span');msg.textContent=item.text;div.append(msg);box.append(div)}); box.scrollTop=box.scrollHeight; }
function addMessage(role,text) { chatHistory.push({role,text}); chatHistory=chatHistory.slice(-50);storage.set(HISTORY_KEY,chatHistory);renderMessages(); }
async function askAI(q) {
  if(location.protocol==='file:') return {reply:checkChatPhrase(q), mode:'demo'};
  try {
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),30000);
    const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,language:document.documentElement.lang,history:chatHistory.slice(0,-2).slice(-10)}),signal:controller.signal});
    clearTimeout(timeout);
    if(!res.ok) throw new Error('server error');
    const data=await res.json();
    if(typeof data.reply!=='string'||!data.reply) throw new Error('empty');
    return data;
  } catch { return {reply:checkChatPhrase(q),mode:'demo'}; }
}
async function submitChat(q){const text=String(q||'').trim();if(!text)return; addMessage('user',text);$('#chatInput').value='';const typing='Yazır...';addMessage('bot',typing);$('#chatForm button').disabled=true;const data=await askAI(text);chatHistory.pop();chatHistory.push({role:'bot',text:data.reply.slice(0,2500)});storage.set(HISTORY_KEY,chatHistory);renderMessages();$('#aiStatus').textContent=data.mode==='gemini'?'Gemini ilə cavab verir':'Mağaza köməkçisi · demo';$('#chatForm button').disabled=false;$('#chatInput').focus(); }
function toggleChat(force) { const el=$('#chatPanel');const open=force===undefined?!el.classList.contains('open'):force;el.classList.toggle('open',open);el.setAttribute('aria-hidden',String(!open));if(open){renderMessages();setTimeout(()=>$('#chatInput').focus(),100)} }
function renderOrders(){const orders=storage.get('wave_orders_v2',[]);$('#ordersList').innerHTML=orders.length?orders.map(o=>`<div class="admin-order"><strong>#${clean(o.id)} — ${clean(o.name)}</strong><span>${clean(o.date)} · ${clean(o.phone)}</span><span>${clean(o.items.map(i=>productById(i.id)?.name + ' × ' + i.qty).join(', '))}</span><strong>${clean(o.total)} · Status: ${o.telegramSent?'Telegram-a bildirildi / Təsdiq gözləyir':'Demo / Təsdiq gözləyir'}</strong></div>`).join(''):'<p>Hələ sifariş yoxdur.</p>';}
function setupEvents(){
  void checkStoreStatus();
  setupAlbumPicker();
  document.addEventListener('keydown',e=>{
    if(e.key!=='Tab')return;
    const open=document.querySelector('.drawer.open,.modal.open');if(!open)return;
    const f=[...open.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea')].filter(x=>x.offsetParent!==null);
    if(!f.length)return;const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
  addEventListener('scroll',()=>$('.header').classList.toggle('scrolled',scrollY>8),{passive:true});
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const els=document.querySelectorAll('.section-heading,.categories-grid,.why-card,.editorial,.about-banner,.faq-grid,.shop-toolbar');
    const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
    els.forEach(el=>{el.classList.add('reveal');io.observe(el)});
  }
  $('#categoriesGrid').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b)setFilter(b.dataset.cat)});
  $('#filterChips').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;renderFilters();renderProducts()}});
  $('#productsGrid').addEventListener('click',e=>{const quick=e.target.closest('[data-quick]');if(quick){if(Object.hasOwn(ALBUM_SLOTS,quick.dataset.quick)){openProduct(quick.dataset.quick);return}addCart(quick.dataset.quick);return}const el=e.target.closest('[data-product]');if(el){openProduct(el.dataset.product);return}const photo=e.target.closest('.product-image');if(photo){const btn=photo.parentElement.querySelector('[data-product]');if(btn)openProduct(btn.dataset.product)}});
  $('#productSearch').addEventListener('input',e=>{search=e.target.value.trim();renderProducts()});
  $('#sortSelect').addEventListener('change',e=>{sort=e.target.value;renderProducts()});
  $('#showAllLink').addEventListener('click',()=>{filter='all';renderFilters();renderProducts()});
  $('#searchToggle').addEventListener('click',()=>{$('#shop').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#productSearch').focus(),450)});
  $('#menuToggle').addEventListener('click',()=>$('#mobileNav').classList.toggle('open'));
  $('#mobileNav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>$('#mobileNav').classList.remove('open')));
  $('#cartToggle').addEventListener('click',()=>openPanel('cartDrawer'));
  $('#shade').addEventListener('click',closeAll);
  document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeAll));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();toggleChat(false)}});
  $('#qtyDown').addEventListener('click',()=>{$('#qtyValue').textContent=currentQty=Math.max(1,currentQty-1)});
  $('#qtyUp').addEventListener('click',()=>{$('#qtyValue').textContent=currentQty=Math.min(100,currentQty+1)});
  ['#qtyDown','#qtyUp'].forEach(sel=>$(sel).addEventListener('click',syncAlbumSlots));
  $('#addToCartBtn').addEventListener('click',()=>{if(!currentProduct)return;const pend=$('#albumSearch').value.trim();if(pend&&slotCount())chooseAlbum(pend,true);const link=slotCount()>1||NOTE_ONLY_PRODUCTS.includes(currentProduct.id)?'':$('#modalLink').value.trim();if(link){try{const url=new URL(link);if(!['https:','http:'].includes(url.protocol))throw new Error()}catch{return toast('Düzgün URL daxil et.')}}addCart(currentProduct.id,currentQty,$('#noteFields').hidden?'':$('#modalAlbum').value.trim(),link,chosenAlbums.slice(0,slotCount()));openPanel('cartDrawer')});
  $('#cartItems').addEventListener('click',e=>{
    const rm=e.target.closest('[data-remove]');if(rm)return removeCart(+rm.dataset.remove);
    const inc=e.target.closest('[data-inc]'),dec=e.target.closest('[data-dec]');
    const step=(i,d)=>{const it=cart[i];if(!it)return;it.qty=Math.min(100,Math.max(1,it.qty+d));saveCart()};
    if(inc)return step(+inc.dataset.inc,1);if(dec)return step(+dec.dataset.dec,-1);
    if(e.target.closest('[data-empty-shop]')){closeAll();document.querySelector('#shop').scrollIntoView({behavior:'smooth'})}
  });
  $('#checkoutBtn').addEventListener('click',()=>{if(!cart.length)return toast('Əvvəl səbətə məhsul əlavə et.');updateCheckoutTotal();openPanel('checkoutModal')});
  // Pictures stay in the browser until they are sent, one by one, as original file bytes.
  const MAX_PHOTOS=5, MAX_PHOTO_BYTES=20*1024*1024;
  let objectURLs=[];
  const showSelectedImages=()=>{
    objectURLs.forEach(u=>URL.revokeObjectURL(u));objectURLs=[];
    const images=Array.from($('#customerImage').files||[]);
    $('#imageSelectionInfo').textContent=images.length+' / 5 '+(document.documentElement.lang==='en'?'images selected':'şəkil seçildi');
    $('#customerImagesPreview').innerHTML='';
    images.forEach((f,i)=>{
      const url=URL.createObjectURL(f);objectURLs.push(url);
      const item=document.createElement('div');item.className='upload-thumb';
      const im=document.createElement('img');im.src=url;im.alt=f.name;
      const name=document.createElement('small');name.textContent=f.name+' ('+(f.size/1048576).toFixed(1)+' MB)';
      const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Remove '+f.name);
      remove.addEventListener('click',()=>{
        const dt=new DataTransfer();Array.from($('#customerImage').files).filter((_,j)=>j!==i).forEach(x=>dt.items.add(x));
        $('#customerImage').files=dt.files;showSelectedImages();
      });
      item.append(im,name,remove);$('#customerImagesPreview').append(item);
    });
  };
  $('#customerImage').addEventListener('change', e=>{
    const files=Array.from(e.target.files||[]);
    if(files.length>MAX_PHOTOS||files.some(f=>f.size>MAX_PHOTO_BYTES||!['image/jpeg','image/png','image/webp'].includes(f.type))){
      e.target.value='';showSelectedImages();
      return toast(document.documentElement.lang==='en'?'Select up to 5 JPG/PNG/WEBP images, maximum 20 MB each.':'5-ə qədər JPG/PNG/WEBP şəkli seç; hər biri maksimum 20 MB.');
    }
    showSelectedImages();
  });
  let retryState=null;
  async function uploadPendingImages(state){
    if(!state||!state.uploadToken)return {uploaded:0,expected:0};
    while(state.uploaded<state.files.length){
      const f=state.files[state.uploaded];
      const message=(document.documentElement.lang==='en'?`Sending image ${state.uploaded+1} of ${state.files.length}...`:`Şəkil ${state.uploaded+1}/${state.files.length} göndərilir...`);
      $('#checkoutUploadStatus').textContent=message;$('#checkoutUploadStatus').hidden=false;
      const res=await fetch('/api/order-image/'+encodeURIComponent(state.id),{
        method:'POST',headers:{'Content-Type':f.type,'x-upload-token':state.uploadToken,'x-file-name':encodeURIComponent(f.name)},body:f
      });
      const data=await res.json().catch(()=>({}));
      if(!res.ok)throw Error(data.error||'Şəkil Telegram-a göndərilmədi.');
      state.uploaded=data.uploaded;
    }
    $('#checkoutUploadStatus').hidden=true;
    return {uploaded:state.uploaded,expected:state.files.length};
  }
  $('#retryImages').addEventListener('click',async ()=>{
    if(!retryState)return;
    const btn=$('#retryImages');btn.disabled=true;
    try{
      await uploadPendingImages(retryState);btn.hidden=true;retryState=null;
      $('#successText').textContent+=document.documentElement.lang==='en'?' All design photos delivered successfully.':' Bütün dizayn şəkilləri Telegram-a çatdı.';
    }catch(err){toast(err.message);}
    finally{btn.disabled=false;$('#checkoutUploadStatus').hidden=true;}
  });
  $('#deliverySelect').addEventListener('change',updateCheckoutTotal);
  $('#checkoutForm').addEventListener('submit',async e=>{
    e.preventDefault();if(!cart.length)return toast(document.documentElement.lang==='en'?'Cart is empty.':'Səbətin boşdur.');
    const en=document.documentElement.lang==='en';
    const name=$('#customerName').value.trim(),phone=$('#customerPhone').value.trim();
    if(name.length<2||phone.replace(/\D/g,'').length<8)return toast(en?'Enter a valid name and phone number.':'Adı və telefon nömrəsini düzgün daxil et.');
    const files=Array.from($('#customerImage').files||[]);
    if(files.length>5||files.some(f=>f.size>20*1024*1024||!['image/jpeg','image/png','image/webp'].includes(f.type)))return toast(en?'Maximum 5 images, each up to 20 MB.':'Maksimum 5 şəkil, hər biri 20 MB.');
    const form=$('#checkoutForm'),btn=form.querySelector('button[type=submit]');
    btn.disabled=true;btn.textContent=en?'Submitting order...':'Sifariş göndərilir...';
    const body={name,phone,delivery:$('#deliverySelect').value,note:$('#customerNote').value.trim(),items:structuredClone(cart),imageCount:files.length};
    let id,total;
    try{
      if(location.protocol==='file:')throw Error(en?'Open the website at http://localhost:3000 to send real orders.':'Real sifariş üçün saytı http://localhost:3000 ünvanından aç.');
      const response=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw Error(result.error||(en?'Order could not be submitted.':'Sifariş göndərilmədi.'));
      id=result.id;total=result.total;
      // The order notification is already delivered. File failures must not duplicate the order.
      const orders=storage.get('wave_orders_v2',[]);
      orders.unshift({...body,id,total,telegramSent:true,date:new Date().toLocaleString('az-AZ'),photoNames:files.map(f=>f.name)});
      storage.set('wave_orders_v2',orders.slice(0,50));cart=[];saveCart();
      const state={id,uploadToken:result.uploadToken,files,uploaded:0};
      let imagesOk=true,imagesError='';
      if(files.length){try{await uploadPendingImages(state);}catch(ex){imagesOk=false;imagesError=ex.message;retryState=state;}}
      $('#retryImages').hidden=imagesOk;
      $('#successText').textContent=en
        ?`Order ${id}. Total: ${total}. Telegram notified; awaiting owner approval.${files.length?(imagesOk?' All '+files.length+' original photos delivered.':' '+(state.uploaded)+'/'+files.length+' photos delivered; please retry the rest.'):''}`
        :`Sifariş kodun ${id}. Yekun: ${total}. Telegram bildirişi göndərildi; sahibin təsdiqi gözlənilir.${files.length?(imagesOk?' '+files.length+' şəkil orijinal keyfiyyətdə çatdı.':' '+state.uploaded+'/'+files.length+' şəkil çatdı; qalanlarını yenidən göndər.'):''}`;
      if(imagesOk){form.reset();showSelectedImages();}
      $('#checkoutUploadStatus').hidden=true;openPanel('successModal');
      if(!imagesOk)toast(imagesError);
    }catch(err){toast(err.message||'Xəta yarandı.');}
    finally{btn.disabled=false;btn.innerHTML=en?'Submit order <span>↗</span>':'Sifarişi göndər <span>↗</span>';}
  });
  $('#ordersToggle').addEventListener('click',()=>{renderOrders();openPanel('ordersModal')});
  $('#heroChat').addEventListener('click',()=>toggleChat(true));$('#aboutChat').addEventListener('click',()=>toggleChat(true));$('#chatToggle').addEventListener('click',()=>toggleChat());$('#chatClose').addEventListener('click',()=>toggleChat(false));
  $('#chatSuggestions').addEventListener('click',e=>{const b=e.target.closest('[data-prompt]');if(b)submitChat(b.dataset.prompt)});
  $('#chatForm').addEventListener('submit',e=>{e.preventDefault();const q=$('#chatInput').value.trim();if(q)submitChat(q)});
}
renderCategories();renderFilters();renderProducts();renderCart();renderMessages();setupEvents();