'use strict';
/* Velvet Thread — original demo store. No data leaves the browser.
   Cart / wishlist / orders (no card data) / theme / demo account (name+email only,
   NEVER password) live in localStorage. */

const PRODUCTS = [
  {id:'vt-01',name:'Aurora Wrap Dress',cat:'Dresses',price:89,old:128,rating:4.9,reviews:214,tag:'Bestseller',hue:['#e9b7c6','#8e3153','#4a1027'],shape:'dress',desc:'A fluid wrap silhouette in a soft matte finish, with a self-tie waist and a skirt that moves beautifully from desk to dinner.',sizes:['XS','S','M','L','XL'],fabric:'Viscose blend',featured:true},
  {id:'vt-02',name:'Noir Tailored Blazer',cat:'Outerwear',price:129,old:168,rating:4.8,reviews:167,tag:'New',hue:['#4a4a58','#23232e','#101018'],shape:'blazer',desc:'Sharp shoulders, a nipped waist and clean lapels. Our signature blazer is half-lined for all-season layering.',sizes:['XS','S','M','L','XL'],fabric:'Wool-touch twill',featured:true},
  {id:'vt-03',name:'Saffron Knit Sweater',cat:'Tops',price:64,old:84,rating:4.7,reviews:142,tag:'',hue:['#f0cd8e','#c98a2e','#7c4f10'],shape:'sweater',desc:'A cosy ribbed knit with dropped shoulders and a warm saffron tone that lifts every winter outfit.',sizes:['S','M','L','XL'],fabric:'Recycled yarn knit',featured:true},
  {id:'vt-04',name:'Ivory Silk-Style Blouse',cat:'Tops',price:58,old:0,rating:4.8,reviews:98,tag:'',hue:['#f6ead9','#d9bfa0','#9a7a55'],shape:'blouse',desc:'Light-catching satin with covered buttons and gentle gathers at the cuff. Tucks in or drapes out, both work.',sizes:['XS','S','M','L'],fabric:'Satin polyester',featured:false},
  {id:'vt-05',name:'Terracotta Wide-Leg Trousers',cat:'Bottoms',price:72,old:95,rating:4.6,reviews:121,tag:'Sale',hue:['#e0a184','#b45a35','#6e2f16'],shape:'trousers',desc:'High-rise, floor-skimming and endlessly versatile. A soft pleat keeps the wide leg elegant, never bulky.',sizes:['XS','S','M','L','XL'],fabric:'Crepe weave',featured:true},
  {id:'vt-06',name:'Midnight Denim Jacket',cat:'Outerwear',price:98,old:0,rating:4.9,reviews:256,tag:'Bestseller',hue:['#6d8cae','#33506e','#16283c'],shape:'jacket',desc:'Deep indigo denim with antique-brass buttons and a slightly cropped cut that pairs with everything you own.',sizes:['S','M','L','XL'],fabric:'12oz cotton denim',featured:true},
  {id:'vt-07',name:'Rosewater Midi Skirt',cat:'Bottoms',price:66,old:88,rating:4.7,reviews:87,tag:'',hue:['#f2cdd6','#c97b94','#7e3d55'],shape:'skirt',desc:'Bias-cut and swishy, in a rosewater tone that works with knits in winter and camisoles in summer.',sizes:['XS','S','M','L'],fabric:'Satin-back crepe',featured:false},
  {id:'vt-08',name:'Olive Utility Shirt',cat:'Tops',price:54,old:70,rating:4.5,reviews:76,tag:'Sale',hue:['#a9b58c','#5f703f','#2f3d1c'],shape:'shirt',desc:'Two chest pockets, roll-up sleeves and a relaxed fit. The hardest-working shirt in the collection.',sizes:['S','M','L','XL','XXL'],fabric:'Cotton poplin',featured:false},
  {id:'vt-09',name:'Velvet Evening Gown',cat:'Dresses',price:189,old:249,rating:5.0,reviews:64,tag:'Limited',hue:['#7d2a4d','#47142b','#220812'],shape:'gown',desc:'Floor-length velvet with a draped cowl back. Made in a small run for evenings that deserve drama.',sizes:['XS','S','M','L'],fabric:'Stretch velvet',featured:true},
  {id:'vt-10',name:'Sandstone Trench Coat',cat:'Outerwear',price:159,old:199,rating:4.8,reviews:133,tag:'New',hue:['#e3cdaa','#b08d5a','#6b4e28'],shape:'coat',desc:'A classic trench re-cut for today: storm flap, horn-effect buttons and a belt that actually stays tied.',sizes:['S','M','L','XL'],fabric:'Bonded cotton',featured:true},
  {id:'vt-11',name:'Pearl-Strap Heels',cat:'Shoes',price:94,old:120,rating:4.6,reviews:92,tag:'',hue:['#e8d8e2','#a97e96','#5d3d50'],shape:'heels',desc:'A walkable 55mm heel with a delicate pearl-effect strap and cushioned insole for long evenings.',sizes:['36','37','38','39','40','41'],fabric:'Vegan leather',featured:false},
  {id:'vt-12',name:'Court White Sneakers',cat:'Shoes',price:84,old:0,rating:4.8,reviews:301,tag:'Bestseller',hue:['#eef0f2','#b9c2cc','#67727f'],shape:'sneakers',desc:'Minimal court sneakers in smooth vegan leather with a gum sole. The one pair that goes with every look.',sizes:['37','38','39','40','41','42','43','44'],fabric:'Vegan leather',featured:true},
  {id:'vt-13',name:'Amber Crossbody Bag',cat:'Accessories',price:79,old:105,rating:4.7,reviews:158,tag:'Sale',hue:['#e0aa6e','#a86a2c','#5f3a12'],shape:'bag',desc:'Structured, hands-free and sized for phone, wallet and lipstick — with an adjustable strap and magnetic close.',sizes:['One Size'],fabric:'Grain vegan leather',featured:false},
  {id:'vt-14',name:'Gold Thread Scarf',cat:'Accessories',price:39,old:52,rating:4.6,reviews:71,tag:'',hue:['#f0dcae','#c99a4a','#7c5a1c'],shape:'scarf',desc:'Woven with a fine metallic thread that catches the light. Wear it looped, knotted or as a hair wrap.',sizes:['One Size'],fabric:'Modal blend',featured:false},
  {id:'vt-15',name:'Slate Pleated Dress',cat:'Dresses',price:104,old:0,rating:4.7,reviews:83,tag:'New',hue:['#9fb0c0','#54687c','#283644'],shape:'dress',desc:'Sunray pleats through the skirt and a clean high neck. Quietly striking, endlessly re-wearable.',sizes:['XS','S','M','L','XL'],fabric:'Pleated chiffon',featured:false},
  {id:'vt-16',name:'Charcoal Lounge Set',cat:'Bottoms',price:68,old:90,rating:4.8,reviews:189,tag:'',hue:['#8b8b96','#4c4c58','#24242e'],shape:'set',desc:'A matching ribbed top and wide-leg pant in charcoal. Off-duty polish you can actually relax in.',sizes:['XS','S','M','L','XL'],fabric:'Ribbed jersey',featured:false}
];

