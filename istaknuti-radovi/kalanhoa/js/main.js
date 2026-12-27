/* ==========================================================================
   KALANHOA — Press-On Nail Atelier Interactive Storefront
   100% Pure Vanilla JavaScript (Serbian)
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Curated Press-On Nail Products Catalog (Serbian, RSD)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: "velvet-almond",
      name: "Velvet Cashmere",
      collection: "neutral",
      colLabel: "NEUTRAL LUXE",
      shape: "Badem",
      price: 2690,
      badge: "BESTSELER",
      img: "images/col-neutral.jpg",
      filter: "none",
      desc: "Topao kašmir-taupe ton u ogledalo gel završnici. Idealan za svaki dan, poslovne prilike i minimalistički luksuz."
    },
    {
      id: "petal-rose",
      name: "Petal Blush",
      collection: "rose",
      colLabel: "SOFT ROSE",
      shape: "Oval",
      price: 2790,
      badge: "NOVO",
      img: "images/col-rose.jpg",
      filter: "none",
      desc: "Nežna puderasto-ružičasta nijansa inspirisana laticama ruže. Prirodan i sofisticiran izgled za svaku priliku."
    },
    {
      id: "milky-silk",
      name: "Milky Glaze",
      collection: "milky",
      colLabel: "MILKY NUDE",
      shape: "Oval",
      price: 2590,
      badge: "BESTSELER",
      img: "images/col-milky.jpg",
      filter: "none",
      desc: "Poluprovidna mlečno-nude gel završnica sa čistim 'clean girl' bisernim odsjajem koji pristaje svakom tenu."
    },
    {
      id: "parisian-french",
      name: "Parisian Micro French",
      collection: "french",
      colLabel: "CLASSIC FRENCH",
      shape: "Badem",
      price: 2990,
      badge: "KLASIK",
      img: "images/col-french.jpg",
      filter: "none",
      desc: "Ručno iscrtan ultra-tanak beli francuski vrh preko prozračne roze baze. Bezvremenska salonska elegancija."
    },
    {
      id: "champagne-nude",
      name: "Champagne Satin",
      collection: "neutral",
      colLabel: "NEUTRAL LUXE",
      shape: "Balet",
      price: 2890,
      badge: "LIMITIRANO",
      img: "images/col-neutral.jpg",
      filter: "brightness(1.06) saturate(0.92)",
      desc: "Topla šampanjac-bež nijansa sa suptilnim satenskim odsjajem u elegantnom balerina obliku."
    },
    {
      id: "rose-quartz",
      name: "Rose Quartz Aura",
      collection: "rose",
      colLabel: "SOFT ROSE",
      shape: "Badem",
      price: 3090,
      badge: "BESTSELER",
      img: "images/col-rose.jpg",
      filter: "saturate(1.12) brightness(0.98)",
      desc: "Romantični rozi kvarc sa staklastim visokim sjajem, ručno rađen u 4 tanka gel sloja."
    },
    {
      id: "ivory-cloud",
      name: "Ivory Cloud Short",
      collection: "milky",
      colLabel: "MILKY NUDE",
      shape: "Kocka",
      price: 2490,
      badge: "SVAKI DAN",
      img: "images/col-milky.jpg",
      filter: "contrast(1.04) brightness(1.02)",
      desc: "Kratki, uredni mlečno-beli kvadratni nokti savršeni za svakodnevni rad, putovanja i nežan salonski izgled."
    },
    {
      id: "bridal-french",
      name: "Bridal Pearl French",
      collection: "french",
      colLabel: "CLASSIC FRENCH",
      shape: "Kocka",
      price: 3190,
      badge: "SVEČANO",
      img: "images/col-french.jpg",
      filter: "brightness(1.05) contrast(1.03)",
      desc: "Svečani francuski manikir sa blagim bisernim prelivom — stvoren za venčanja, mature i posebne večeri."
    }
  ];

  const SHAPES = ["Badem", "Oval", "Kocka", "Balet"];
  const LENGTHS = ["Kratki", "Srednji", "Dugi"];
  const SIZES = ["XS", "S", "M", "L", "Univerzalni (24 kom.)"];

  const REVIEWS = [
    {
      quote: "„Kalanhoa press-on nokti izgledaju potpuno prirodno — niko nije verovao da nisam bila u salonu! Nosila sam ih 12 dana bez ijednog pomeranja.“",
      author: "— JELENA M.",
      city: "Beograd"
    },
    {
      quote: "„Parisian Micro French mi je spasio pripreme za venčanje. Postavila sam ih za pet minuta i posle svadbe pažljivo sačuvala za sledeću priliku.“",
      author: "— MILICA S.",
      city: "Novi Sad"
    },
    {
      quote: "„Oduševljena sam kvalitetom gel završnice i zlatnim priborom koji stiže u kutiji. Milky Glaze je moja omiljena nijansa za svaki dan.“",
      author: "— SARA D.",
      city: "Zrenjanin"
    }
  ];

  /* ------------------------------------------------------------------------
     2. State & DOM Elements
     ------------------------------------------------------------------------ */
  const state = {
    collection: "all",
    shape: "all",
    search: "",
    cart: [],
    modalProductId: null,
    selectedShape: "Badem",
    selectedLength: "Srednji",
    selectedSize: "S",
    reviewIndex: 0
  };

  const els = {
    siteHeader: document.getElementById("siteHeader"),
    productsGrid: document.getElementById("productsGrid"),
    shopTabs: document.getElementById("shopTabs"),
    shapeSelect: document.getElementById("shapeSelect"),
    searchToggleBtn: document.getElementById("searchToggleBtn"),
    searchDrawer: document.getElementById("searchDrawer"),
    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),

    hamburgerBtn: document.getElementById("hamburgerBtn"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    mobileDrawerClose: document.getElementById("mobileDrawerClose"),
    overlayBackdrop: document.getElementById("overlayBackdrop"),

    cartDrawer: document.getElementById("cartDrawer"),
    cartCloseBtn: document.getElementById("cartCloseBtn"),
    cartBody: document.getElementById("cartBody"),
    cartFoot: document.getElementById("cartFoot"),
    cartBadge: document.getElementById("cartBadge"),
    cartDrawerCount: document.getElementById("cartDrawerCount"),
    mobileCartCount: document.getElementById("mobileCartCount"),

    productModal: document.getElementById("productModal"),
    pmImg: document.getElementById("pmImg"),
    pmCol: document.getElementById("pmCol"),
    pmTitle: document.getElementById("pmTitle"),
    pmPrice: document.getElementById("pmPrice"),
    pmDesc: document.getElementById("pmDesc"),
    pmShapes: document.getElementById("pmShapes"),
    pmLengths: document.getElementById("pmLengths"),
    pmSizes: document.getElementById("pmSizes"),
    pmAddCartBtn: document.getElementById("pmAddCartBtn"),

    sizeModal: document.getElementById("sizeModal"),
    reviewQuote: document.getElementById("reviewQuote"),
    reviewAuthor: document.getElementById("reviewAuthor"),
    reviewDots: document.getElementById("reviewDots"),
    newsletterForm: document.getElementById("newsletterForm"),
    newsletterStatus: document.getElementById("newsletterStatus"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     3. Helpers
     ------------------------------------------------------------------------ */
  function formatRsd(amount) {
    return `${Number(amount).toLocaleString("sr-RS")} RSD`;
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2800);
  }

  function syncScrollLock() {
    const locked =
      els.mobileDrawer?.classList.contains("is-open") ||
      els.cartDrawer?.classList.contains("is-open") ||
      els.productModal?.classList.contains("is-open") ||
      els.sizeModal?.classList.contains("is-open");
    document.body.classList.toggle("no-scroll", Boolean(locked));
  }

  function closeDrawers() {
    els.mobileDrawer?.classList.remove("is-open");
    els.mobileDrawer?.setAttribute("aria-hidden", "true");
    els.cartDrawer?.classList.remove("is-open");
    els.cartDrawer?.setAttribute("aria-hidden", "true");
    els.overlayBackdrop?.classList.remove("is-open");
    els.overlayBackdrop?.setAttribute("aria-hidden", "true");
    els.hamburgerBtn?.classList.remove("is-open");
    els.hamburgerBtn?.setAttribute("aria-expanded", "false");
    syncScrollLock();
  }

  function closeModals() {
    els.productModal?.classList.remove("is-open");
    els.productModal?.setAttribute("aria-hidden", "true");
    els.sizeModal?.classList.remove("is-open");
    els.sizeModal?.setAttribute("aria-hidden", "true");
    syncScrollLock();
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function scrollToSection(id) {
    const behavior = prefersReducedMotion ? "auto" : "smooth";
    if (id === "top") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const h = els.siteHeader ? els.siteHeader.getBoundingClientRect().height : 76;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - h - 8);
    window.scrollTo({ top, behavior });
  }

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 860 && els.mobileDrawer?.classList.contains("is-open")) {
        closeDrawers();
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     4. Products Grid Rendering
     ------------------------------------------------------------------------ */
  function renderProducts() {
    if (!els.productsGrid) return;
    let list = PRODUCTS;

    if (state.collection !== "all") {
      list = list.filter((p) => p.collection === state.collection);
    }
    if (state.shape !== "all") {
      list = list.filter((p) => p.shape === state.shape);
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.colLabel.toLowerCase().includes(q) ||
          p.shape.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q)
      );
    }

    if (list.length === 0) {
      els.productsGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px 10px;color:#655750;">Nema pronađenih setova za izabrane filtere.</p>`;
      return;
    }

    els.productsGrid.innerHTML = list
      .map(
        (p) => `
          <article class="prod-card">
            <div class="prod-media" data-open-prod="${p.id}">
              <img src="${p.img}" alt="${p.name} press-on nokti" style="filter:${p.filter};" loading="lazy" />
              <span class="prod-badge">${p.badge}</span>
            </div>
            <div class="prod-body">
              <span class="prod-meta">${p.colLabel} &middot; ${p.shape}</span>
              <h3 class="prod-title" data-open-prod="${p.id}">${p.name}</h3>
              <div class="prod-price">${formatRsd(p.price)} <span>/ set + pribor</span></div>
              <div class="prod-actions">
                <button class="btn-outline-dark" type="button" data-open-prod="${p.id}">IZABERI VELIČINU</button>
                <button class="btn-rose-rect" type="button" data-quick-add="${p.id}">+ KORPA</button>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  function applyCollectionFilter(col, shouldScroll = true) {
    state.collection = col || "all";
    document.querySelectorAll(".shop-tab").forEach((t) => {
      t.classList.toggle("is-active", t.getAttribute("data-col") === state.collection);
    });
    renderProducts();
    if (shouldScroll) scrollToSection("prodavnica");
  }

  /* ------------------------------------------------------------------------
     5. Quick-View Modal & Size Guide Modal
     ------------------------------------------------------------------------ */
  function renderModalPills() {
    els.pmShapes.innerHTML = SHAPES.map(
      (s) => `<button type="button" class="pm-pill ${s === state.selectedShape ? "is-selected" : ""}" data-pick-shape="${s}">${s}</button>`
    ).join("");
    els.pmLengths.innerHTML = LENGTHS.map(
      (l) => `<button type="button" class="pm-pill ${l === state.selectedLength ? "is-selected" : ""}" data-pick-length="${l}">${l}</button>`
    ).join("");
    els.pmSizes.innerHTML = SIZES.map(
      (sz) => `<button type="button" class="pm-pill ${sz === state.selectedSize ? "is-selected" : ""}" data-pick-size="${sz}">${sz}</button>`
    ).join("");
  }

  function openProductModal(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p || !els.productModal) return;
    state.modalProductId = id;
    state.selectedShape = p.shape;
    state.selectedLength = "Srednji";
    state.selectedSize = "S";

    els.pmImg.src = p.img;
    els.pmImg.alt = p.name;
    els.pmImg.style.filter = p.filter;
    els.pmCol.textContent = p.colLabel;
    els.pmTitle.textContent = p.name;
    els.pmPrice.textContent = formatRsd(p.price);
    els.pmDesc.textContent = p.desc;

    renderModalPills();
    els.productModal.classList.add("is-open");
    els.productModal.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  function openSizeModal() {
    closeDrawers();
    els.sizeModal?.classList.add("is-open");
    els.sizeModal?.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  /* ------------------------------------------------------------------------
     6. Cart Management
     ------------------------------------------------------------------------ */
  function syncCartCounters() {
    const count = state.cart.length;
    if (els.cartBadge) els.cartBadge.textContent = String(count);
    if (els.cartDrawerCount) els.cartDrawerCount.textContent = String(count);
    if (els.mobileCartCount) els.mobileCartCount.textContent = String(count);
  }

  function renderCart() {
    syncCartCounters();
    if (state.cart.length === 0) {
      els.cartBody.innerHTML = `<p class="cart-empty">Tvoja korpa je trenutno prazna.<br />Izaberi omiljeni Kalanhoa press-on set!</p>`;
      els.cartFoot.innerHTML = "";
      return;
    }

    const total = state.cart.reduce((sum, item) => sum + item.price, 0);
    els.cartBody.innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-item">
            <img src="${item.img}" alt="${item.name}" style="filter:${item.filter};" />
            <div>
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-meta">${item.shape} &middot; ${item.length} &middot; Veličina ${item.size}</div>
              <div class="cart-item-row">
                <span class="cart-item-price">${formatRsd(item.price)}</span>
                <button class="cart-remove" type="button" data-remove-cart="${item.key}">Ukloni</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    els.cartFoot.innerHTML = `
      <div class="cart-total-row">
        <span>Ukupno za plaćanje:</span>
        <strong>${formatRsd(total)}</strong>
      </div>
      <button class="btn-rose btn-full" id="checkoutBtn" type="button">ZAVRŠI PORUDŽBINU</button>
    `;

    document.getElementById("checkoutBtn")?.addEventListener("click", () => {
      state.cart = [];
      renderCart();
      closeDrawers();
      showToast("Hvala! Tvoja Kalanhoa porudžbina je uspešno evidentirana.");
    });
  }

  function addItemToCart(prodId, shape, length, size) {
    const p = PRODUCTS.find((item) => item.id === prodId);
    if (!p) return;
    state.cart.push({
      key: `${p.id}-${Date.now()}-${Math.random()}`,
      name: p.name,
      price: p.price,
      img: p.img,
      filter: p.filter,
      shape: shape || p.shape,
      length: length || "Srednji",
      size: size || "S"
    });
    renderCart();
    showToast(`Dodato u korpu: ${p.name} (${size || "S"})`);
  }

  function openCartDrawer() {
    closeModals();
    closeDrawers();
    renderCart();
    els.overlayBackdrop?.classList.add("is-open");
    els.overlayBackdrop?.setAttribute("aria-hidden", "false");
    els.cartDrawer?.classList.add("is-open");
    els.cartDrawer?.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  /* ------------------------------------------------------------------------
     7. Reviews Rotator
     ------------------------------------------------------------------------ */
  function setReview(idx) {
    state.reviewIndex = ((idx % REVIEWS.length) + REVIEWS.length) % REVIEWS.length;
    const r = REVIEWS[state.reviewIndex];
    if (els.reviewQuote) els.reviewQuote.textContent = r.quote;
    if (els.reviewAuthor) els.reviewAuthor.innerHTML = `${r.author} <span>${r.city}</span>`;
    document.querySelectorAll(".review-dot").forEach((d) => {
      d.classList.toggle("is-active", Number(d.getAttribute("data-review")) === state.reviewIndex);
    });
  }

  /* ------------------------------------------------------------------------
     8. Event Listeners
     ------------------------------------------------------------------------ */
  els.hamburgerBtn?.addEventListener("click", () => {
    const open = els.mobileDrawer.classList.contains("is-open");
    if (open) {
      closeDrawers();
    } else {
      closeDrawers();
      els.mobileDrawer.classList.add("is-open");
      els.mobileDrawer.setAttribute("aria-hidden", "false");
      els.overlayBackdrop.classList.add("is-open");
      els.overlayBackdrop.setAttribute("aria-hidden", "false");
      els.hamburgerBtn.classList.add("is-open");
      els.hamburgerBtn.setAttribute("aria-expanded", "true");
      syncScrollLock();
    }
  });

  els.mobileDrawerClose?.addEventListener("click", closeDrawers);
  els.cartCloseBtn?.addEventListener("click", closeDrawers);
  els.overlayBackdrop?.addEventListener("click", closeDrawers);
  document.getElementById("openCartBtn")?.addEventListener("click", openCartDrawer);
  document.getElementById("mobileCartShortcut")?.addEventListener("click", openCartDrawer);

  // Size guide triggers
  ["sizeGuideHeaderBtn", "heroSizeGuideBtn", "promoSizeGuideBtn", "ribbonSizeBtn", "mobileSizeGuideBtn", "footerSizeBtn", "pmOpenSizeGuide"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      if (id === "pmOpenSizeGuide") {
        els.productModal.classList.remove("is-open");
      }
      openSizeModal();
    });
  });

  // Search toggle
  els.searchToggleBtn?.addEventListener("click", () => {
    const hidden = els.searchDrawer.hidden;
    els.searchDrawer.hidden = !hidden;
    if (!els.searchDrawer.hidden) els.searchInput?.focus();
  });

  els.searchClearBtn?.addEventListener("click", () => {
    state.search = "";
    if (els.searchInput) els.searchInput.value = "";
    els.searchDrawer.hidden = true;
    renderProducts();
  });

  els.searchInput?.addEventListener("input", () => {
    state.search = els.searchInput.value;
    renderProducts();
    if (state.search.trim()) scrollToSection("prodavnica");
  });

  // Shop filters
  els.shopTabs?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-col]");
    if (!tab) return;
    applyCollectionFilter(tab.getAttribute("data-col"), false);
  });

  els.shapeSelect?.addEventListener("change", () => {
    state.shape = els.shapeSelect.value;
    renderProducts();
  });

  // Delegated clicks
  document.addEventListener("click", (e) => {
    const scrollBtn = e.target.closest("[data-scroll-to]");
    if (scrollBtn) {
      e.preventDefault();
      closeDrawers();
      scrollToSection(scrollBtn.getAttribute("data-scroll-to"));
      return;
    }

    const colTrigger = e.target.closest("[data-filter-col]");
    if (colTrigger) {
      applyCollectionFilter(colTrigger.getAttribute("data-filter-col"), true);
      return;
    }

    const openProd = e.target.closest("[data-open-prod]");
    if (openProd) {
      openProductModal(openProd.getAttribute("data-open-prod"));
      return;
    }

    const quickAdd = e.target.closest("[data-quick-add]");
    if (quickAdd) {
      addItemToCart(quickAdd.getAttribute("data-quick-add"), null, "Srednji", "Univerzalni (24 kom.)");
      return;
    }

    const pickShape = e.target.closest("[data-pick-shape]");
    if (pickShape) {
      state.selectedShape = pickShape.getAttribute("data-pick-shape");
      renderModalPills();
      return;
    }

    const pickLen = e.target.closest("[data-pick-length]");
    if (pickLen) {
      state.selectedLength = pickLen.getAttribute("data-pick-length");
      renderModalPills();
      return;
    }

    const pickSize = e.target.closest("[data-pick-size]");
    if (pickSize) {
      state.selectedSize = pickSize.getAttribute("data-pick-size");
      renderModalPills();
      return;
    }

    const rmCart = e.target.closest("[data-remove-cart]");
    if (rmCart) {
      state.cart = state.cart.filter((i) => i.key !== rmCart.getAttribute("data-remove-cart"));
      renderCart();
      return;
    }

    const revDot = e.target.closest("[data-review]");
    if (revDot) {
      setReview(Number(revDot.getAttribute("data-review")));
    }
  });

  els.pmAddCartBtn?.addEventListener("click", () => {
    addItemToCart(state.modalProductId, state.selectedShape, state.selectedLength, state.selectedSize);
    closeModals();
  });

  [els.productModal, els.sizeModal].forEach((modal) => {
    modal?.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close-modal]")) {
        closeModals();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModals();
      closeDrawers();
    }
  });

  els.newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (els.newsletterStatus) {
      els.newsletterStatus.textContent = "Dobrodošla u Kalanhoa klub! Kod za 10% popusta je: KALANHOA10.";
    }
    els.newsletterForm.reset();
    showToast("Uspešna prijava na Kalanhoa listu!");
  });

  /* ------------------------------------------------------------------------
     9. Initial Render
     ------------------------------------------------------------------------ */
  renderProducts();
  syncCartCounters();
})();
