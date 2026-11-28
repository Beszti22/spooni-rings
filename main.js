/**
 * Spooni Rings — Interactive Core Experience
 * Besztweb Client Demonstration Architecture
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Translations
  if (window.I18N) {
    window.I18N.applyTranslations();

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        window.I18N.setLanguage(lang);
        renderCart();
      });
    });
  }

  // 2. Sticky Header Scroll Effect
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }, { passive: true });

  // 3. Mobile Navigation Drawer
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navDrawer = document.querySelector('.mobile-nav-drawer');

  function toggleMobileNav(forceState) {
    const isOpening = forceState !== undefined ? forceState : !document.body.classList.contains('nav-open');
    if (isOpening) {
      document.body.classList.add('nav-open');
      mobileToggle?.setAttribute('aria-expanded', 'true');
    } else {
      document.body.classList.remove('nav-open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    }
  }

  mobileToggle?.addEventListener('click', () => toggleMobileNav());

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileNav(false));
  });

  // Close on Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('nav-open')) toggleMobileNav(false);
      closeAllModals();
      closeCart();
    }
  });

  // 4. Products Data & Filtering (Authentic Pieces Crafted by Szabó Ráhel / @spooni_rings)
  const products = [
    {
      id: 'spooni-pikszis-03',
      name: 'Pikszis Szignatúra No. 03',
      nameEn: 'Pikszis Signature No. 03',
      category: 'baroque',
      era: 'Antik monarchiabeli teáskanál',
      eraEn: 'Antique Monarchy Teaspoon',
      metal: 'Ezüstözött antik alpaka',
      metalEn: 'Silver-plated antique alpaca',
      size: '52 – 55 (Állítható)',
      sizeEn: '52 – 55 (Adjustable)',
      price: 11900,
      image: 'assets/images/product-real-3.webp',
      badge: 'Virális Kedvenc • 31k+ nézettség',
      badgeEn: 'Viral Favorite • 31k+ views',
      store: 'Hunky Punky-ban felpróbálható',
      storeEn: 'Try on at Hunky Punky',
      desc: 'A TikTokon több mint 31.000 megtekintést elért szignatúra gyűrűnk: dúsan hajlított indamintás szár, tükörpolírozott peremmel.',
      descEn: 'Our signature design with 31,000+ TikTok views: gracefully coiled filigree handle with mirror-polished edges.'
    },
    {
      id: 'spooni-manyi-02',
      name: 'MANYI Spirál No. 02',
      nameEn: 'MANYI Spiral No. 02',
      category: 'floral',
      era: '1920-as évek • Bécsi stílus',
      eraEn: '1920s • Viennese Style',
      metal: '800-as finomságú antik ezüst',
      metalEn: '800 Fine Antique Silver',
      size: '50 – 53 (Állítható)',
      sizeEn: '50 – 53 (Adjustable)',
      price: 12900,
      image: 'assets/images/product-real-2.webp',
      badge: '1 of 1 • Kézműves',
      badgeEn: '1 of 1 • Handcrafted',
      store: 'Hunky Punky-ban készleten',
      storeEn: 'In stock at Hunky Punky',
      desc: 'A MANYI kulturális műhely vásárán bemutatott egyedi virágmotívumos darab, finom szecessziós hajlítással.',
      descEn: 'Exhibited at the MANYI arts market: unique floral motif ring with hand-forged Art Nouveau curves.'
    },
    {
      id: 'spooni-hellopiac-01',
      name: 'Hellópiac Cirádás No. 01',
      nameEn: 'Hellópiac Filigree No. 01',
      category: 'baroque',
      era: '1910-es évek • Szecesszió',
      eraEn: '1910s • Art Nouveau',
      metal: 'Ezüstözött alpaka',
      metalEn: 'Silver-plated alpaca',
      size: '54 – 56 (Állítható)',
      sizeEn: '54 – 56 (Adjustable)',
      price: 10900,
      image: 'assets/images/product-real-1.webp',
      badge: 'Vásári Darab • 1 of 1',
      badgeEn: 'Market Drop • 1 of 1',
      store: 'Hunky Punky-ban készleten',
      storeEn: 'In stock at Hunky Punky',
      desc: 'A Hellópiac és Green Market hétvégén debütált gazdagon vésett barokk és szecessziós indás kanálvég.',
      descEn: 'Debuted at Hellópiac & Green Market weekends: richly engraved baroque and nouveau swirls.'
    },
    {
      id: 'spooni-hellopiac-04',
      name: 'Barokk Rózsa No. 04',
      nameEn: 'Baroque Rose No. 04',
      category: 'baroque',
      era: 'Antik desszertkészlet szárból',
      eraEn: 'Antique dessert spoon handle',
      metal: 'Ezüstözött antik ötvözet',
      metalEn: 'Silver-plated antique alloy',
      size: '56',
      sizeEn: '56',
      price: 11500,
      image: 'assets/images/product-real-4.webp',
      badge: '1 of 1 • Unikális',
      badgeEn: '1 of 1 • Unique',
      store: 'Hunky Punky-ban készleten',
      storeEn: 'In stock at Hunky Punky',
      desc: 'Karakteres, plasztikus rózsabimbó díszítés a hajlítás csúcsán, kényelmes ujjra simuló profil.',
      descEn: 'Sculptural rosebud ornament crowned at the bend with a snug, comfortable daily fit.'
    },
    {
      id: 'spooni-artdeco-05',
      name: 'Art Deco Vonalas No. 05',
      nameEn: 'Art Deco Lines No. 05',
      category: 'deco',
      era: '1930-as évek • Geometria',
      eraEn: '1930s • Geometry',
      metal: '800-as fémjelzett ezüst',
      metalEn: '800 Hallmarked Silver',
      size: '58 (Unisex)',
      sizeEn: '58 (Unisex)',
      price: 13500,
      image: 'assets/images/product-real-5.webp',
      badge: '1 of 1 • Ritkaság',
      badgeEn: '1 of 1 • Rare Piece',
      store: 'Hunky Punky-ban készleten',
      storeEn: 'In stock at Hunky Punky',
      desc: 'Letisztult, geometrikus barázdák egy antik ezüstkanál szárából, unisex viseletre tervezve.',
      descEn: 'Clean geometric fluting from a vintage silver spoon handle, designed for unisex styling.'
    },
    {
      id: 'spooni-classic-06',
      name: 'Eredeti Spooni Classic No. 06',
      nameEn: 'Original Spooni Classic No. 06',
      category: 'minimal',
      era: 'Eredeti szignatúra darab',
      eraEn: 'Original signature piece',
      metal: 'Tükörpolírozott alpaka',
      metalEn: 'Mirror-polished alpaca',
      size: '52 – 55 (Állítható)',
      sizeEn: '52 – 55 (Adjustable)',
      price: 9900,
      image: 'assets/images/product-real-6.webp',
      badge: 'Klasszikus Ív',
      badgeEn: 'Classic Curve',
      store: 'Hunky Punky-ban készleten',
      storeEn: 'In stock at Hunky Punky',
      desc: 'A Spooni Rings legelső szériájának formája: az eredeti kanálív tiszta formája, lágy csiszolással.',
      descEn: 'The silhouette of Spooni Rings very first release: preserving the spoon bowl transition curve.'
    }
  ];

  const productsGrid = document.querySelector('.products-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function renderProducts(filter = 'all') {
    if (!productsGrid) return;
    const isEn = window.I18N?.currentLang === 'en';
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    productsGrid.innerHTML = filtered.map(p => `
      <article class="product-card" data-id="${p.id}" data-category="${p.category}">
        <div class="product-media">
          <img src="${p.image}" alt="${isEn ? p.nameEn : p.name}" width="600" height="600" loading="lazy" decoding="async">
          <div class="product-badge-group">
            <span class="badge badge-gold">${isEn ? p.badgeEn : p.badge}</span>
            <span class="badge badge-store">${isEn ? p.storeEn : p.store}</span>
          </div>
        </div>
        <div class="product-content">
          <div class="product-meta-row">
            <span>${isEn ? p.eraEn : p.era}</span>
            <span>${isEn ? p.metalEn : p.metal}</span>
          </div>
          <h3 class="product-name">${isEn ? p.nameEn : p.name}</h3>
          <p class="product-desc">${isEn ? p.descEn : p.desc}</p>
          <div class="product-specs">
            <span class="spec-pill">EU: ${isEn ? p.sizeEn : p.size}</span>
          </div>
          <div class="product-footer">
            <span class="product-price">${p.price.toLocaleString(isEn ? 'en-US' : 'hu-HU')} Ft</span>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-secondary btn-sm quick-view-btn" data-id="${p.id}">
                ${isEn ? 'Details' : 'Részletek'}
              </button>
              <button class="btn btn-primary btn-sm add-cart-btn" data-id="${p.id}">
                ${isEn ? 'Order Piece' : 'Megrendelem'}
              </button>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    // Attach button events
    productsGrid.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        addToCart(id);
      });
    });

    productsGrid.querySelectorAll('.quick-view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openProductModal(id);
      });
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter') || 'all';
      renderProducts(filter);
    });
  });

  renderProducts();

  // Re-render products on language change
  window.addEventListener('languageChanged', () => {
    const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';
    renderProducts(activeFilter);
  });

  // 5. Interactive Size Finder Tool
  const sizeTabs = document.querySelectorAll('.size-tab-btn');
  const sizePanes = document.querySelectorAll('.size-tab-pane');
  const screenSlider = document.getElementById('screen-ring-slider');
  const measuredCircle = document.getElementById('measured-circle');
  const screenDiameterDisplay = document.getElementById('screen-diameter-val');
  const screenEuDisplay = document.getElementById('screen-eu-val');

  const circumSlider = document.getElementById('circum-slider');
  const circumValDisplay = document.getElementById('circum-val');
  const circumEuDisplay = document.getElementById('circum-eu-val');

  // Tab switching
  sizeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sizeTabs.forEach(t => t.classList.remove('active'));
      sizePanes.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const targetPane = document.getElementById(tab.getAttribute('data-target'));
      targetPane?.classList.add('active');
    });
  });

  // Ring size calculation map (diameter in mm -> EU ring size)
  function diameterToEu(mm) {
    if (mm < 15.6) return 48;
    if (mm < 16.2) return 50;
    if (mm < 16.9) return 52;
    if (mm < 17.5) return 54;
    if (mm < 18.1) return 56;
    if (mm < 18.8) return 58;
    if (mm < 19.4) return 60;
    if (mm < 20.0) return 62;
    return 64;
  }

  function updateScreenRing(pxVal) {
    if (!measuredCircle) return;
    measuredCircle.style.width = `${pxVal}px`;
    measuredCircle.style.height = `${pxVal}px`;
    // Approximate conversion for standard display scaling (approx 3.77 px per mm at 96dpi baseline)
    const mm = (pxVal / 3.78).toFixed(1);
    const eu = diameterToEu(parseFloat(mm));
    if (screenDiameterDisplay) screenDiameterDisplay.textContent = `${mm} mm`;
    if (screenEuDisplay) screenEuDisplay.textContent = `EU ${eu}`;
  }

  screenSlider?.addEventListener('input', (e) => {
    updateScreenRing(parseFloat(e.target.value));
  });

  function updateCircumference(mmVal) {
    if (circumValDisplay) circumValDisplay.textContent = `${mmVal} mm`;
    // In EU ring sizing, circumference in mm equals the EU size directly (e.g. 52mm circ = EU 52)
    const eu = Math.round(mmVal);
    if (circumEuDisplay) circumEuDisplay.textContent = `EU ${eu}`;
  }

  circumSlider?.addEventListener('input', (e) => {
    updateCircumference(parseFloat(e.target.value));
  });

  // Init initial size values
  if (screenSlider) updateScreenRing(parseFloat(screenSlider.value));
  if (circumSlider) updateCircumference(parseFloat(circumSlider.value));

  // 6. Cart Drawer & Order Management
  let cart = [];
  const cartBackdrop = document.querySelector('.cart-drawer-backdrop');
  const cartTrigger = document.querySelector('.cart-trigger-btn');
  const cartClose = document.querySelector('.cart-close-btn');
  const cartBody = document.querySelector('.cart-body');
  const cartBadge = document.querySelector('.cart-badge');
  const cartTotalAmount = document.querySelector('.cart-total-amount');
  const cartForm = document.getElementById('checkout-form');

  function openCart() {
    cartBackdrop?.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCart();
  }

  function closeCart() {
    cartBackdrop?.classList.remove('active');
    document.body.style.overflow = '';
  }

  cartTrigger?.addEventListener('click', openCart);
  cartClose?.addEventListener('click', closeCart);
  cartBackdrop?.addEventListener('click', (e) => {
    if (e.target === cartBackdrop) closeCart();
  });

  function addToCart(productId) {
    const item = products.find(p => p.id === productId);
    if (!item) return;

    // Check if already in cart
    if (!cart.some(p => p.id === productId)) {
      cart.push({ ...item, selectedSize: item.size });
    }
    updateCartCount();
    openCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter(p => p.id !== productId);
    updateCartCount();
    renderCart();
  }

  function updateCartCount() {
    if (cartBadge) {
      cartBadge.textContent = cart.length;
      cartBadge.style.display = cart.length > 0 ? 'flex' : 'none';
    }
  }

  function getSelectedShippingCost() {
    const selectedRadio = document.querySelector('input[name="shipping"]:checked');
    if (!selectedRadio) return 0;
    return parseInt(selectedRadio.getAttribute('data-cost') || '0', 10);
  }

  function renderCart() {
    if (!cartBody) return;
    const isEn = window.I18N?.currentLang === 'en';

    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div style="text-align: center; padding: 48px 16px; color: var(--color-muted-foreground);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 16px; opacity: 0.4;">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <p>${isEn ? 'Your cart is currently empty. Choose a ring from the collection!' : 'A kosarad jelenleg üres. Válassz egy gyűrűt a kollekcióból!'}</p>
        </div>
      `;
      if (cartTotalAmount) cartTotalAmount.textContent = '0 Ft';
      if (cartForm) cartForm.style.display = 'none';
      return;
    }

    if (cartForm) cartForm.style.display = 'flex';

    let itemsTotal = cart.reduce((sum, item) => sum + item.price, 0);
    let shippingCost = getSelectedShippingCost();
    let grandTotal = itemsTotal + shippingCost;

    cartBody.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${cart.map(item => `
          <div class="cart-item-card">
            <img class="cart-item-thumb" src="${item.image}" alt="${isEn ? item.nameEn : item.name}">
            <div class="cart-item-details">
              <h4 class="cart-item-name">${isEn ? item.nameEn : item.name}</h4>
              <p class="cart-item-size">Méret: ${isEn ? item.sizeEn : item.size}</p>
              <p class="cart-item-price">${item.price.toLocaleString(isEn ? 'en-US' : 'hu-HU')} Ft</p>
            </div>
            <button class="cart-item-remove" data-id="${item.id}" aria-label="Eltávolítás">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        `).join('')}
      </div>

      <div class="shipping-options" style="margin-top: 16px;">
        <span class="form-label">${isEn ? 'Delivery & Pickup Method:' : 'Átvételi & Szállítási mód:'}</span>
        <label class="shipping-label">
          <input type="radio" name="shipping" value="hunky-punky" data-cost="0" checked>
          <span>${isEn ? 'Personal Pickup at Hunky Punky (Free • Budapest Dist. VII)' : 'Személyes átvétel a Hunky Punky-ban (Ingyenes • Bp. 7. ker)'}</span>
        </label>
        <label class="shipping-label">
          <input type="radio" name="shipping" value="foxpost" data-cost="1290">
          <span>${isEn ? 'Foxpost Locker (+1,290 Ft • 1-2 business days)' : 'Foxpost Csomagautomata (+1 290 Ft • 1-2 munkanap)'}</span>
        </label>
        <label class="shipping-label">
          <input type="radio" name="shipping" value="courier" data-cost="1990">
          <span>${isEn ? 'Doorstep Courier Delivery (+1,990 Ft)' : 'Házhozszállítás futárral (+1 990 Ft)'}</span>
        </label>
      </div>
    `;

    if (cartTotalAmount) {
      cartTotalAmount.textContent = `${grandTotal.toLocaleString(isEn ? 'en-US' : 'hu-HU')} Ft`;
    }

    // Attach remove event
    cartBody.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        removeFromCart(id);
      });
    });

    // Attach shipping recalculate
    cartBody.querySelectorAll('input[name="shipping"]').forEach(radio => {
      radio.addEventListener('change', () => {
        const sCost = getSelectedShippingCost();
        const newTotal = itemsTotal + sCost;
        if (cartTotalAmount) {
          cartTotalAmount.textContent = `${newTotal.toLocaleString(isEn ? 'en-US' : 'hu-HU')} Ft`;
        }
      });
    });
  }

  // Handle Checkout Submission (Interactive Demo Flow)
  cartForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const isEn = window.I18N?.currentLang === 'en';
    const name = document.getElementById('cart-name')?.value || '';

    cartBody.innerHTML = `
      <div style="text-align: center; padding: 48px 16px;">
        <div style="width: 56px; height: 56px; background: rgba(16, 185, 129, 0.1); border: 2px solid var(--color-success); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: var(--color-success);">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 8px;">
          ${isEn ? `Thank you, ${name}!` : `Köszönjük, ${name}!`}
        </h3>
        <p style="color: var(--color-muted-foreground); font-size: 0.9375rem; line-height: 1.6; max-width: 320px; margin: 0 auto 24px;">
          ${isEn ? 'Ráhel has received your order request and will reach out shortly to confirm size adjustments and shipping!' : 'Ráhel megkapta az egyedi gyűrűrendelésedet, és hamarosan felveszi veled a kapcsolatot az átvétel vagy szállítás pontosításához!'}
        </p>
        <button class="btn btn-secondary btn-sm cart-done-btn">${isEn ? 'Back to Collection' : 'Vissza a kollekcióhoz'}</button>
      </div>
    `;

    cartBody.querySelector('.cart-done-btn')?.addEventListener('click', () => {
      cart = [];
      updateCartCount();
      closeCart();
    });

    if (cartForm) cartForm.style.display = 'none';
    if (cartTotalAmount) cartTotalAmount.textContent = '0 Ft';
  });

  // 7. Custom Spoon ("Hozott Kanál") Modal
  const customModalBackdrop = document.getElementById('custom-modal-backdrop');
  const openCustomModalBtns = document.querySelectorAll('.open-custom-modal-btn');
  const customModalForm = document.getElementById('custom-order-form');

  openCustomModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      customModalBackdrop?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  customModalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const isEn = window.I18N?.currentLang === 'en';
    const formBox = document.querySelector('.custom-modal-content');
    if (formBox) {
      formBox.innerHTML = `
        <div style="text-align: center; padding: 40px 16px;">
          <div style="width: 56px; height: 56px; background: rgba(212, 175, 55, 0.1); border: 2px solid var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: var(--color-accent);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 8px;">
            ${isEn ? 'Custom Request Sent!' : 'Ajánlatkérés elküldve!'}
          </h3>
          <p style="color: var(--color-muted-foreground); font-size: 0.9375rem; line-height: 1.6; max-width: 360px; margin: 0 auto 24px;">
            ${isEn ? 'Thank you! Ráhel will inspect the details of your spoon and message you back within 24 hours.' : 'Köszönjük! Ráhel átnézi a kanál adatait, és 24 órán belül megírja a megvalósítási javaslatot és az árat.'}
          </p>
          <button class="btn btn-primary btn-sm close-modal-done">${isEn ? 'Close Window' : 'Ablak bezárása'}</button>
        </div>
      `;
      formBox.querySelector('.close-modal-done')?.addEventListener('click', closeAllModals);
    }
  });

  // 8. Product Detail / Quick View Modal
  const productModalBackdrop = document.getElementById('product-modal-backdrop');
  const productModalBody = document.getElementById('product-modal-body');

  function openProductModal(productId) {
    const item = products.find(p => p.id === productId);
    if (!item || !productModalBody) return;
    const isEn = window.I18N?.currentLang === 'en';

    productModalBody.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr; gap: 20px;">
        <div style="border-radius: var(--radius-lg); overflow: hidden; background: #000; aspect-ratio: 1;">
          <img src="${item.image}" alt="${isEn ? item.nameEn : item.name}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div style="display: flex; gap: 8px;">
            <span class="badge badge-gold">${isEn ? item.badgeEn : item.badge}</span>
            <span class="badge badge-store">${isEn ? item.storeEn : item.store}</span>
          </div>
          <h2 style="font-family: var(--font-display); font-size: 1.75rem; margin-top: 4px;">${isEn ? item.nameEn : item.name}</h2>
          <p style="color: var(--color-muted-foreground); font-size: 0.9375rem; line-height: 1.6;">${isEn ? item.descEn : item.desc}</p>
          <div style="background: var(--color-card-elevated); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--color-border); display: flex; flex-direction: column; gap: 6px; font-size: 0.8125rem; font-family: var(--font-mono);">
            <div><strong>${isEn ? 'Historical Era:' : 'Származási kor:'}</strong> ${isEn ? item.eraEn : item.era}</div>
            <div><strong>${isEn ? 'Metal Composition:' : 'Fémösszetétel:'}</strong> ${isEn ? item.metalEn : item.metal}</div>
            <div><strong>${isEn ? 'Ring Size (EU):' : 'Gyűrűméret (EU):'}</strong> ${isEn ? item.sizeEn : item.size}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
            <span style="font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--color-accent);">${item.price.toLocaleString(isEn ? 'en-US' : 'hu-HU')} Ft</span>
            <button class="btn btn-primary modal-add-cart-btn" data-id="${item.id}">
              ${isEn ? 'Add to Cart' : 'Kosárba rakom'}
            </button>
          </div>
        </div>
      </div>
    `;

    productModalBody.querySelector('.modal-add-cart-btn')?.addEventListener('click', () => {
      addToCart(item.id);
      closeAllModals();
    });

    productModalBackdrop?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach(modal => modal.classList.remove('active'));
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
});