const FREE_SHIP = 75, SHIP_FEE = 6.95;
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const money = n => '$' + n.toFixed(2);
const byId = id => PRODUCTS.find(p => p.id === id);

/* ---------- storage (cart/wishlist/demo profile only — never passwords) ---------- */
function load(key, fallback){ try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch(e){ return fallback; } }
function save(key, val){ try { localStorage.setItem(key, JSON.stringify(val)); } catch(e){} }
let cart = load('vt_cart', []);            // [{id,size,qty}]
let wishlist = load('vt_wishlist', []);    // [id]
let promo = load('vt_promo', null);        // {code,pct}

/* ---------- dark / light theme (preference only, stored raw for the head script) ---------- */
function currentTheme(){ try { return localStorage.getItem('vt_theme') === 'dark' ? 'dark' : 'light'; } catch(e){ return 'light'; } }
function applyTheme(theme){
  document.documentElement.dataset.theme = theme;
  $$('.theme-toggle').forEach(btn => {
    btn.textContent = theme === 'dark' ? '☀' : '🌙';
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  });
  const settingsBtn = $('#settingsThemeBtn');
  if (settingsBtn) settingsBtn.textContent = theme === 'dark' ? '☀ Switch to Light' : '🌙 Switch to Dark';
}
function toggleTheme(){
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('vt_theme', next); } catch(e){}
  applyTheme(next);
  toast(next === 'dark' ? 'Dark theme on.' : 'Light theme on.');
}
applyTheme(currentTheme());

/* ---------- product artwork: pure inline SVG gradients + garment shapes ---------- */
function shapePath(shape){
  const paths = {
    dress:'M100 38 L122 38 L132 78 L152 168 L48 168 L68 78 Z M100 38 L100 78',
    gown:'M92 30 L108 30 L116 80 L138 186 L62 186 L84 80 Z',
    blazer:'M72 36 L100 58 L128 36 L142 52 L136 170 L64 170 L58 52 Z M100 58 L100 170',
    jacket:'M70 40 L100 54 L130 40 L146 60 L138 164 L62 164 L54 60 Z M70 96 L130 96',
    coat:'M74 34 L100 52 L126 34 L140 54 L134 182 L66 182 L60 54 Z M62 118 L138 118',
    sweater:'M76 44 L100 58 L124 44 L150 78 L132 92 L132 164 L68 164 L68 92 L50 78 Z',
    blouse:'M78 42 L100 60 L122 42 L148 72 L130 88 L130 162 L70 162 L70 88 L52 72 Z M100 60 L100 162',
    shirt:'M76 44 L100 60 L124 44 L148 74 L130 90 L130 166 L70 166 L70 90 L52 74 Z M100 60 L100 166',
    trousers:'M70 42 L130 42 L138 178 L112 178 L100 92 L88 178 L62 178 Z M70 62 L130 62',
    skirt:'M72 48 L128 48 L150 172 L50 172 Z M72 66 L128 66',
    heels:'M44 150 L96 96 L110 150 L124 150 L118 104 L150 128 L156 150 Z',
    sneakers:'M36 142 L36 118 L84 104 L118 122 L160 132 L160 150 Z M36 150 L160 150',
    bag:'M58 84 L142 84 L150 172 L50 172 Z M78 84 C78 50 122 50 122 84',
    scarf:'M66 36 L106 36 L96 150 L128 176 L92 186 L66 150 Z M66 70 L102 70',
    set:'M72 40 L100 54 L128 40 L140 66 L128 78 L128 108 L72 108 L72 78 L60 66 Z M72 116 L128 116 L134 182 L108 182 L100 138 L92 182 L66 182 Z'
  };
  return paths[shape] || paths.dress;
}
let uid = 0;
function productArt(p){
  uid++;
  const g = 'g' + uid, dots = 'd' + uid;
  return '<svg viewBox="0 0 200 230" role="img" aria-label="' + p.name + ' illustration" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + p.hue[0] + '"/><stop offset=".55" stop-color="' + p.hue[1] + '"/><stop offset="1" stop-color="' + p.hue[2] + '"/></linearGradient>' +
    '<pattern id="' + dots + '" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="rgba(255,255,255,.28)"/></pattern></defs>' +
    '<rect width="200" height="230" fill="url(#' + g + ')"/><rect width="200" height="230" fill="url(#' + dots + ')"/>' +
    '<circle cx="162" cy="40" r="34" fill="rgba(255,255,255,.16)"/><circle cx="30" cy="196" r="44" fill="rgba(0,0,0,.12)"/>' +
    '<path d="' + shapePath(p.shape) + '" fill="rgba(255,255,255,.88)" stroke="rgba(255,255,255,.95)" stroke-width="3" stroke-linejoin="round"/>' +
    '<text x="100" y="214" text-anchor="middle" font-family="Georgia,serif" font-size="13" letter-spacing="3" fill="rgba(255,255,255,.92)">VELVET THREAD</text></svg>';
}
function stars(r){
  const full = Math.round(r);
  return '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
}
function productCard(p){
  const wished = wishlist.includes(p.id);
  const savePct = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  return '<article class="product-card">' +
    '<div class="product-visual" data-open="' + p.id + '" title="View ' + p.name + '">' +
      (p.tag ? '<span class="badge">' + p.tag + '</span>' : '') + productArt(p) +
      '<button type="button" class="wish-btn' + (wished ? ' active' : '') + '" data-wish="' + p.id + '" aria-label="Toggle wishlist for ' + p.name + '">' + (wished ? '♥' : '♡') + '</button>' +
    '</div>' +
    '<div class="product-body">' +
      '<span class="product-cat">' + p.cat + '</span>' +
      '<h3 class="product-name" data-open="' + p.id + '">' + p.name + '</h3>' +
      '<div class="rating">' + stars(p.rating) + ' <span>' + p.rating.toFixed(1) + ' (' + p.reviews + ')</span></div>' +
      '<div class="price-row"><span class="price">' + money(p.price) + '</span>' +
        (p.old ? '<span class="old-price">' + money(p.old) + '</span><span class="save">Save ' + savePct + '%</span>' : '') + '</div>' +
      '<div class="product-actions">' +
        '<button type="button" class="btn" data-add="' + p.id + '">Add to Cart</button>' +
        '<button type="button" class="quick-btn" data-open="' + p.id + '">Details</button>' +
      '</div>' +
    '</div></article>';
}

