/* ==========================================================================
   ALTER — Minimalist Streetwear & Clothing Storefront
   Live Gallery, Color Swatches, Size Selector, RSD/EUR Currency Switch,
   Details Tabs, Related Product Switching, Lightbox, Wishlist & Cart
   100% Pure Vanilla JavaScript (Serbian)
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EUR_RATE = 117; // 1 EUR ≈ 117 RSD

  /* ------------------------------------------------------------------------
     1. Streetwear Catalog Data (Serbian)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: "essential-oversized",
      name: "Essential Oversized Duks",
      badge: "Novo u ponudi",
      isNew: true,
      onSale: true,
      rating: "4.8 (128 recenzija)",
      priceRsd: 6990,
      oldPriceRsd: 10490,
      discount: "-33%",
      desc: "Premijum duks od teškog 480gsm češljanog pamuka sa oversized krojem za maksimalnu udobnost i moderan gradski stil.",
      colors: [
        { name: "Antracit siva", hex: "#3c3e42", mainImg: "images/hoodie-charcoal-front.jpg", filter: "none" },
        { name: "Pesak bež", hex: "#DCC9AB", mainImg: "images/prod-minimal-sand.jpg", filter: "none" },
        { name: "Crna", hex: "#141414", mainImg: "images/prod-essential-black.jpg", filter: "none" }
      ],
      gallery: [
        "images/hoodie-charcoal-front.jpg",
        "images/hoodie-charcoal-side.jpg",
        "images/hoodie-charcoal-back.jpg",
        "images/hoodie-fabric-macro.jpg"
      ],
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "minimal-hoodie",
      name: "Minimal Duks",
      badge: "Novo u ponudi",
      isNew: true,
      onSale: false,
      rating: "4.9 (94 recenzije)",
      priceRsd: 6490,
      oldPriceRsd: null,
      discount: "",
      desc: "Čista silueta bez suvišnih šavova u toploj pesak-bež nijansi. Dvoslojna kapuljača i mekano brušena unutrašnjost.",
      colors: [
        { name: "Pesak bež", hex: "#DCC9AB", mainImg: "images/prod-minimal-sand.jpg", filter: "none" },
        { name: "Antracit siva", hex: "#3c3e42", mainImg: "images/hoodie-charcoal-front.jpg", filter: "none" },
        { name: "Crna", hex: "#141414", mainImg: "images/prod-essential-black.jpg", filter: "none" }
      ],
      gallery: [
        "images/prod-minimal-sand.jpg",
        "images/hoodie-charcoal-side.jpg",
        "images/hoodie-charcoal-back.jpg",
        "images/hoodie-fabric-macro.jpg"
      ],
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "classic-crewneck",
      name: "Classic Crewneck",
      badge: "Akcija",
      isNew: false,
      onSale: true,
      rating: "4.7 (76 recenzija)",
      priceRsd: 5890,
      oldPriceRsd: 7890,
      discount: "-25%",
      desc: "Minimalistički duks bez kapuljače od gustog 440gsm pamuka sa spuštenim ramenima i čvrstim rebrastim okovratnikom.",
      colors: [
        { name: "Crna", hex: "#141414", mainImg: "images/prod-classic-black.jpg", filter: "none" },
        { name: "Antracit siva", hex: "#3c3e42", mainImg: "images/hoodie-charcoal-front.jpg", filter: "none" },
        { name: "Pesak bež", hex: "#DCC9AB", mainImg: "images/prod-minimal-sand.jpg", filter: "none" }
      ],
      gallery: [
        "images/prod-classic-black.jpg",
        "images/hoodie-charcoal-side.jpg",
        "images/hoodie-charcoal-back.jpg",
        "images/hoodie-fabric-macro.jpg"
      ],
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "zip-up-hoodie",
      name: "Zip-Up Duks",
      badge: "Novo u ponudi",
      isNew: true,
      onSale: false,
      rating: "4.9 (62 recenzije)",
      priceRsd: 7590,
      oldPriceRsd: null,
      discount: "",
      desc: "Oversized duks na rajsferšlus sa metalnim dvosmernim cibzarom i strukturiranim krojem za slojevito oblačenje tokom cele godine.",
      colors: [
        { name: "Kamen bež", hex: "#d8cec0", mainImg: "images/prod-zipup-stone.jpg", filter: "none" },
        { name: "Crna", hex: "#141414", mainImg: "images/prod-essential-black.jpg", filter: "none" },
        { name: "Antracit siva", hex: "#3c3e42", mainImg: "images/hoodie-charcoal-front.jpg", filter: "none" }
      ],
      gallery: [
        "images/prod-zipup-stone.jpg",
        "images/hoodie-charcoal-side.jpg",
        "images/hoodie-charcoal-back.jpg",
        "images/hoodie-fabric-macro.jpg"
      ],
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "essential-black",
      name: "Essential Crni Duks",
      badge: "Bestseler",
      isNew: false,
      onSale: true,
      rating: "4.9 (184 recenzije)",
      priceRsd: 6990,
      oldPriceRsd: 9290,
      discount: "-25%",
      desc: "Duboko crni oversized duks tretiran enzimskim pranjem protiv bledenja i skupljanja. Neprikosnoveni osnovni komad svake garderobe.",
      colors: [
        { name: "Duboko crna", hex: "#111111", mainImg: "images/prod-essential-black.jpg", filter: "none" },
        { name: "Antracit siva", hex: "#3c3e42", mainImg: "images/hoodie-charcoal-front.jpg", filter: "none" },
        { name: "Pesak bež", hex: "#DCC9AB", mainImg: "images/prod-minimal-sand.jpg", filter: "none" }
      ],
      gallery: [
        "images/prod-essential-black.jpg",
        "images/hoodie-charcoal-side.jpg",
        "images/hoodie-charcoal-back.jpg",
        "images/hoodie-fabric-macro.jpg"
      ],
      sizes: ["S", "M", "L", "XL", "XXL"]
    }
  ];

  const DETAIL_TABS = {
    detalji: {
      lead: "Izrađen od visokokvalitetnog teškog 480gsm pamuka, ovaj duks donosi neuporedivu udobnost, postojan oblik i dugotrajnost. Oversized kroj i minimalistički dizajn čine ga osnovnim komadom za svaku sezonu.",
      bullets: [
        "Oversized kroj sa spuštenim ramenima",
        "Mekan i težak češljani pamuk (480 gsm)",
        "Dvoslojna strukturirana kapuljača",
        "Čvrste elastične ranfle na rukavima i struku",
        "Unisex model — idealan za muškarce i žene"
      ]
    },
    materijali: {
      lead: "Koristimo isključivo 100% dugovlaknasti organski pamuk (OEKO-TEX sertifikovan) sa enzimskim predpranjem koje sprečava skupljanje nakon pranja.",
      bullets: [
        "100% teški češljani pamuk (480 gsm)",
        "Predpran materijal — bez skupljanja i uvrtanja",
        "Unutrašnjost mekana i prijatna na koži",
        "Ojačani dvostruki šavovi na ramenima i džepu",
        "Preporučeno pranje na 30°C bez sušilice"
      ]
    },
    velicina: {
      lead: "Model na fotografiji je visok 184 cm, težak 76 kg i nosi veličinu L za opušten oversized izgled.",
      bullets: [
        "Opusteni boxy kroj — uzmi svoju standardnu veličinu",
        "Za uži i kraći fit izaberi broj manji",
        "Dužina pada tačno do kuka uz elastičnu ranflu",
        "Široki rukavi sa prirodnim naborom iznad zgloba",
        "Detaljne mere u cm nalaze se u Vodiču za veličine"
      ]
    },
    dostava: {
      lead: "Sve porudžbine primljene do 14h šaljemo istog radnog dana kurirskom službom na teritoriji cele Srbije.",
      bullets: [
        "Isporuka za 1 do 2 radna dana na kućnu adresu",
        "Besplatna dostava za porudžbine preko 8.000 RSD",
        "Plaćanje pouzećem (gotovinom) ili platnom karticom",
        "Zamena veličine ili povrat novca u roku od 30 dana",
        "Svaki komad stiže u zaštitnoj ALTER zip kesici"
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. State & DOM Elements
     ------------------------------------------------------------------------ */
  const state = {
    currency: "RSD",
    currentProductId: "essential-oversized",
    selectedColorIdx: 0,
    selectedSize: "M",
    activeGalleryIdx: 0,
    activeDetailTab: "detalji",
    catalogFilter: "all",
    search: "",
    wishlist: new Set(),
    cart: [
      {
        key: "seed-1",
        productId: "essential-oversized",
        name: "Essential Oversized Duks",
        color: "Antracit siva",
        size: "M",
        priceRsd: 6990,
        img: "images/hoodie-charcoal-front.jpg",
        filter: "none"
      }
    ]
  };

  const els = {
    siteHeader: document.getElementById("siteHeader"),
    currencySelect: document.getElementById("currencySelect"),
    freeShipText: document.getElementById("freeShipText"),
    trustShipSub: document.getElementById("trustShipSub"),

    thumbList: document.getElementById("thumbList"),
    thumbNextBtn: document.getElementById("thumbNextBtn"),
    mainProductImg: document.getElementById("mainProductImg"),
    zoomBtn: document.getElementById("zoomBtn"),

    pdpBadge: document.getElementById("pdpBadge"),
    pdpTitle: document.getElementById("pdpTitle"),
    pdpRating: document.getElementById("pdpRating"),
    pdpPrice: document.getElementById("pdpPrice"),
    pdpOldPrice: document.getElementById("pdpOldPrice"),
    pdpDiscount: document.getElementById("pdpDiscount"),
    pdpDesc: document.getElementById("pdpDesc"),
    selectedColorName: document.getElementById("selectedColorName"),
    colorSwatches: document.getElementById("colorSwatches"),
    selectedSizeName: document.getElementById("selectedSizeName"),
    sizeGrid: document.getElementById("sizeGrid"),
    addToCartBtn: document.getElementById("addToCartBtn"),
    pdpWishlistBtn: document.getElementById("pdpWishlistBtn"),

    detailTabs: document.getElementById("detailTabs"),
    detailPanel: document.getElementById("detailPanel"),
    relatedGrid: document.getElementById("relatedGrid"),
    catalogPills: document.getElementById("catalogPills"),

    hamburgerBtn: document.getElementById("hamburgerBtn"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    mobileDrawerClose: document.getElementById("mobileDrawerClose"),
    backdrop: document.getElementById("backdrop"),

    sideDrawer: document.getElementById("sideDrawer"),
    sideDrawerTitle: document.getElementById("sideDrawerTitle"),
    sideDrawerBody: document.getElementById("sideDrawerBody"),
    sideDrawerFoot: document.getElementById("sideDrawerFoot"),
    sideDrawerClose: document.getElementById("sideDrawerClose"),

    cartBadge: document.getElementById("cartBadge"),
    wishlistBadge: document.getElementById("wishlistBadge"),
    mobileCartCount: document.getElementById("mobileCartCount"),
    mobileWishlistCount: document.getElementById("mobileWishlistCount"),

    searchToggleBtn: document.getElementById("searchToggleBtn"),
    searchBarWrap: document.getElementById("searchBarWrap"),
    searchInput: document.getElementById("searchInput"),
    searchCloseBtn: document.getElementById("searchCloseBtn"),

    sizeModal: document.getElementById("sizeModal"),
    lightboxModal: document.getElementById("lightboxModal"),
    lightboxImg: document.getElementById("lightboxImg"),
    newsletterForm: document.getElementById("newsletterForm"),
    newsletterStatus: document.getElementById("newsletterStatus"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     3. Formatting & Utility Helpers
     ------------------------------------------------------------------------ */
  function formatMoney(rsd) {
    if (state.currency === "EUR") {
      const eur = rsd / EUR_RATE;
      return `${eur.toFixed(2).replace(".", ",")} €`;
    }
    return `${Number(rsd).toLocaleString("sr-RS")} RSD`;
  }

  function getCurrentProduct() {
    return PRODUCTS.find((p) => p.id === state.currentProductId) || PRODUCTS[0];
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2600);
  }

  function syncScrollLock() {
    const locked =
      els.mobileDrawer?.classList.contains("is-open") ||
      els.sideDrawer?.classList.contains("is-open") ||
      els.sizeModal?.classList.contains("is-open") ||
      els.lightboxModal?.classList.contains("is-open");
    document.body.classList.toggle("no-scroll", Boolean(locked));
  }

  function closeDrawers() {
    els.mobileDrawer?.classList.remove("is-open");
    els.mobileDrawer?.setAttribute("aria-hidden", "true");
    els.sideDrawer?.classList.remove("is-open");
    els.sideDrawer?.setAttribute("aria-hidden", "true");
    els.backdrop?.classList.remove("is-open");
    els.backdrop?.setAttribute("aria-hidden", "true");
    els.hamburgerBtn?.classList.remove("is-open");
    els.hamburgerBtn?.setAttribute("aria-expanded", "false");
    syncScrollLock();
  }

  function closeModals() {
    els.sizeModal?.classList.remove("is-open");
    els.sizeModal?.setAttribute("aria-hidden", "true");
    els.lightboxModal?.classList.remove("is-open");
    els.lightboxModal?.setAttribute("aria-hidden", "true");
    syncScrollLock();
  }

  function scrollToSection(id) {
    const behavior = prefersReducedMotion ? "auto" : "smooth";
    if (id === "top") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const h = els.siteHeader ? els.siteHeader.getBoundingClientRect().height : 68;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - h - 10);
    window.scrollTo({ top, behavior });
  }

  /* ------------------------------------------------------------------------
     4. Render PDP (Gallery, Swatches, Sizes, Pricing)
     ------------------------------------------------------------------------ */
  function getActiveGallerySources(product) {
    const color = product.colors[state.selectedColorIdx] || product.colors[0];
    const imgs = [...product.gallery];
    imgs[0] = color.mainImg;
    return { imgs, filter: color.filter || "none", colorName: color.name };
  }

  function renderPDP() {
    const p = getCurrentProduct();
    const { imgs, filter, colorName } = getActiveGallerySources(p);
    if (state.activeGalleryIdx >= imgs.length) state.activeGalleryIdx = 0;

    const activeSrc = imgs[state.activeGalleryIdx];
    const applyFilter = state.activeGalleryIdx === 0 ? filter : "none";

    if (els.mainProductImg) {
      els.mainProductImg.src = activeSrc;
      els.mainProductImg.alt = `${p.name} — ${colorName}`;
      els.mainProductImg.style.filter = applyFilter;
    }

    if (els.thumbList) {
      els.thumbList.innerHTML = imgs
        .map(
          (src, idx) => `
            <button
              type="button"
              class="thumb-btn ${idx === state.activeGalleryIdx ? "is-active" : ""}"
              data-thumb-idx="${idx}"
              aria-label="Fotografija ${idx + 1}"
            >
              <img src="${src}" alt="${p.name} pregled ${idx + 1}" style="filter:${idx === 0 ? filter : "none"};" />
            </button>
          `
        )
        .join("");
    }

    if (els.pdpBadge) els.pdpBadge.textContent = p.badge;
    if (els.pdpTitle) els.pdpTitle.textContent = p.name;
    if (els.pdpRating) els.pdpRating.textContent = p.rating;
    if (els.pdpPrice) els.pdpPrice.textContent = formatMoney(p.priceRsd);

    if (els.pdpOldPrice) {
      els.pdpOldPrice.hidden = !p.oldPriceRsd;
      if (p.oldPriceRsd) els.pdpOldPrice.textContent = formatMoney(p.oldPriceRsd);
    }
    if (els.pdpDiscount) {
      els.pdpDiscount.hidden = !p.discount;
      els.pdpDiscount.textContent = p.discount;
    }

    if (els.pdpDesc) els.pdpDesc.textContent = p.desc;
    if (els.selectedColorName) els.selectedColorName.textContent = colorName;
    if (els.selectedSizeName) els.selectedSizeName.textContent = state.selectedSize;

    if (els.colorSwatches) {
      els.colorSwatches.innerHTML = p.colors
        .map(
          (c, idx) => `
            <button
              type="button"
              class="color-swatch ${idx === state.selectedColorIdx ? "is-selected" : ""}"
              style="background-color: ${c.hex};"
              title="${c.name}"
              aria-label="Izaberi boju ${c.name}"
              data-pick-color="${idx}"
            ></button>
          `
        )
        .join("");
    }

    if (els.sizeGrid) {
      els.sizeGrid.innerHTML = p.sizes
        .map(
          (sz) => `
            <button
              type="button"
              class="size-btn ${sz === state.selectedSize ? "is-selected" : ""}"
              data-pick-size="${sz}"
            >${sz}</button>
          `
        )
        .join("");
    }

    if (els.pdpWishlistBtn) {
      els.pdpWishlistBtn.classList.toggle("is-saved", state.wishlist.has(p.id));
    }

    const freeThreshold = state.currency === "EUR" ? "69 €" : "8.000 RSD";
    if (els.freeShipText) els.freeShipText.textContent = `Besplatna dostava za porudžbine preko ${freeThreshold}`;
    if (els.trustShipSub) els.trustShipSub.textContent = `Preko ${freeThreshold}`;
  }

  /* ------------------------------------------------------------------------
     5. Details Tabs & Related Catalog Grid
     ------------------------------------------------------------------------ */
  function renderDetailTab(tabKey) {
    state.activeDetailTab = DETAIL_TABS[tabKey] ? tabKey : "detalji";
    const info = DETAIL_TABS[state.activeDetailTab];

    document.querySelectorAll(".detail-tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === state.activeDetailTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (!els.detailPanel) return;
    els.detailPanel.innerHTML = `
      <p class="detail-lead">${info.lead}</p>
      <ul class="detail-bullets">
        ${info.bullets
          .map(
            (text) => `
              <li>
                <span class="detail-bullet-icon" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span>${text}</span>
              </li>
            `
          )
          .join("")}
      </ul>
    `;
  }

  function renderRelatedGrid() {
    if (!els.relatedGrid) return;
    let list = PRODUCTS.filter((p) => p.id !== state.currentProductId);
    if (state.catalogFilter === "novo") {
      list = PRODUCTS.filter((p) => p.isNew);
    } else if (state.catalogFilter === "akcija") {
      list = PRODUCTS.filter((p) => p.onSale);
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }

    if (list.length === 0) {
      els.relatedGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:36px 10px;color:#767676;">Nema pronađenih modela za ovu pretragu.</p>`;
      return;
    }

    els.relatedGrid.innerHTML = list
      .slice(0, 4)
      .map((p) => {
        const isSaved = state.wishlist.has(p.id);
        const firstColor = p.colors[0];
        return `
          <article class="rel-card ${p.id === state.currentProductId ? "is-current" : ""}">
            <div class="rel-media" data-select-product="${p.id}">
              <img src="${firstColor.mainImg}" alt="${p.name}" loading="lazy" />
            </div>
            <div class="rel-body">
              <div>
                <h3 class="rel-name" data-select-product="${p.id}">${p.name}</h3>
                <div class="rel-price">${formatMoney(p.priceRsd)}</div>
              </div>
              <button
                type="button"
                class="rel-wish-btn ${isSaved ? "is-saved" : ""}"
                data-toggle-wish="${p.id}"
                aria-label="${isSaved ? "Ukloni iz sačuvanih" : "Sačuvaj proizvod"}"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M12 20.2C12 20.2 4 15.2 4 9.5C4 6.7 6.2 4.5 8.9 4.5C10.5 4.5 11.4 5.3 12 6.2C12.6 5.3 13.5 4.5 15.1 4.5C17.8 4.5 20 6.7 20 9.5C20 15.2 12 20.2 12 20.2Z" />
                </svg>
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     6. Cart & Wishlist Drawers
     ------------------------------------------------------------------------ */
  function syncCounters() {
    const cartCount = state.cart.length;
    const wishCount = state.wishlist.size;

    if (els.cartBadge) els.cartBadge.textContent = String(cartCount);
    if (els.mobileCartCount) els.mobileCartCount.textContent = String(cartCount);
    if (els.wishlistBadge) {
      els.wishlistBadge.textContent = String(wishCount);
      els.wishlistBadge.hidden = wishCount === 0;
    }
    if (els.mobileWishlistCount) els.mobileWishlistCount.textContent = String(wishCount);
  }

  function openSideDrawer(mode) {
    closeModals();
    closeDrawers();
    els.backdrop?.classList.add("is-open");
    els.backdrop?.setAttribute("aria-hidden", "false");
    els.sideDrawer?.classList.add("is-open");
    els.sideDrawer?.setAttribute("aria-hidden", "false");

    if (mode === "wishlist") {
      const saved = PRODUCTS.filter((p) => state.wishlist.has(p.id));
      els.sideDrawerTitle.textContent = `SAČUVANO (${saved.length})`;
      if (saved.length === 0) {
        els.sideDrawerBody.innerHTML = `<p class="empty-drawer">Još uvek nema sačuvanih komada. Klikni na srce da dodaš omiljeni duks.</p>`;
        els.sideDrawerFoot.innerHTML = "";
      } else {
        els.sideDrawerBody.innerHTML = saved
          .map(
            (p) => `
              <div class="cart-row">
                <img src="${p.colors[0].mainImg}" alt="${p.name}" />
                <div>
                  <div class="cart-row-title">${p.name}</div>
                  <div class="cart-row-meta">${p.colors[0].name}</div>
                  <div class="cart-row-bottom">
                    <span class="cart-row-price">${formatMoney(p.priceRsd)}</span>
                    <button class="cart-remove" type="button" data-select-product="${p.id}">Pogledaj</button>
                  </div>
                </div>
              </div>
            `
          )
          .join("");
        els.sideDrawerFoot.innerHTML = "";
      }
    } else {
      els.sideDrawerTitle.textContent = `KORPA (${state.cart.length})`;
      if (state.cart.length === 0) {
        els.sideDrawerBody.innerHTML = `<p class="empty-drawer">Tvoja korpa je prazna. Izaberi veličinu i dodaj omiljeni ALTER komad.</p>`;
        els.sideDrawerFoot.innerHTML = "";
      } else {
        const subtotal = state.cart.reduce((sum, i) => sum + i.priceRsd, 0);
        els.sideDrawerBody.innerHTML = state.cart
          .map(
            (item) => `
              <div class="cart-row">
                <img src="${item.img}" alt="${item.name}" style="filter:${item.filter};" />
                <div>
                  <div class="cart-row-title">${item.name}</div>
                  <div class="cart-row-meta">${item.color} &middot; Veličina ${item.size}</div>
                  <div class="cart-row-bottom">
                    <span class="cart-row-price">${formatMoney(item.priceRsd)}</span>
                    <button class="cart-remove" type="button" data-remove-cart="${item.key}">Ukloni</button>
                  </div>
                </div>
              </div>
            `
          )
          .join("");

        els.sideDrawerFoot.innerHTML = `
          <div class="cart-subtotal">
            <span>Ukupno:</span>
            <strong>${formatMoney(subtotal)}</strong>
          </div>
          <button class="add-to-cart-btn" id="checkoutBtn" type="button">Završi porudžbinu</button>
        `;

        document.getElementById("checkoutBtn")?.addEventListener("click", () => {
          state.cart = [];
          syncCounters();
          closeDrawers();
          showToast("Hvala! Tvoja ALTER porudžbina je uspešno evidentirana.");
        });
      }
    }
    syncScrollLock();
  }

  /* ------------------------------------------------------------------------
     7. Event Listeners
     ------------------------------------------------------------------------ */
  els.currencySelect?.addEventListener("change", () => {
    state.currency = els.currencySelect.value;
    renderPDP();
    renderRelatedGrid();
  });

  els.thumbList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-thumb-idx]");
    if (!btn) return;
    state.activeGalleryIdx = Number(btn.getAttribute("data-thumb-idx"));
    renderPDP();
  });

  els.thumbNextBtn?.addEventListener("click", () => {
    const p = getCurrentProduct();
    state.activeGalleryIdx = (state.activeGalleryIdx + 1) % p.gallery.length;
    renderPDP();
  });

  els.zoomBtn?.addEventListener("click", () => {
    if (!els.lightboxModal || !els.lightboxImg || !els.mainProductImg) return;
    els.lightboxImg.src = els.mainProductImg.src;
    els.lightboxImg.style.filter = els.mainProductImg.style.filter;
    els.lightboxModal.classList.add("is-open");
    els.lightboxModal.setAttribute("aria-hidden", "false");
    syncScrollLock();
  });

  els.colorSwatches?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pick-color]");
    if (!btn) return;
    state.selectedColorIdx = Number(btn.getAttribute("data-pick-color"));
    state.activeGalleryIdx = 0;
    renderPDP();
  });

  els.sizeGrid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pick-size]");
    if (!btn) return;
    state.selectedSize = btn.getAttribute("data-pick-size");
    renderPDP();
  });

  els.addToCartBtn?.addEventListener("click", () => {
    const p = getCurrentProduct();
    const color = p.colors[state.selectedColorIdx] || p.colors[0];
    state.cart.push({
      key: `${p.id}-${Date.now()}-${Math.random()}`,
      productId: p.id,
      name: p.name,
      color: color.name,
      size: state.selectedSize,
      priceRsd: p.priceRsd,
      img: color.mainImg,
      filter: color.filter || "none"
    });
    syncCounters();
    showToast(`Dodato u korpu: ${p.name} (${state.selectedSize})`);
  });

  els.pdpWishlistBtn?.addEventListener("click", () => {
    const p = getCurrentProduct();
    if (state.wishlist.has(p.id)) {
      state.wishlist.delete(p.id);
      showToast("Uklonjeno iz sačuvanih.");
    } else {
      state.wishlist.add(p.id);
      showToast("Sačuvano u listu želja.");
    }
    syncCounters();
    renderPDP();
    renderRelatedGrid();
  });

  els.detailTabs?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (!tab) return;
    renderDetailTab(tab.getAttribute("data-tab"));
  });

  els.catalogPills?.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-cat-filter]");
    if (!pill) return;
    state.catalogFilter = pill.getAttribute("data-cat-filter");
    document.querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("is-active", b === pill));
    renderRelatedGrid();
  });

  document.getElementById("viewAllBtn")?.addEventListener("click", () => {
    state.catalogFilter = "all";
    state.search = "";
    if (els.searchInput) els.searchInput.value = "";
    document.querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-cat-filter") === "all"));
    renderRelatedGrid();
  });

  // Search overlay
  els.searchToggleBtn?.addEventListener("click", () => {
    els.searchBarWrap.hidden = !els.searchBarWrap.hidden;
    if (!els.searchBarWrap.hidden) els.searchInput?.focus();
  });

  els.searchCloseBtn?.addEventListener("click", () => {
    state.search = "";
    if (els.searchInput) els.searchInput.value = "";
    els.searchBarWrap.hidden = true;
    renderRelatedGrid();
  });

  els.searchInput?.addEventListener("input", () => {
    state.search = els.searchInput.value;
    renderRelatedGrid();
    if (state.search.trim()) scrollToSection("katalog");
  });

  // Drawers & Modals triggers
  els.hamburgerBtn?.addEventListener("click", () => {
    const open = els.mobileDrawer.classList.contains("is-open");
    if (open) {
      closeDrawers();
    } else {
      closeDrawers();
      els.mobileDrawer.classList.add("is-open");
      els.mobileDrawer.setAttribute("aria-hidden", "false");
      els.backdrop.classList.add("is-open");
      els.backdrop.setAttribute("aria-hidden", "false");
      els.hamburgerBtn.classList.add("is-open");
      els.hamburgerBtn.setAttribute("aria-expanded", "true");
      syncScrollLock();
    }
  });

  els.mobileDrawerClose?.addEventListener("click", closeDrawers);
  els.sideDrawerClose?.addEventListener("click", closeDrawers);
  els.backdrop?.addEventListener("click", closeDrawers);

  document.getElementById("openCartBtn")?.addEventListener("click", () => openSideDrawer("cart"));
  document.getElementById("openWishlistBtn")?.addEventListener("click", () => openSideDrawer("wishlist"));
  document.getElementById("mobileCartShortcut")?.addEventListener("click", () => openSideDrawer("cart"));
  document.getElementById("mobileWishlistShortcut")?.addEventListener("click", () => openSideDrawer("wishlist"));

  function openSizeGuide() {
    closeDrawers();
    els.sizeModal?.classList.add("is-open");
    els.sizeModal?.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  ["openSizeGuideBtn", "mobileSizeGuideBtn", "footerSizeGuideBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", openSizeGuide);
  });

  // Global click delegation
  document.addEventListener("click", (e) => {
    const scrollTarget = e.target.closest("[data-scroll-to]");
    if (scrollTarget) {
      e.preventDefault();
      closeDrawers();
      scrollToSection(scrollTarget.getAttribute("data-scroll-to"));
      return;
    }

    const navFilter = e.target.closest("[data-filter-nav]");
    if (navFilter) {
      e.preventDefault();
      closeDrawers();
      const val = navFilter.getAttribute("data-filter-nav");
      state.catalogFilter = val;
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-cat-filter") === val));
      renderRelatedGrid();
      scrollToSection("katalog");
      return;
    }

    const openTab = e.target.closest("[data-open-tab]");
    if (openTab) {
      renderDetailTab(openTab.getAttribute("data-open-tab"));
      scrollToSection("detalji");
      return;
    }

    const pickProd = e.target.closest("[data-select-product]");
    if (pickProd) {
      const id = pickProd.getAttribute("data-select-product");
      closeDrawers();
      state.currentProductId = id;
      state.selectedColorIdx = 0;
      state.activeGalleryIdx = 0;
      renderPDP();
      renderRelatedGrid();
      scrollToSection("top");
      return;
    }

    const wishToggle = e.target.closest("[data-toggle-wish]");
    if (wishToggle) {
      e.stopPropagation();
      const id = wishToggle.getAttribute("data-toggle-wish");
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        showToast("Uklonjeno iz sačuvanih.");
      } else {
        state.wishlist.add(id);
        showToast("Sačuvano u listu želja.");
      }
      syncCounters();
      renderPDP();
      renderRelatedGrid();
      return;
    }

    const rmCart = e.target.closest("[data-remove-cart]");
    if (rmCart) {
      state.cart = state.cart.filter((i) => i.key !== rmCart.getAttribute("data-remove-cart"));
      syncCounters();
      openSideDrawer("cart");
    }
  });

  [els.sizeModal, els.lightboxModal].forEach((modal) => {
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
      els.newsletterStatus.textContent = "Uspešna prijava! Tvoj kod za 10% popusta je: ALTER10.";
    }
    els.newsletterForm.reset();
    showToast("Prijavljen/a si za ALTER dropove!");
  });

  /* ------------------------------------------------------------------------
     8. Initial Render
     ------------------------------------------------------------------------ */
  renderPDP();
  renderDetailTab("detalji");
  renderRelatedGrid();
  syncCounters();
})();
