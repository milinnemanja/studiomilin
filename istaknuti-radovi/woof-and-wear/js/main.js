/* ==========================================================================
   WOOF & WEAR — Pet Store E-Commerce (Vanilla JS)
   Kategorije, filteri, pretraga, brzi pregled, vodič za veličine i korpa
   ========================================================================== */

(() => {
  "use strict";

  const FREE_SHIPPING_THRESHOLD = 4500;

  const CATEGORY_LABELS = {
    all: "Svi proizvodi",
    amovi: "Amovi",
    povoci: "Povoci",
    ogrlice: "Ogrlice",
    kreveti: "Krevetići",
    posude: "Posude",
    igracke: "Igračke",
    transporteri: "Transporteri"
  };

  const PRODUCTS = [
    {
      id: "trail-comfort-am",
      name: "Trail Comfort am za pse",
      category: "amovi",
      price: 3890,
      rating: 4.9,
      reviews: 1248,
      badge: "Bestseler",
      badgeStyle: "orange",
      image: "images/prod-harness.jpg",
      sizes: ["XS", "S", "M", "L", "XL"],
      defaultSize: "M",
      desc: "Ergonomski postavljeni am u borovo-zelenoj boji sa mekanom mrežicom koja diše, bez pritiska na vrat i sa prednjom i zadnjom kopčom za šetnje i planinarenje."
    },
    {
      id: "avantura-povodac",
      name: "Avantura povodac od užeta",
      category: "povoci",
      price: 2290,
      rating: 4.8,
      reviews: 428,
      badge: "Novo",
      badgeStyle: "teal",
      image: "images/prod-leash.jpg",
      sizes: ["150 cm", "200 cm"],
      defaultSize: "150 cm",
      desc: "Izdržljiv alpinistički pleteni povodac sa kožnim detaljima u boji mandarine i laganim karabinerom od nerđajućeg čelika sa 360° rotacijom."
    },
    {
      id: "pecina-krevetic",
      name: "Udobni pećina-krevetić",
      category: "kreveti",
      price: 5490,
      rating: 4.9,
      reviews: 892,
      badge: "Popularno",
      badgeStyle: "orange",
      image: "images/prod-bed.jpg",
      sizes: ["S (do 6 kg)", "M (do 14 kg)", "L (do 25 kg)"],
      defaultSize: "M (do 14 kg)",
      desc: "Mekani samteni krevetić sa toplom šerpa postavom koja pruža osećaj sigurnosti za pse i mačke. Unutrašnji jastuk se skida i pere u mašini."
    },
    {
      id: "neklizajuce-posude",
      name: "Neklizajući set duplih posuda",
      category: "posude",
      price: 3190,
      rating: 4.8,
      reviews: 676,
      badge: "Top ocena",
      badgeStyle: "teal",
      image: "images/prod-bowls.jpg",
      sizes: ["S (2 × 350 ml)", "M (2 × 650 ml)", "L (2 × 950 ml)"],
      defaultSize: "M (2 × 650 ml)",
      desc: "Stabilno borovo-zeleno postolje sa silikonskim stopicama protiv klizanja i dve uklonjive posude od nerđajućeg čelika pogodne za mašinu za sudove."
    },
    {
      id: "pine-brass-ogrlica",
      name: "Pine & Brass ogrlica sa kopčom",
      category: "ogrlice",
      price: 2490,
      rating: 4.9,
      reviews: 314,
      badge: "Bestseler",
      badgeStyle: "orange",
      image: "images/prod-collar.jpg",
      sizes: ["XS", "S", "M", "L", "XL"],
      defaultSize: "M",
      desc: "Vodootporna traka sa ojačanim šavovima, metalnom kopčom sa brzim otkopčavanjem i posebnim prstenom za privezak sa imenom ljubimca."
    },
    {
      id: "konopac-loptica",
      name: "Pleteni konopac sa lopticom",
      category: "igracke",
      price: 1490,
      rating: 4.7,
      reviews: 263,
      badge: "Popularno",
      badgeStyle: "orange",
      image: "images/prod-toy.jpg",
      sizes: ["Univerzalna"],
      defaultSize: "Univerzalna",
      desc: "Prirodni pamučni konopac sa mekanom TPR lopticom za masažu desni i čišćenje zuba — idealno za potezanje, bacanje i aktivnu igru."
    },
    {
      id: "horizon-transporter",
      name: "Putni transporter Horizon",
      category: "transporteri",
      price: 6890,
      rating: 4.9,
      reviews: 195,
      badge: "Novo",
      badgeStyle: "teal",
      image: "images/prod-carrier.jpg",
      sizes: ["S (do 6 kg)", "M (do 10 kg)"],
      defaultSize: "S (do 6 kg)",
      desc: "Prozračni putni transporter sa mrežastim prozorima sa tri strane, ojačanim dnom, sigurnosnim kaišem unutra i mogućnošću pričvršćivanja za auto-sedište."
    },
    {
      id: "alpine-set-am",
      name: "Alpine Explorer am + torbica",
      category: "amovi",
      price: 4790,
      rating: 5.0,
      reviews: 342,
      badge: "Top ocena",
      badgeStyle: "teal",
      image: "images/hero-dog.jpg",
      sizes: ["S", "M", "L", "XL"],
      defaultSize: "L",
      desc: "Avanturistički am sa integrisanom bočnom torbicom za kesice i poslastice, reflektujućim trakama za večernje šetnje i ručkom na leđima."
    }
  ];

  // State
  let activeCategory = "all";
  let searchQuery = "";
  let cart = [];
  let activeModalProduct = null;
  let activeModalSize = "";
  let toastTimer = null;

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const productsGrid = document.getElementById("productsGrid");
  const filterBar = document.getElementById("filterBar");
  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchWrap = document.getElementById("searchWrap");
  const searchInput = document.getElementById("searchInput");
  const searchCloseBtn = document.getElementById("searchCloseBtn");

  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");
  const mobileCartShortcut = document.getElementById("mobileCartShortcut");
  const mobileCartCount = document.getElementById("mobileCartCount");
  const mobileSizeGuideBtn = document.getElementById("mobileSizeGuideBtn");
  const backdrop = document.getElementById("backdrop");

  const openCartBtn = document.getElementById("openCartBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartBody = document.getElementById("cartBody");
  const cartFoot = document.getElementById("cartFoot");
  const cartBadge = document.getElementById("cartBadge");
  const cartDrawerCount = document.getElementById("cartDrawerCount");

  const productModal = document.getElementById("productModal");
  const pmImg = document.getElementById("pmImg");
  const pmBadge = document.getElementById("pmBadge");
  const pmCat = document.getElementById("pmCat");
  const pmTitle = document.getElementById("pmTitle");
  const pmRating = document.getElementById("pmRating");
  const pmPrice = document.getElementById("pmPrice");
  const pmDesc = document.getElementById("pmDesc");
  const pmSizes = document.getElementById("pmSizes");
  const pmAddCartBtn = document.getElementById("pmAddCartBtn");

  const sizeModal = document.getElementById("sizeModal");
  const openSizeGuideBtn = document.getElementById("openSizeGuideBtn");
  const storySizeBtn = document.getElementById("storySizeBtn");
  const footerSizeBtn = document.getElementById("footerSizeBtn");

  const clubForm = document.getElementById("clubForm");
  const clubEmail = document.getElementById("clubEmail");
  const clubStatus = document.getElementById("clubStatus");
  const toastEl = document.getElementById("toast");

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function formatRSD(amount) {
    return `${amount.toLocaleString("sr-RS")} RSD`;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2700);
  }

  function syncBodyScrollLock() {
    const anyOverlayOpen =
      (mobileDrawer && mobileDrawer.classList.contains("is-open")) ||
      (cartDrawer && cartDrawer.classList.contains("is-open")) ||
      (productModal && productModal.classList.contains("is-open")) ||
      (sizeModal && sizeModal.classList.contains("is-open"));
    document.body.classList.toggle("no-scroll", Boolean(anyOverlayOpen));
  }

  function scrollToSection(sectionId) {
    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(sectionId);
    if (!target) return;
    const headerOffset = siteHeader ? siteHeader.offsetHeight + 12 : 80;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     Products Grid Rendering & Filtering
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      if (!catMatch) return false;
      if (!query) return true;
      const catName = (CATEGORY_LABELS[item.category] || "").toLowerCase();
      return (
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        catName.includes(query)
      );
    });
  }

  function syncFilterPills() {
    if (!filterBar) return;
    const pills = filterBar.querySelectorAll(".filter-pill");
    pills.forEach((pill) => {
      const isMatch = pill.dataset.catFilter === activeCategory;
      pill.classList.toggle("is-active", isMatch);
      pill.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
  }

  function renderProducts() {
    if (!productsGrid) return;
    const list = getFilteredProducts();

    if (list.length === 0) {
      productsGrid.innerHTML = `
        <div class="cart-empty" style="grid-column: 1 / -1;">
          <p style="font-size: 16px; font-weight: 600; color: #124e52; margin-bottom: 12px;">
            Nema proizvoda koji odgovaraju pretrazi "${searchQuery}".
          </p>
          <button type="button" class="btn-orange" id="resetFilterBtn">Prikaži sve proizvode</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeCategory = "all";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          syncFilterPills();
          renderProducts();
        });
      }
      return;
    }

    productsGrid.innerHTML = list
      .map((item) => {
        const badgeClass = item.badgeStyle === "teal" ? "prod-badge badge-teal" : "prod-badge";
        return `
          <article class="prod-card" data-product-id="${item.id}">
            <div class="prod-media" data-open-quickview="${item.id}" role="button" tabindex="0" aria-label="Pogledaj detalje za ${item.name}">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <span class="${badgeClass}">${item.badge}</span>
            </div>
            <div class="prod-body">
              <h3 class="prod-title" data-open-quickview="${item.id}">${item.name}</h3>
              <div class="prod-rating" aria-label="Ocena ${item.rating} od 5">
                <span class="prod-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <span>(${item.reviews.toLocaleString("sr-RS")})</span>
              </div>
              <div class="prod-price">${formatRSD(item.price)}</div>
              <button class="prod-add-btn" type="button" data-quick-add="${item.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 4.5H5.5L7.6 15.2C7.8 16.1 8.6 16.8 9.6 16.8H17.8C18.7 16.8 19.5 16.2 19.7 15.3L21 8.5H6.3" />
                  <circle cx="9.8" cy="20" r="1.2" fill="currentColor" />
                  <circle cx="17.6" cy="20" r="1.2" fill="currentColor" />
                </svg>
                <span>Dodaj u korpu</span>
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function applyCategoryFilter(category, shouldScroll) {
    activeCategory = category || "all";
    syncFilterPills();
    renderProducts();
    if (shouldScroll) {
      scrollToSection("proizvodi");
    }
  }

  /* ------------------------------------------------------------------------
     Product Quick-View Modal
     ------------------------------------------------------------------------ */
  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !productModal) return;

    activeModalProduct = product;
    activeModalSize = product.defaultSize || product.sizes[0] || "Univerzalna";

    pmImg.src = product.image;
    pmImg.alt = product.name;
    pmBadge.textContent = product.badge;
    pmBadge.className = product.badgeStyle === "teal" ? "prod-badge badge-teal" : "prod-badge";
    pmCat.textContent = CATEGORY_LABELS[product.category] || "Oprema za ljubimce";
    pmTitle.textContent = product.name;
    pmRating.innerHTML = `<span class="prod-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> ${product.rating.toFixed(1)} (${product.reviews.toLocaleString("sr-RS")} recenzija)`;
    pmPrice.textContent = formatRSD(product.price);
    pmDesc.textContent = product.desc;

    pmSizes.innerHTML = product.sizes
      .map(
        (size) => `
          <button
            type="button"
            class="pm-size-pill${size === activeModalSize ? " is-selected" : ""}"
            data-select-size="${size}"
          >
            ${size}
          </button>
        `
      )
      .join("");

    productModal.classList.add("is-open");
    productModal.setAttribute("aria-hidden", "false");
    syncBodyScrollLock();
  }

  function closeModals() {
    [productModal, sizeModal].forEach((modal) => {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    });
    syncBodyScrollLock();
  }

  function openSizeModal() {
    closeMobileDrawer();
    if (!sizeModal) return;
    sizeModal.classList.add("is-open");
    sizeModal.setAttribute("aria-hidden", "false");
    syncBodyScrollLock();
  }

  /* ------------------------------------------------------------------------
     Cart Drawer
     ------------------------------------------------------------------------ */
  function addToCart(productId, chosenSize) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const size = chosenSize || product.defaultSize || "Univerzalna";
    const key = `${product.id}__${size}`;
    const existing = cart.find((entry) => entry.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        qty: 1
      });
    }

    renderCart();
    showToast(`Dodato u korpu: ${product.name} (${size})`);
  }

  function removeFromCart(key) {
    cart = cart.filter((item) => item.key !== key);
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) cartBadge.textContent = String(totalCount);
    if (cartDrawerCount) cartDrawerCount.textContent = String(totalCount);
    if (mobileCartCount) mobileCartCount.textContent = String(totalCount);

    if (!cartBody || !cartFoot) return;

    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <p style="font-size: 15px; font-weight: 600; color: #124e52; margin-bottom: 6px;">Vaša korpa je prazna</p>
          <p style="font-size: 13px;">Izaberite omiljenu opremu za vašeg ljubimca i uživajte u besplatnoj dostavi preko ${formatRSD(FREE_SHIPPING_THRESHOLD)}.</p>
        </div>
      `;
      cartFoot.innerHTML = `
        <button class="btn-orange btn-full" type="button" id="cartContinueBtn">Nastavi kupovinu</button>
      `;
      const continueBtn = document.getElementById("cartContinueBtn");
      if (continueBtn) {
        continueBtn.addEventListener("click", () => {
          closeCartDrawer();
          scrollToSection("proizvodi");
        });
      }
      return;
    }

    cartBody.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-row">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <div class="cart-row-title">${item.name}</div>
              <div class="cart-row-meta">Veličina: ${item.size} &middot; Količina: ${item.qty}</div>
              <div class="cart-row-bottom">
                <span class="cart-row-price">${formatRSD(item.price * item.qty)}</span>
                <button class="cart-remove" type="button" data-remove-cart="${item.key}">Ukloni</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const shippingNote =
      remainingForFree === 0
        ? "Ostvarili ste besplatnu dostavu širom Srbije!"
        : `Dodajte još ${formatRSD(remainingForFree)} za besplatnu dostavu.`;

    cartFoot.innerHTML = `
      <p style="font-size: 12.5px; color: #124e52; font-weight: 600; margin-bottom: 10px;">${shippingNote}</p>
      <div class="cart-total-row">
        <span>Ukupno za plaćanje</span>
        <strong>${formatRSD(subtotal)}</strong>
      </div>
      <button class="btn-orange btn-full" type="button" id="checkoutBtn">Završi porudžbinu</button>
    `;

    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        cart = [];
        renderCart();
        closeCartDrawer();
        showToast("Hvala! Vaša porudžbina je uspešno primljena.");
      });
    }
  }

  function openCartDrawer() {
    closeMobileDrawer();
    if (!cartDrawer) return;
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    if (backdrop) {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
    }
    syncBodyScrollLock();
  }

  function closeCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    if (backdrop && (!mobileDrawer || !mobileDrawer.classList.contains("is-open"))) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }
    syncBodyScrollLock();
  }

  /* ------------------------------------------------------------------------
     Mobile Hamburger Drawer
     ------------------------------------------------------------------------ */
  function openMobileDrawer() {
    closeCartDrawer();
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    if (hamburgerBtn) {
      hamburgerBtn.classList.add("is-open");
      hamburgerBtn.setAttribute("aria-expanded", "true");
    }
    if (backdrop) {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
    }
    syncBodyScrollLock();
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    if (hamburgerBtn) {
      hamburgerBtn.classList.remove("is-open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
    if (backdrop && (!cartDrawer || !cartDrawer.classList.contains("is-open"))) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }
    syncBodyScrollLock();
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  // Smooth scrolling navigation links & buttons
  document.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = el.getAttribute("data-scroll-to");
      closeMobileDrawer();
      scrollToSection(targetId);

      // Update active nav indicator if inside main-nav
      if (el.closest(".main-nav")) {
        document.querySelectorAll(".main-nav a").forEach((link) => {
          link.classList.toggle("is-active", link === el);
        });
      }
    });
  });

  // Category cards, filter pills, and footer category buttons
  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-cat-filter") || "all";
      const isInFilterBar = Boolean(btn.closest("#filterBar"));
      applyCategoryFilter(cat, !isInFilterBar);
    });
  });

  // Product grid delegated events (Quick-view & Add to Cart)
  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const quickAddBtn = e.target.closest("[data-quick-add]");
      if (quickAddBtn) {
        addToCart(quickAddBtn.getAttribute("data-quick-add"));
        return;
      }
      const quickViewTrigger = e.target.closest("[data-open-quickview]");
      if (quickViewTrigger) {
        openQuickView(quickViewTrigger.getAttribute("data-open-quickview"));
      }
    });

    productsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const trigger = e.target.closest("[data-open-quickview]");
        if (trigger) {
          e.preventDefault();
          openQuickView(trigger.getAttribute("data-open-quickview"));
        }
      }
    });
  }

  // Quick-view modal size selection & add to cart
  if (pmSizes) {
    pmSizes.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-select-size]");
      if (!pill) return;
      activeModalSize = pill.getAttribute("data-select-size") || activeModalSize;
      pmSizes.querySelectorAll(".pm-size-pill").forEach((btn) => {
        btn.classList.toggle("is-selected", btn === pill);
      });
    });
  }

  if (pmAddCartBtn) {
    pmAddCartBtn.addEventListener("click", () => {
      if (!activeModalProduct) return;
      addToCart(activeModalProduct.id, activeModalSize);
      closeModals();
      openCartDrawer();
    });
  }

  // Close modals via close buttons or clicking backdrop
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModals);
  });

  [productModal, sizeModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModals();
    });
  });

  // Size guide triggers
  [openSizeGuideBtn, storySizeBtn, footerSizeBtn, mobileSizeGuideBtn].forEach((btn) => {
    if (btn) btn.addEventListener("click", openSizeModal);
  });

  // Search toggle & live filter
  if (searchToggleBtn && searchWrap && searchInput) {
    searchToggleBtn.addEventListener("click", () => {
      const isHidden = searchWrap.hasAttribute("hidden");
      if (isHidden) {
        searchWrap.removeAttribute("hidden");
        window.setTimeout(() => searchInput.focus(), 60);
      } else {
        searchWrap.setAttribute("hidden", "");
      }
    });
  }

  if (searchCloseBtn && searchWrap && searchInput) {
    searchCloseBtn.addEventListener("click", () => {
      searchWrap.setAttribute("hidden", "");
      if (searchQuery) {
        searchQuery = "";
        searchInput.value = "";
        renderProducts();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderProducts();
      if (searchQuery.trim().length > 0) {
        const productsSection = document.getElementById("proizvodi");
        if (productsSection) {
          const rect = productsSection.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.7) {
            scrollToSection("proizvodi");
          }
        }
      }
    });
  }

  // Hamburger & Cart drawer controls
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", () => {
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });
  }

  if (mobileDrawerClose) mobileDrawerClose.addEventListener("click", closeMobileDrawer);
  if (openCartBtn) openCartBtn.addEventListener("click", openCartDrawer);
  if (mobileCartShortcut) mobileCartShortcut.addEventListener("click", openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCartDrawer);

  if (backdrop) {
    backdrop.addEventListener("click", () => {
      closeMobileDrawer();
      closeCartDrawer();
    });
  }

  if (cartBody) {
    cartBody.addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-remove-cart]");
      if (removeBtn) {
        removeFromCart(removeBtn.getAttribute("data-remove-cart"));
      }
    });
  }

  // Newsletter Club Form
  if (clubForm && clubEmail && clubStatus) {
    clubForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = clubEmail.value.trim();
      if (!value || !value.includes("@")) {
        clubStatus.textContent = "Molimo unesite ispravnu email adresu.";
        return;
      }
      clubStatus.textContent = "Dobrodošli u Woof & Wear klub! Kod za 10% popusta (WOOF10) je poslat na vaš email.";
      clubEmail.value = "";
      showToast("Uspešna prijava u Woof & Wear klub!");
    });
  }

  // Escape key & desktop resize safety
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModals();
      closeMobileDrawer();
      closeCartDrawer();
      if (searchWrap && !searchWrap.hasAttribute("hidden")) {
        searchWrap.setAttribute("hidden", "");
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 880 && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
      closeMobileDrawer();
    }
  });

  // Initial Render
  renderProducts();
  renderCart();
})();