/* ---------- toast ---------- */
function toast(msg, isErr){
  let wrap = $('.toast-wrap');
  if (!wrap){ wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
  const t = document.createElement('div');
  t.className = 'toast' + (isErr ? ' err' : '');
  t.innerHTML = '<span class="t-icon">' + (isErr ? '!' : '✓') + '</span><span></span>';
  t.lastChild.textContent = msg;
  wrap.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 320); }, 3200);
}

/* ---------- cart ---------- */
function cartCount(){ return cart.reduce((s, i) => s + i.qty, 0); }
function cartSubtotal(){ return cart.reduce((s, i) => s + (byId(i.id) ? byId(i.id).price * i.qty : 0), 0); }
function totals(shipFee){
  const sub = cartSubtotal();
  const discount = promo ? sub * promo.pct / 100 : 0;
  const fee = shipFee != null ? shipFee : (sub === 0 || sub - discount >= FREE_SHIP ? 0 : SHIP_FEE);
  return { sub, discount, fee, total: Math.max(0, sub - discount + fee) };
}
function addToCart(id, size, qty){
  const p = byId(id); if (!p) return;
  size = size || p.sizes[Math.min(1, p.sizes.length - 1)];
  qty = qty || 1;
  const line = cart.find(i => i.id === id && i.size === size);
  if (line) line.qty = Math.min(10, line.qty + qty); else cart.push({ id, size, qty });
  save('vt_cart', cart); renderCart();
  toast(p.name + ' (Size ' + size + ') added to your cart.');
  openDrawer();
}
function setQty(idx, qty){
  if (!cart[idx]) return;
  if (qty <= 0) cart.splice(idx, 1); else cart[idx].qty = Math.min(10, qty);
  save('vt_cart', cart); renderCart(); renderSummary();
}
function renderCart(){
  const count = cartCount();
  $$('.cart-count').forEach(el => { el.textContent = count; el.style.display = count ? 'grid' : 'none'; });
  const box = $('#cartItems'); if (!box) return;
  const t = totals();
  const away = FREE_SHIP - (t.sub - t.discount);
  const shipMsg = $('#shipMsg'), shipFill = $('#shipFill');
  if (shipMsg) shipMsg.innerHTML = cart.length === 0
    ? 'Free shipping on orders over <b>' + money(FREE_SHIP) + '</b>'
    : away > 0 ? 'Add <b>' + money(away) + '</b> more for free shipping'
    : '<b>You unlocked free shipping.</b>';
  if (shipFill) shipFill.style.width = Math.min(100, (t.sub - t.discount) / FREE_SHIP * 100) + '%';
  if (!cart.length){
    box.innerHTML = '<div class="drawer-empty"><div class="big">🛍</div><h3 class="serif">Your cart is empty</h3><p>Beautiful things are waiting.</p><br><a class="btn" href="shop.html">Start Shopping</a></div>';
  } else {
    box.innerHTML = cart.map((i, idx) => {
      const p = byId(i.id); if (!p) return '';
      return '<div class="cart-item"><div class="cart-thumb">' + productArt(p) + '</div>' +
        '<div><h4>' + p.name + '</h4><div class="cart-meta">Size ' + i.size + ' · ' + p.cat + '</div>' +
        '<div class="qty-row"><button type="button" class="qty-btn" data-dec="' + idx + '" aria-label="Decrease quantity">−</button>' +
        '<span class="qty-num">' + i.qty + '</span>' +
        '<button type="button" class="qty-btn" data-inc="' + idx + '" aria-label="Increase quantity">+</button></div></div>' +
        '<div class="cart-item-right"><b>' + money(p.price * i.qty) + '</b>' +
        '<button type="button" class="remove-btn" data-remove="' + idx + '">Remove</button></div></div>';
    }).join('');
  }
  const foot = $('#cartFoot');
  if (foot){
    foot.classList.toggle('hidden', !cart.length);
    $('#ctSub').textContent = money(t.sub);
    $('#ctShip').innerHTML = t.fee === 0 ? '<span class="free">FREE</span>' : money(t.fee);
    const dRow = $('#ctDiscountRow');
    if (dRow){ dRow.classList.toggle('hidden', !t.discount); $('#ctDiscount').textContent = '−' + money(t.discount); }
    $('#ctTotal').textContent = money(t.total);
  }
}
function openDrawer(){ $('#cartDrawer')?.classList.add('show'); $('#overlay')?.classList.add('show'); document.body.style.overflow = 'hidden'; }
function closeAll(){
  $('#cartDrawer')?.classList.remove('show');
  $('#productModal')?.classList.remove('show');
  $('#overlay')?.classList.remove('show');
  $('#mainNav')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- product modal ---------- */
let modalState = { id: null, size: null, qty: 1 };
function openProduct(id){
  const p = byId(id); if (!p) return;
  modalState = { id, size: p.sizes[Math.min(1, p.sizes.length - 1)], qty: 1 };
  $('#modalVisual').innerHTML = productArt(p);
  $('#modalCat').textContent = p.cat + (p.tag ? ' · ' + p.tag : '');
  $('#modalName').textContent = p.name;
  $('#modalRating').innerHTML = stars(p.rating) + ' <span>' + p.rating.toFixed(1) + ' · ' + p.reviews + ' reviews</span>';
  $('#modalPrice').innerHTML = '<span class="price" style="font-size:1.5rem">' + money(p.price) + '</span>' +
    (p.old ? ' <span class="old-price">' + money(p.old) + '</span> <span class="save">Save ' + Math.round((1 - p.price / p.old) * 100) + '%</span>' : '');
  $('#modalDesc').textContent = p.desc;
  $('#modalFabric').textContent = p.fabric;
  $('#modalSku').textContent = p.id.toUpperCase();
  $('#modalQty').textContent = '1';
  $('#modalSizes').innerHTML = p.sizes.map(s =>
    '<button type="button" class="size-btn' + (s === modalState.size ? ' active' : '') + '" data-size="' + s + '">' + s + '</button>').join('');
  const wish = $('#modalWish');
  wish.textContent = wishlist.includes(id) ? '♥ Saved to Wishlist' : '♡ Add to Wishlist';
  $('#productModal').classList.add('show');
  $('#overlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

/* ---------- shop page ---------- */
const shopState = { cat: 'All', q: '', sort: 'featured', max: 200 };
function renderShop(){
  const grid = $('#shopGrid'); if (!grid) return;
  let list = PRODUCTS.filter(p =>
    (shopState.cat === 'All' || p.cat === shopState.cat) &&
    p.price <= shopState.max &&
    (p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase().includes(shopState.q.toLowerCase()));
  const sorters = {
    'price-low': (a, b) => a.price - b.price,
    'price-high': (a, b) => b.price - a.price,
    'rating': (a, b) => b.rating - a.rating,
    'name': (a, b) => a.name.localeCompare(b.name),
    'featured': (a, b) => (b.featured - a.featured) || (b.reviews - a.reviews)
  };
  list.sort(sorters[shopState.sort] || sorters.featured);
  grid.innerHTML = list.map(productCard).join('');
  $('#emptyState').classList.toggle('hidden', list.length > 0);
  grid.classList.toggle('hidden', list.length === 0);
  $('#resultsCount').textContent = 'Showing ' + list.length + ' of ' + PRODUCTS.length + ' products' +
    (shopState.cat !== 'All' ? ' in ' + shopState.cat : '') +
    (shopState.q ? ' matching “' + shopState.q + '”' : '');
}
function initShop(){
  if (!$('#shopGrid')) return;
  const params = new URLSearchParams(location.search);
  const cat = params.get('cat');
  if (cat && ['Dresses','Tops','Bottoms','Outerwear','Shoes','Accessories'].includes(cat)) shopState.cat = cat;
  if (params.get('q')){ shopState.q = params.get('q'); $('#searchInput').value = shopState.q; }
  $$('.pill[data-cat]').forEach(pill => {
    pill.classList.toggle('active', pill.dataset.cat === shopState.cat);
    pill.addEventListener('click', () => {
      shopState.cat = pill.dataset.cat;
      $$('.pill[data-cat]').forEach(x => x.classList.toggle('active', x === pill));
      renderShop();
    });
  });
  $('#searchInput').addEventListener('input', e => { shopState.q = e.target.value.trim(); renderShop(); });
  $('#sortSelect').addEventListener('change', e => { shopState.sort = e.target.value; renderShop(); });
  const range = $('#priceRange');
  range.addEventListener('input', () => { shopState.max = +range.value; $('#priceVal').textContent = money(+range.value); renderShop(); });
  $('#clearFilters').addEventListener('click', () => {
    shopState.cat = 'All'; shopState.q = ''; shopState.sort = 'featured'; shopState.max = 200;
    $('#searchInput').value = ''; $('#sortSelect').value = 'featured'; range.value = 200; $('#priceVal').textContent = money(200);
    $$('.pill[data-cat]').forEach(x => x.classList.toggle('active', x.dataset.cat === 'All'));
    renderShop(); toast('Filters cleared.');
  });
  renderShop();
}

/* ---------- checkout summary ---------- */
function selectedShipFee(){
  const checked = $('input[name="shipMethod"]:checked');
  if (!checked) return null;
  if (checked.value === 'express') return 14.95;
  if (checked.value === 'overnight') return 24.95;
  return null; // standard = free-over-threshold rule
}
function renderSummary(){
  const box = $('#summaryItems'); if (!box) return;
  if (!cart.length){
    box.innerHTML = '<p style="color:var(--muted)">Your cart is empty. <a class="link-btn" href="shop.html">Browse the shop</a> to add something you love.</p>';
  } else {
    box.innerHTML = cart.map(i => {
      const p = byId(i.id); if (!p) return '';
      return '<div class="summary-item"><div class="summary-thumb">' + productArt(p) + '</div>' +
        '<div><h4>' + p.name + '</h4><small>Size ' + i.size + ' × ' + i.qty + '</small></div>' +
        '<b>' + money(p.price * i.qty) + '</b></div>';
    }).join('');
  }
  const t = totals(selectedShipFee());
  $('#sumSub').textContent = money(t.sub);
  $('#sumShip').innerHTML = cart.length && t.fee === 0 ? '<span class="free">FREE</span>' : money(t.fee);
  const dRow = $('#sumDiscountRow');
  if (dRow){ dRow.classList.toggle('hidden', !t.discount); $('#sumDiscount').textContent = '−' + money(t.discount) + (promo ? ' (' + promo.code + ')' : ''); }
  $('#sumTotal').textContent = money(t.total);
  const btn = $('#placeOrderBtn');
  if (btn) btn.disabled = !cart.length;
}

/* ---------- form helpers ---------- */
function setInvalid(input, bad){
  const field = input.closest('.field');
  if (field) field.classList.toggle('invalid', bad);
  return !bad;
}
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

function initNewsletter(){
  $$('.news-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const msg = form.parentElement.querySelector('.form-msg');
      if (!emailOk(input.value)){
        if (msg){ msg.textContent = 'Please enter a valid email address.'; msg.className = 'form-msg err'; }
        input.focus(); return;
      }
      if (msg){ msg.textContent = 'Welcome to The Thread List — your 10% code is THREAD10.'; msg.className = 'form-msg ok'; }
      toast('Subscribed. Use code THREAD10 for 10% off at checkout.');
      input.value = '';
    });
  });
}

/* ---------- auth (demo only: password is validated locally, never stored/sent) ---------- */
function initAuth(){
  $$('.show-pass').forEach(btn => btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.textContent = input.type === 'password' ? 'Show' : 'Hide';
  }));
  const signup = $('#signupForm');
  if (signup){
    const pass = $('#suPassword');
    pass.addEventListener('input', () => {
      const v = pass.value;
      let score = 0;
      if (v.length >= 8) score++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
      if (/\d/.test(v)) score++;
      if (/[^A-Za-z0-9]/.test(v)) score++;
      const bar = $('#strengthBar');
      bar.style.width = (score * 25) + '%';
      bar.style.background = ['#b42318','#e07a2e','#c99a4a','#7aa63f','#16794c'][score];
      $('#strengthText').textContent = v ? 'Password strength: ' + ['Too weak','Weak','Fair','Good','Strong'][score] : 'Use 8+ characters with letters and numbers.';
    });
    signup.addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#suName'), email = $('#suEmail'), confirm = $('#suConfirm'), terms = $('#suTerms');
      let ok = true;
      ok = setInvalid(name, name.value.trim().length < 2) && ok;
      ok = setInvalid(email, !emailOk(email.value)) && ok;
      ok = setInvalid(pass, pass.value.length < 8) && ok;
      ok = setInvalid(confirm, confirm.value !== pass.value || !confirm.value) && ok;
      const alert = $('#authAlert');
      if (!terms.checked){ alert.textContent = 'Please accept the Terms & Privacy Policy to continue.'; alert.className = 'alert err show'; ok = false; }
      if (!ok){ if (terms.checked){ alert.textContent = 'Please fix the highlighted fields.'; alert.className = 'alert err show'; } return; }
      // Demo account: store ONLY name + email + join date. The password is discarded here.
      const profile = { name: name.value.trim(), email: email.value.trim().toLowerCase(), since: new Date().toISOString() };
      save('vt_account', profile);
      save('vt_session', profile);
      pass.value = ''; confirm.value = '';
      alert.textContent = 'Account created. Welcome to Velvet Thread, ' + name.value.trim().split(' ')[0] + '! Redirecting…';
      alert.className = 'alert ok show';
      toast('Demo account created — you are signed in.');
      setTimeout(() => { location.href = 'account.html'; }, 1100);
    });
  }
  const login = $('#loginForm');
  if (login){
    login.addEventListener('submit', e => {
      e.preventDefault();
      const email = $('#liEmail'), pass = $('#liPassword');
      let ok = true;
      ok = setInvalid(email, !emailOk(email.value)) && ok;
      ok = setInvalid(pass, pass.value.length < 1) && ok;
      const alert = $('#authAlert');
      if (!ok){ alert.textContent = 'Enter your email and password to continue.'; alert.className = 'alert err show'; return; }
      const account = load('vt_account', null);
      const emailVal = email.value.trim().toLowerCase();
      pass.value = ''; // discard immediately — never stored or sent
      if (account && account.email !== emailVal){
        alert.textContent = 'No demo account found for that email on this device. Create one first, or use the email you signed up with.';
        alert.className = 'alert err show'; return;
      }
      const name = account ? account.name : emailVal.split('@')[0].replace(/[._-]+/g, ' ');
      save('vt_session', { name, email: emailVal, since: account ? account.since : null });
      alert.textContent = 'Welcome back! Signing you in…';
      alert.className = 'alert ok show';
      toast('Signed in (demo).');
      setTimeout(() => { location.href = 'account.html'; }, 900);
    });
    $('#forgotLink')?.addEventListener('click', e => {
      e.preventDefault();
      const email = $('#liEmail');
      const alert = $('#authAlert');
      if (!emailOk(email.value)){
        setInvalid(email, true);
        alert.textContent = 'Enter a valid email above first, then tap “Forgot password?”.';
        alert.className = 'alert err show'; email.focus(); return;
      }
      setInvalid(email, false);
      alert.textContent = 'Demo only: a reset link would be emailed to ' + email.value.trim() + '. No email was actually sent.';
      alert.className = 'alert ok show';
      toast('Password reset link sent (demo) to ' + email.value.trim() + '.');
    });
  }
}
function renderAccountLink(){
  const session = load('vt_session', null);
  $$('.account-link').forEach(a => {
    if (session){
      a.textContent = 'Hi, ' + String(session.name || 'Member').split(' ')[0];
      a.href = 'account.html';
      a.title = 'My account — ' + session.email;
    } else {
      a.textContent = 'Sign In';
      a.href = 'login.html';
      a.title = '';
    }
    a.onclick = null;
  });
}

/* ---------- checkout ---------- */
function initCheckout(){
  const form = $('#checkoutForm'); if (!form) return;
  renderSummary();
  $$('input[name="shipMethod"]').forEach(r => r.addEventListener('change', renderSummary));
  const card = $('#ccNumber'), expiry = $('#ccExpiry'), cvc = $('#ccCvc');
  card.addEventListener('input', () => {
    const digits = card.value.replace(/\D/g, '').slice(0, 16);
    card.value = digits.replace(/(.{4})/g, '$1 ').trim();
  });
  expiry.addEventListener('input', () => {
    let d = expiry.value.replace(/\D/g, '').slice(0, 4);
    if (d.length > 2) d = d.slice(0, 2) + '/' + d.slice(2);
    expiry.value = d;
  });
  cvc.addEventListener('input', () => { cvc.value = cvc.value.replace(/\D/g, '').slice(0, 4); });
  $('#promoBtn').addEventListener('click', () => {
    const code = $('#promoInput').value.trim().toUpperCase();
    const msg = $('#promoMsg');
    if (code === 'THREAD10'){ promo = { code, pct: 10 }; save('vt_promo', promo); msg.textContent = 'THREAD10 applied — 10% off.'; msg.style.color = 'var(--ok)'; }
    else if (code === 'VELVET15'){ promo = { code, pct: 15 }; save('vt_promo', promo); msg.textContent = 'VELVET15 applied — 15% off.'; msg.style.color = 'var(--ok)'; }
    else { msg.textContent = 'That code is not valid. Try THREAD10.'; msg.style.color = 'var(--err)'; }
    renderSummary(); renderCart();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!cart.length){ toast('Your cart is empty — add something first.', true); return; }
    const req = [
      ['coFirst', v => v.trim().length >= 2], ['coLast', v => v.trim().length >= 2],
      ['coEmail', emailOk], ['coAddress', v => v.trim().length >= 6],
      ['coCity', v => v.trim().length >= 2], ['coZip', v => v.trim().length >= 3],
      ['coCountry', v => v !== ''], ['ccName', v => v.trim().length >= 2],
      ['ccNumber', v => v.replace(/\D/g, '').length === 16],
      ['ccExpiry', v => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v)],
      ['ccCvc', v => /^\d{3,4}$/.test(v)]
    ];
    let ok = true, firstBad = null;
    req.forEach(([id, test]) => {
      const input = document.getElementById(id);
      const good = setInvalid(input, !test(input.value));
      if (!good && !firstBad) firstBad = input;
      ok = good && ok;
    });
    if (!ok){
      toast('Please fix the highlighted fields.', true);
      firstBad.focus(); firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const btn = $('#placeOrderBtn');
    btn.disabled = true; btn.textContent = 'Processing demo payment…';
    const t = totals(selectedShipFee());
    const items = cartCount();
    setTimeout(() => {
      const orderNo = 'VT-' + Math.floor(100000 + Math.random() * 900000);
      const eta = new Date(Date.now() + 5 * 864e5).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
      $('#checkoutMain').classList.add('hidden');
      const success = $('#orderSuccess');
      success.classList.remove('hidden');
      $('#successOrderNo').textContent = orderNo;
      $('#successTotal').textContent = money(t.total);
      $('#successItems').textContent = items + (items === 1 ? ' item' : ' items');
      $('#successEta').textContent = eta;
      $('#successEmail').textContent = $('#coEmail').value.trim();
      // Demo order record for the account page: items/total/status only.
      // Card number, expiry and CVC are never saved, logged or sent.
      const orders = load('vt_orders', []);
      orders.push({
        orderNo, total: +t.total.toFixed(2), items, date: new Date().toISOString(),
        status: 'Confirmed (demo)',
        lines: cart.map(i => { const p = byId(i.id); return { id: i.id, name: p ? p.name : i.id, size: i.size, qty: i.qty, price: p ? p.price : 0 }; })
      });
      save('vt_orders', orders);
      cart = []; promo = null;
      save('vt_cart', cart); localStorage.removeItem('vt_promo');
      renderCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast('Order ' + orderNo + ' placed (demo).');
    }, 1100);
  });
}


/* ---------- account page (demo profile, orders, wishlist, addresses, settings) ---------- */
function demoOrders(){
  const mk = (orderNo, daysAgo, status, lines) => ({
    orderNo, status, sample: true,
    date: new Date(Date.now() - daysAgo * 864e5).toISOString(),
    items: lines.reduce((n, l) => n + l.qty, 0),
    total: +lines.reduce((n, l) => n + l.price * l.qty, 0).toFixed(2),
    lines
  });
  const line = (id, size, qty) => { const p = byId(id); return { id, name: p.name, size, qty, price: p.price }; };
  return [
    mk('VT-482913', 12, 'Delivered (demo)', [line('vt-01', 'M', 1), line('vt-14', 'One Size', 1)]),
    mk('VT-471205', 26, 'Delivered (demo)', [line('vt-12', '40', 1)])
  ];
}
function allOrders(){
  const stored = load('vt_orders', []).slice().reverse(); // newest checkout order first
  return stored.concat(demoOrders());
}
function fmtDate(iso){
  const d = new Date(iso);
  return isNaN(d) ? '' : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
function renderOrders(){
  const box = $('#ordersList'); if (!box) return;
  const orders = allOrders();
  box.innerHTML = orders.map(o => {
    const lines = (o.lines && o.lines.length)
      ? o.lines.map(l => '<div class="order-line"><span>' + l.name + ' <small>· Size ' + l.size + ' × ' + l.qty + '</small></span><b>' + money(l.price * l.qty) + '</b></div>').join('')
      : '<div class="order-line"><span>' + o.items + (o.items === 1 ? ' item' : ' items') + '</span></div>';
    const reorder = (o.lines && o.lines.length)
      ? '<button type="button" class="btn ghost" data-reorder="' + o.orderNo + '">Buy Again</button>' : '';
    return '<article class="order-card">' +
      '<div class="order-head"><div><b>Order ' + o.orderNo + '</b><small>Placed ' + fmtDate(o.date) + ' · ' + o.items + (o.items === 1 ? ' item' : ' items') + '</small></div>' +
      '<span class="status-badge' + (o.sample ? ' sample' : '') + '">' + (o.sample ? 'Sample · ' : '') + (o.status || 'Confirmed (demo)') + '</span></div>' +
      lines +
      '<div class="order-foot"><span>Total <b>' + money(o.total) + '</b></span>' + reorder + '</div></article>';
  }).join('');
  const stat = $('#statOrders'); if (stat) stat.textContent = orders.length;
}
function renderAccountWishlist(){
  const box = $('#wishlistList'); if (!box) return;
  const items = wishlist.map(byId).filter(Boolean);
  const stat = $('#statWish'); if (stat) stat.textContent = items.length;
  if (!items.length){
    box.innerHTML = '<div class="empty-state"><div class="big">♡</div><h3>Your wishlist is empty</h3>' +
      '<p>Tap the heart on any product and it will wait for you here.</p><a class="btn" href="shop.html">Browse the Shop</a></div>';
    return;
  }
  box.innerHTML = items.map(p =>
    '<div class="wish-row"><div class="wish-thumb">' + productArt(p) + '</div>' +
    '<div><span class="product-cat">' + p.cat + '</span><h4>' + p.name + '</h4>' +
    '<div class="rating">' + stars(p.rating) + ' <span>' + p.rating.toFixed(1) + '</span></div>' +
    '<div class="price-row"><span class="price">' + money(p.price) + '</span>' +
    (p.old ? '<span class="old-price">' + money(p.old) + '</span>' : '') + '</div></div>' +
    '<div class="wish-actions"><button type="button" class="btn" data-add="' + p.id + '">Add to Cart</button>' +
    '<button type="button" class="quick-btn" data-open="' + p.id + '">Details</button>' +
    '<button type="button" class="remove-btn" data-wish-remove="' + p.id + '">Remove</button></div></div>'
  ).join('');
}
function renderAddresses(){
  const box = $('#addressList'); if (!box) return;
  const list = load('vt_addresses', []);
  if (!list.length){
    box.innerHTML = '<p style="color:var(--muted)">No saved addresses yet. Add one below and it will be kept on this device for faster demo checkout.</p>';
    return;
  }
  box.innerHTML = '<div class="address-grid">' + list.map((a, i) =>
    '<div class="address-card"><span class="addr-label">' + a.label + (a.isDefault ? ' · Default' : '') + '</span>' +
    '<p><b style="color:var(--ink)">' + a.name + '</b><br>' + a.street + '<br>' + a.city + ' ' + a.zip + '<br>' + a.country + '</p>' +
    (a.isDefault ? '' : '<button type="button" class="link-btn" data-addr-default="' + i + '">Make default</button> · ') +
    '<button type="button" class="remove-btn" data-addr-remove="' + i + '">Delete</button></div>'
  ).join('') + '</div>';
}
function esc(v){ return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function initAccount(){
  if (!$('#ordersList')) return;
  const session = load('vt_session', null);
  const guest = $('#accountGuest');
  if (session){
    if (guest) guest.classList.add('hidden');
    const initials = String(session.name || 'M').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    $('#accAvatar').textContent = initials;
    $('#accName').textContent = session.name;
    $('#accEmail').textContent = session.email;
    $('#accSince').textContent = session.since ? 'Member since ' + fmtDate(session.since) : 'Demo member';
    $('#setName').value = session.name;
    $('#setEmail').value = session.email;
  } else {
    if (guest) guest.classList.remove('hidden');
    $('#accAvatar').textContent = '👤';
    $('#accName').textContent = 'Guest shopper';
    $('#accEmail').textContent = 'Sign in to see your demo profile here.';
    $('#accSince').textContent = 'Not signed in';
    const logout = $('#logoutBtn');
    if (logout){ logout.textContent = 'Sign In'; logout.addEventListener('click', () => { location.href = 'login.html'; }); }
  }
  const prefs = load('vt_prefs', { newsletter: true });
  const newsBox = $('#setNewsletter'); if (newsBox) newsBox.checked = prefs.newsletter !== false;
  const statCart = $('#statCart'); if (statCart) statCart.textContent = cartCount();
  renderOrders();
  renderAccountWishlist();
  renderAddresses();
  applyTheme(currentTheme());

  $('#settingsThemeBtn')?.addEventListener('click', toggleTheme);
  const logoutBtn = $('#logoutBtn');
  if (session && logoutBtn) logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('vt_session');
    toast('Signed out. See you soon.');
    setTimeout(() => { location.href = 'index.html'; }, 700);
  });

  $('#settingsForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#setName'), email = $('#setEmail');
    let ok = true;
    ok = setInvalid(name, name.value.trim().length < 2) && ok;
    ok = setInvalid(email, !emailOk(email.value)) && ok;
    if (!ok){ toast('Please fix the highlighted fields.', true); return; }
    const profile = { name: name.value.trim(), email: email.value.trim().toLowerCase(), since: session ? session.since : new Date().toISOString() };
    save('vt_account', profile);
    save('vt_session', profile);
    save('vt_prefs', { newsletter: $('#setNewsletter').checked });
    renderAccountLink();
    $('#accName').textContent = profile.name;
    $('#accEmail').textContent = profile.email;
    if (guest) guest.classList.add('hidden');
    toast('Settings saved on this device.');
    if (!session) setTimeout(() => location.reload(), 800); // refresh profile + logout for a new demo profile
  });

  $('#passwordForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const cur = $('#pwCurrent'), next = $('#pwNew'), confirm = $('#pwConfirm');
    let ok = true;
    ok = setInvalid(cur, cur.value.length < 1) && ok;
    ok = setInvalid(next, next.value.length < 8) && ok;
    ok = setInvalid(confirm, confirm.value !== next.value || !confirm.value) && ok;
    if (!ok){ toast('Please fix the highlighted password fields.', true); return; }
    cur.value = ''; next.value = ''; confirm.value = ''; // discarded — never stored or sent
    toast('Password updated (demo). Nothing was stored or sent.');
  });

  $('#addressForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const fields = { label: $('#addrLabel'), name: $('#addrName'), street: $('#addrStreet'),
                     city: $('#addrCity'), zip: $('#addrZip'), country: $('#addrCountry') };
    let ok = true;
    ok = setInvalid(fields.name, fields.name.value.trim().length < 2) && ok;
    ok = setInvalid(fields.street, fields.street.value.trim().length < 6) && ok;
    ok = setInvalid(fields.city, fields.city.value.trim().length < 2) && ok;
    ok = setInvalid(fields.zip, fields.zip.value.trim().length < 3) && ok;
    ok = setInvalid(fields.country, fields.country.value === '') && ok;
    if (!ok){ toast('Please fix the highlighted address fields.', true); return; }
    const list = load('vt_addresses', []);
    list.push({
      label: esc(fields.label.value.trim() || 'Home'), name: esc(fields.name.value.trim()),
      street: esc(fields.street.value.trim()), city: esc(fields.city.value.trim()),
      zip: esc(fields.zip.value.trim()), country: esc(fields.country.value),
      isDefault: list.length === 0
    });
    save('vt_addresses', list);
    e.target.reset();
    renderAddresses();
    toast('Address saved on this device.');
  });

  document.addEventListener('click', e => {
    const rm = e.target.closest('[data-addr-remove]');
    const def = e.target.closest('[data-addr-default]');
    if (rm){
      const list = load('vt_addresses', []);
      const wasDefault = list[+rm.dataset.addrRemove]?.isDefault;
      list.splice(+rm.dataset.addrRemove, 1);
      if (wasDefault && list.length) list[0].isDefault = true;
      save('vt_addresses', list); renderAddresses(); toast('Address deleted.');
    }
    if (def){
      const list = load('vt_addresses', []);
      list.forEach((a, i) => { a.isDefault = i === +def.dataset.addrDefault; });
      save('vt_addresses', list); renderAddresses(); toast('Default address updated.');
    }
  });
}

/* ---------- contact form + FAQ accordion ---------- */
function initContact(){
  const form = $('#contactForm'); if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#ctName'), email = $('#ctEmail'), topic = $('#ctTopic'), message = $('#ctMessage');
    let ok = true;
    ok = setInvalid(name, name.value.trim().length < 2) && ok;
    ok = setInvalid(email, !emailOk(email.value)) && ok;
    ok = setInvalid(topic, topic.value === '') && ok;
    ok = setInvalid(message, message.value.trim().length < 10) && ok;
    const alert = $('#contactAlert');
    if (!ok){
      alert.textContent = 'Please fix the highlighted fields — your message needs at least 10 characters.';
      alert.className = 'alert err show';
      toast('Please fix the highlighted fields.', true);
      return;
    }
    alert.textContent = 'Thank you, ' + name.value.trim().split(' ')[0] + '! Your message about “' + topic.value +
      '” was received (demo — nothing was sent). We would reply to ' + email.value.trim() + ' within one business day.';
    alert.className = 'alert ok show';
    toast('Message sent (demo). We reply within one business day.');
    form.reset();
  });
}
function initFaq(){
  const items = $$('.faq-item'); if (!items.length) return;
  items.forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const opening = !item.classList.contains('open');
      items.forEach(x => { x.classList.remove('open'); x.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
      if (opening){ item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  // Deep links like faq.html#shipping land on the group; open its first answer.
  if (location.hash){
    const group = document.querySelector(location.hash + '.faq-group');
    const first = group && group.querySelector('.faq-item');
    if (first){ first.classList.add('open'); first.querySelector('.faq-q').setAttribute('aria-expanded', 'true'); }
  }
}

/* ---------- global wiring ---------- */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme());
  $$('.theme-toggle').forEach(btn => btn.addEventListener('click', toggleTheme));
  renderAccountLink();
  renderCart();
  initShop();
  initNewsletter();
  initAuth();
  initCheckout();
  initAccount();
  initContact();
  initFaq();

  const featured = $('#featuredGrid');
  if (featured) featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 8).map(productCard).join('');
  const best = $('#bestsellerGrid');
  if (best) best.innerHTML = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 4).map(productCard).join('');

  document.addEventListener('click', e => {
    const wishRemove = e.target.closest('[data-wish-remove]');
    if (wishRemove){
      wishlist = wishlist.filter(x => x !== wishRemove.dataset.wishRemove);
      save('vt_wishlist', wishlist);
      renderAccountWishlist();
      toast('Removed from wishlist.');
      return;
    }
    const reorder = e.target.closest('[data-reorder]');
    if (reorder){
      const order = allOrders().find(o => o.orderNo === reorder.dataset.reorder);
      if (order && order.lines){
        order.lines.forEach(l => {
          const line = cart.find(i => i.id === l.id && i.size === l.size);
          if (line) line.qty = Math.min(10, line.qty + l.qty); else cart.push({ id: l.id, size: l.size, qty: l.qty });
        });
        save('vt_cart', cart); renderCart();
        toast('Order ' + order.orderNo + ' added back to your cart.');
        openDrawer();
      }
      return;
    }
    const add = e.target.closest('[data-add]');
    const open = e.target.closest('[data-open]');
    const wish = e.target.closest('[data-wish]');
    if (wish){
      e.stopPropagation();
      const id = wish.dataset.wish;
      if (wishlist.includes(id)){ wishlist = wishlist.filter(x => x !== id); toast('Removed from wishlist.'); }
      else { wishlist.push(id); toast(byId(id).name + ' saved to wishlist.'); }
      save('vt_wishlist', wishlist);
      renderAccountWishlist();
      wish.classList.toggle('active', wishlist.includes(id));
      wish.textContent = wishlist.includes(id) ? '♥' : '♡';
      return;
    }
    if (add){ addToCart(add.dataset.add); return; }
    if (open){ openProduct(open.dataset.open); return; }
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rem = e.target.closest('[data-remove]');
    if (inc) setQty(+inc.dataset.inc, cart[+inc.dataset.inc].qty + 1);
    if (dec) setQty(+dec.dataset.dec, cart[+dec.dataset.dec].qty - 1);
    if (rem){ const name = byId(cart[+rem.dataset.remove].id)?.name; setQty(+rem.dataset.remove, 0); toast((name || 'Item') + ' removed from cart.'); }
    const sizeBtn = e.target.closest('[data-size]');
    if (sizeBtn){
      modalState.size = sizeBtn.dataset.size;
      $$('#modalSizes .size-btn').forEach(b => b.classList.toggle('active', b === sizeBtn));
    }
  });

  $$('.open-cart').forEach(b => b.addEventListener('click', openDrawer));
  $('#closeDrawer')?.addEventListener('click', closeAll);
  $('#overlay')?.addEventListener('click', closeAll);
  $('#closeModal')?.addEventListener('click', closeAll);
  $('#continueShopping')?.addEventListener('click', closeAll);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  $('#burger')?.addEventListener('click', () => {
    const nav = $('#mainNav');
    const opening = !nav.classList.contains('open');
    nav.classList.toggle('open', opening);
    $('#overlay').classList.toggle('show', opening);
  });
  $$('#mainNav a').forEach(a => a.addEventListener('click', closeAll));

  $('#modalAdd')?.addEventListener('click', () => {
    const id = modalState.id, size = modalState.size, qty = modalState.qty;
    closeAll();
    addToCart(id, size, qty);
  });
  $('#modalQtyPlus')?.addEventListener('click', () => { modalState.qty = Math.min(10, modalState.qty + 1); $('#modalQty').textContent = modalState.qty; });
  $('#modalQtyMinus')?.addEventListener('click', () => { modalState.qty = Math.max(1, modalState.qty - 1); $('#modalQty').textContent = modalState.qty; });
  $('#modalWish')?.addEventListener('click', e => {
    const id = modalState.id;
    if (wishlist.includes(id)){ wishlist = wishlist.filter(x => x !== id); e.target.textContent = '♡ Add to Wishlist'; toast('Removed from wishlist.'); }
    else { wishlist.push(id); e.target.textContent = '♥ Saved to Wishlist'; toast('Saved to wishlist.'); }
    save('vt_wishlist', wishlist);
    renderAccountWishlist();
  });
});
