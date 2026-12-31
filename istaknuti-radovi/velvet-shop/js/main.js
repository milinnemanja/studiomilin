/* ==========================================================================
   VELVET SHOP — Clean Beauty & Cosmetics Storefront (Vanilla JS)
   Hero karusel, 6 kategorija, filteri, pretraga, brzi pregled,
   lista želja i korpa sa promo kodom GLOW15 (-15%)
   ========================================================================== */

(() => {
  "use strict";

  const FREE_SHIPPING_THRESHOLD = 4000;
  const VALID_PROMO_CODE = "GLOW15";
  const PROMO_DISCOUNT_RATE = 0.15;

  const CATEGORY_LABELS = {
    all: "Svi proizvodi",
    akcija: "Na akciji",
    "nega-lica": "Nega lica",
    sminka: "Šminka",
    "nega-kose": "Nega kose",
    "nega-tela": "Nega tela",
    spf: "Zaštita od sunca",
    "poklon-setovi": "Poklon setovi"
  };

  const HERO_SLIDES = [
    {
      kicker: "NOVO U PONUDI",
      titleHtml: "Blistava koža.<br />Pravo samopouzdanje.",
      subtitle: "Čista kozmetika koja hrani, osvežava i naglašava tvoju prirodnu lepotu svakog dana.",
      ctaText: "KUPI ODMAH",
      filter: "all",
      image: "images/hero-banner.jpg"
    },
    {
      kicker: "OGRANIČENA AKCIJA · DO -30%",
      titleHtml: "Baršunasta nega.<br />Vidljivi rezultati.",
      subtitle: "Niacinamid, hijaluronska kiselina i botanički ekstrakti bez parabena i sulfata.",
      ctaText: "POGLEDAJ AKCIJU",
      filter: "akcija",
      image: "images/promo-lotion.jpg"
    },
    {
      kicker: "POKLON SETOVI",
      titleHtml: "Ritual sjaja.<br />Savršen poklon.",
      subtitle: "Pažljivo upakovane mini i full-size kolekcije za lice, usne i telo u luksuznim kutijama.",
      ctaText: "ISTRAŽI SETOVE",
      filter: "poklon-setovi",
      image: "images/cat-giftset.jpg"
    }
  ];

  const PRODUCTS = [
    {
      id: "salicylic-cleanser",
      name: "Gel za umivanje sa salicilnom kiselinom",
      category: "nega-lica",
      price: 1690,
      oldPrice: 2190,
      onSale: true,
      rating: 4.9,
      reviews: 125,
      image: "images/prod-cleanser.jpg",
      sizes: ["100 ml", "200 ml"],
      defaultSize: "100 ml",
      desc: "Nežan penasti gel sa 1% salicilne kiseline, kamilicom i aloe verom koji dubinski čisti pore bez isušivanja kože.",
      ingredients: "Ključni sastojci: Salicilna kiselina (BHA), ekstrakt kamilice, organska aloe vera, pantenol."
    },
    {
      id: "niacinamide-serum",
      name: "10% Niacinamid serum za lice",
      category: "nega-lica",
      price: 2590,
      oldPrice: 3290,
      onSale: true,
      rating: 4.9,
      reviews: 200,
      image: "images/prod-serum.jpg",
      sizes: ["30 ml", "50 ml"],
      defaultSize: "30 ml",
      desc: "Koncentrovani serum sa 10% niacinamida i cinkom koji ujednačava ten, smanjuje crvenilo i vraća prirodni staklasti sjaj.",
      ingredients: "Ključni sastojci: 10% Niacinamid, 1% Cink PCA, hijaluronska kiselina niske molekulske mase."
    },
    {
      id: "hydra-gel-moisturizer",
      name: "Hydra Intense gel-krema za lice",
      category: "nega-lica",
      price: 2290,
      oldPrice: 2890,
      onSale: true,
      rating: 4.8,
      reviews: 185,
      image: "images/prod-moisturizer.jpg",
      sizes: ["50 ml", "100 ml"],
      defaultSize: "50 ml",
      desc: "Lagana, svilenkasta gel-krema koja zaključava vlagu 72 sata, bez masnog traga — savršena kao podloga za šminku.",
      ingredients: "Ključni sastojci: Skvalan biljnog porekla, ceramidi NP, trostruki hijaluron, vitamin E."
    },
    {
      id: "velvet-matte-lipstick",
      name: "Velvet Matte baršunasti karmin",
      category: "sminka",
      price: 1390,
      oldPrice: null,
      onSale: false,
      rating: 4.8,
      reviews: 98,
      image: "images/prod-lipstick.jpg",
      sizes: ["Rose Mauve", "Nude Petal", "Berry Plum"],
      defaultSize: "Rose Mauve",
      desc: "Kremasti mat ruž obogaćen ši puterom i uljem jojobe koji klizi po usnama i pruža punu pigmentaciju bez zatezanja.",
      ingredients: "Ključni sastojci: Organski ši puter, hladno ceđeno ulje jojobe, prirodni mineralni pigmenti."
    },
    {
      id: "rose-eyeshadow-palette",
      name: "Velvet Nude paleta senki i karmina",
      category: "sminka",
      price: 3490,
      oldPrice: 4490,
      onSale: true,
      rating: 4.9,
      reviews: 142,
      image: "images/cat-makeup.jpg",
      sizes: ["Soft Rose Edit"],
      defaultSize: "Soft Rose Edit",
      desc: "Deveta svilenkasta paleta mat i šimer neutralnih tonova koji se stapaju jednim potezom četkice za dnevni i večernji izgled.",
      ingredients: "Ključni sastojci: Fino mleveni mineralni pigmenti, ulje slatkog badema, bez talka."
    },
    {
      id: "botanical-hair-duo",
      name: "Botanički šampon i balzam za sjaj",
      category: "nega-kose",
      price: 2790,
      oldPrice: null,
      onSale: false,
      rating: 4.8,
      reviews: 114,
      image: "images/cat-hair-body.jpg",
      sizes: ["2 × 250 ml", "2 × 500 ml"],
      defaultSize: "2 × 250 ml",
      desc: "Blaga formula bez sulfata sa uljem argana i ruzmarina koja jača koren, zaglađuje dlaku i vraća mekoću farbanoj kosi.",
      ingredients: "Ključni sastojci: Hladno ceđeni argan, hidrolizovani proteini pšenice, etarsko ulje ruzmarina."
    },
    {
      id: "brightening-body-lotion",
      name: "Brightening losion za telo sa vitaminom C",
      category: "nega-tela",
      price: 2190,
      oldPrice: 2990,
      onSale: true,
      rating: 4.9,
      reviews: 164,
      image: "images/promo-lotion.jpg",
      sizes: ["250 ml", "400 ml"],
      defaultSize: "250 ml",
      desc: "Baršunasti losion za telo sa stabilnim vitaminom C i ši puterom koji se trenutno upija i ostavlja kožu mekom i mirisnom.",
      ingredients: "Ključni sastojci: Stabilni vitamin C, nerafinisani ši puter, ulje slatkog badema."
    },
    {
      id: "invisible-spf50",
      name: "SPF 50+ nevidljivi fluid za lice",
      category: "spf",
      price: 2490,
      oldPrice: null,
      onSale: false,
      rating: 4.9,
      reviews: 153,
      image: "images/cat-suncare.jpg",
      sizes: ["50 ml"],
      defaultSize: "50 ml",
      desc: "Širokospektralna UVA/UVB zaštita bez belih tragova i peckanja očiju, sa satenskim prirodnim finišem za svakodnevno nošenje.",
      ingredients: "Ključni sastojci: Fotostabilni UV filteri nove generacije, ektoin, vitamin E, niacinamid."
    },
    {
      id: "velvet-glow-gift-set",
      name: "Velvet Glow luksuzni poklon set",
      category: "poklon-setovi",
      price: 4990,
      oldPrice: 6490,
      onSale: true,
      rating: 5.0,
      reviews: 87,
      image: "images/cat-giftset.jpg",
      sizes: ["4-delni set u kutiji"],
      defaultSize: "4-delni set u kutiji",
      desc: "Kompletna rutina u elegantnoj roze poklon kutiji: nežni čistač, niacinamid serum, hydra gel-krema i hranljivo ulje za usne.",
      ingredients: "Sadrži 4 najprodavanija clean-beauty proizvoda u putnim i standardnim pakovanjima."
    }
  ];

  // State
  let activeSlide = 0;
  let slideTimer = null;
  let activeFilter = "all";
  let searchQuery = "";
  let cart = [];
  let wishlist = new Set();
  let promoApplied = false;
  let activeQvProduct = null;
  let activeQvSize = "";
  let toastTimer = null;

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const heroImg = document.getElementById("heroImg");
  const heroKicker = document.getElementById("heroKicker");
  const heroTitle = document.getElementById("heroTitle");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const heroCtaBtn = document.getElementById("heroCtaBtn");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");
  const heroDots = document.getElementById("heroDots");

  const productsGrid = document.getElementById("productsGrid");
  const filterPills = document.getElementById("filterPills");
  const viewAllBtn = document.getElementById("viewAllBtn");
  const promoShopBtn = document.getElementById("promoShopBtn");

  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchBar = document.getElementById("searchBar");
  const searchInput = document.getElementById("searchInput");
  const searchCloseBtn = document.getElementById("searchCloseBtn");

  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");
  const mobileCartBtn = document.getElementById("mobileCartBtn");
  const mobileCartCount = document.getElementById("mobileCartCount");
  const mobileWishBtn = document.getElementById("mobileWishBtn");
  const mobileWishCount = document.getElementById("mobileWishCount");
  const backdrop = document.getElementById("backdrop");

  const openCartBtn = document.getElementById("openCartBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartBadge = document.getElementById("cartBadge");
  const cartDrawerCount = document.getElementById("cartDrawerCount");
  const cartBody = document.getElementById("cartBody");
  const cartFoot = document.getElementById("cartFoot");
  const cartPromoForm = document.getElementById("cartPromoForm");
  const cartPromoInput = document.getElementById("cartPromoInput");
  const cartPromoFeedback = document.getElementById("cartPromoFeedback");

  const openWishlistBtn = document.getElementById("openWishlistBtn");
  const wishlistDrawer = document.getElementById("wishlistDrawer");
  const wishlistCloseBtn = document.getElementById("wishlistCloseBtn");
  const wishlistBadge = document.getElementById("wishlistBadge");
  const wishlistDrawerCount = document.getElementById("wishlistDrawerCount");
  const wishlistBody = document.getElementById("wishlistBody");

  const quickViewModal = document.getElementById("quickViewModal");
  const qvImg = document.getElementById("qvImg");
  const qvCat = document.getElementById("qvCat");
  const qvTitle = document.getElementById("qvTitle");
  const qvRating = document.getElementById("qvRating");
  const qvPrice = document.getElementById("qvPrice");
  const qvDesc = document.getElementById("qvDesc");
  const qvIngredients = document.getElementById("qvIngredients");
  const qvSizes = document.getElementById("qvSizes");
  const qvAddCartBtn = document.getElementById("qvAddCartBtn");
  const qvWishBtn = document.getElementById("qvWishBtn");

  const contactModal = document.getElementById("contactModal");
  const openContactLink = document.getElementById("openContactLink");
  const footerContactBtn = document.getElementById("footerContactBtn");
  const mobileContactBtn = document.getElementById("mobileContactBtn");
  const contactForm = document.getElementById("contactForm");

  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterStatus = document.getElementById("newsletterStatus");
  const toastEl = document.getElementById("toast");

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function formatRSD(value) {
    return `${Math.round(value).toLocaleString("sr-RS")} RSD`;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2700);
  }

  function syncScrollLock() {
    const anyOpen =
      (mobileDrawer && mobileDrawer.classList.contains("is-open")) ||
      (cartDrawer && cartDrawer.classList.contains("is-open")) ||
      (wishlistDrawer && wishlistDrawer.classList.contains("is-open")) ||
      (quickViewModal && quickViewModal.classList.contains("is-open")) ||
      (contactModal && contactModal.classList.contains("is-open"));
    document.body.classList.toggle("no-scroll", Boolean(anyOpen));
  }

  function scrollToSection(id) {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const offset = siteHeader ? siteHeader.offsetHeight + 12 : 84;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     Hero Carousel
     ------------------------------------------------------------------------ */
  function renderHeroDots() {
    if (!heroDots) return;
    heroDots.innerHTML = HERO_SLIDES.map(
      (_, idx) => `
        <button
          type="button"
          class="hero-dot${idx === activeSlide ? " is-active" : ""}"
          data-hero-dot="${idx}"
          aria-label="Slajd ${idx + 1}"
          aria-selected="${idx === activeSlide ? "true" : "false"}"
        ></button>
      `
    ).join("");
  }

  function setHeroSlide(index) {
    activeSlide = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[activeSlide];
    if (heroImg) {
      heroImg.src = slide.image;
      heroImg.alt = slide.kicker;
    }
    if (heroKicker) heroKicker.textContent = slide.kicker;
    if (heroTitle) heroTitle.innerHTML = slide.titleHtml;
    if (heroSubtitle) heroSubtitle.textContent = slide.subtitle;
    if (heroCtaBtn) heroCtaBtn.textContent = slide.ctaText;
    renderHeroDots();
  }

  function restartHeroTimer() {
    window.clearInterval(slideTimer);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    slideTimer = window.setInterval(() => {
      setHeroSlide(activeSlide + 1);
    }, 5500);
  }

  /* ------------------------------------------------------------------------
     Products Grid & Filtering
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const catOk =
        activeFilter === "all" ||
        (activeFilter === "akcija" ? item.onSale : item.category === activeFilter);
      if (!catOk) return false;
      if (!q) return true;
      const catLabel = (CATEGORY_LABELS[item.category] || "").toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q) ||
        catLabel.includes(q)
      );
    });
  }

  function syncFilterPills() {
    if (!filterPills) return;
    filterPills.querySelectorAll(".filter-pill").forEach((pill) => {
      const match = pill.getAttribute("data-cat-filter") === activeFilter;
      pill.classList.toggle("is-active", match);
      pill.setAttribute("aria-selected", match ? "true" : "false");
    });
  }

  function renderProducts() {
    if (!productsGrid) return;
    const list = getFilteredProducts();

    if (list.length === 0) {
      productsGrid.innerHTML = `
        <div class="drawer-empty" style="grid-column: 1 / -1;">
          <p style="font-size: 16px; font-weight: 600; color: #4b2634; margin-bottom: 14px;">
            Nema proizvoda za pretragu „${searchQuery}“.
          </p>
          <button type="button" class="btn-mauve" id="emptyResetBtn">PRIKAŽI SVE PROIZVODE</button>
        </div>
      `;
      const resetBtn = document.getElementById("emptyResetBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeFilter = "all";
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
        const liked = wishlist.has(item.id);
        const discountPct = item.oldPrice
          ? Math.round((1 - item.price / item.oldPrice) * 100)
          : 0;
        return `
          <article class="prod-card">
            ${discountPct > 0 ? `<span class="prod-sale-pill">-${discountPct}%</span>` : ""}
            <button
              class="prod-wish-btn${liked ? " is-liked" : ""}"
              type="button"
              data-toggle-wish="${item.id}"
              aria-label="Sačuvaj ${item.name} u listu želja"
            >
              ${liked ? "&#9829;" : "&#9825;"}
            </button>
            <div class="prod-media" data-open-qv="${item.id}" role="button" tabindex="0" aria-label="Pogledaj detalje za ${item.name}">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
            </div>
            <h3 class="prod-title" data-open-qv="${item.id}">${item.name}</h3>
            <div class="prod-price-row">
              <span class="prod-price">${formatRSD(item.price)}</span>
              ${item.oldPrice ? `<span class="prod-old-price">${formatRSD(item.oldPrice)}</span>` : ""}
            </div>
            <div class="prod-rating" aria-label="Ocena ${item.rating} od 5">
              <span class="prod-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span>(${item.reviews})</span>
            </div>
            <button class="prod-add-btn" type="button" data-quick-add="${item.id}">
              DODAJ U KORPU
            </button>
          </article>
        `;
      })
      .join("");
  }

  function applyCategoryFilter(cat, shouldScroll) {
    activeFilter = cat || "all";
    syncFilterPills();
    renderProducts();
    if (shouldScroll) {
      scrollToSection("bestseleri");
    }
  }

  /* ------------------------------------------------------------------------
     Product Quick-View Modal
     ------------------------------------------------------------------------ */
  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !quickViewModal) return;

    activeQvProduct = product;
    activeQvSize = product.defaultSize || product.sizes[0] || "Standard";

    qvImg.src = product.image;
    qvImg.alt = product.name;
    qvCat.textContent = (CATEGORY_LABELS[product.category] || "VELVET SHOP").toUpperCase();
    qvTitle.textContent = product.name;
    qvRating.innerHTML = `<span class="prod-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> ${product.rating.toFixed(1)} (${product.reviews} recenzija)`;
    qvPrice.innerHTML = product.oldPrice
      ? `${formatRSD(product.price)} <span class="prod-old-price" style="font-size:15px;font-weight:400;margin-left:6px;">${formatRSD(product.oldPrice)}</span>`
      : formatRSD(product.price);
    qvDesc.textContent = product.desc;
    qvIngredients.textContent = product.ingredients;

    qvSizes.innerHTML = product.sizes
      .map(
        (size) => `
          <button
            type="button"
            class="qv-size-pill${size === activeQvSize ? " is-selected" : ""}"
            data-qv-size="${size}"
          >${size}</button>
        `
      )
      .join("");

    syncQuickViewWishBtn();
    quickViewModal.classList.add("is-open");
    quickViewModal.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  function syncQuickViewWishBtn() {
    if (!qvWishBtn || !activeQvProduct) return;
    const liked = wishlist.has(activeQvProduct.id);
    qvWishBtn.classList.toggle("is-liked", liked);
    qvWishBtn.innerHTML = liked ? "&#9829;" : "&#9825;";
  }

  function closeModals() {
    [quickViewModal, contactModal].forEach((m) => {
      if (!m) return;
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    syncScrollLock();
  }

  /* ------------------------------------------------------------------------
     Wishlist Drawer
     ------------------------------------------------------------------------ */
  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    if (wishlist.has(productId)) {
      wishlist.delete(productId);
      showToast(`Uklonjeno iz liste želja: ${product.name}`);
    } else {
      wishlist.add(productId);
      showToast(`Sačuvano u listu želja: ${product.name}`);
    }
    renderProducts();
    renderWishlist();
    syncQuickViewWishBtn();
  }

  function renderWishlist() {
    const count = wishlist.size;
    if (wishlistBadge) wishlistBadge.textContent = String(count);
    if (wishlistDrawerCount) wishlistDrawerCount.textContent = String(count);
    if (mobileWishCount) mobileWishCount.textContent = String(count);
    if (!wishlistBody) return;

    if (count === 0) {
      wishlistBody.innerHTML = `
        <div class="drawer-empty">
          <p style="font-size: 15px; font-weight: 600; color: #4b2634; margin-bottom: 6px;">Lista želja je prazna</p>
          <p style="font-size: 13px;">Klikni na srce na bilo kom proizvodu da ga sačuvaš za kasnije.</p>
        </div>
      `;
      return;
    }

    const items = PRODUCTS.filter((p) => wishlist.has(p.id));
    wishlistBody.innerHTML = items
      .map(
        (item) => `
          <div class="drawer-row">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <div class="drawer-row-title">${item.name}</div>
              <div class="drawer-row-meta">${formatRSD(item.price)}</div>
              <div class="drawer-row-bottom">
                <button class="btn-mauve" style="min-height:32px;padding:6px 12px;font-size:10px;" type="button" data-wish-to-cart="${item.id}">
                  DODAJ U KORPU
                </button>
                <button class="row-remove" type="button" data-toggle-wish="${item.id}">Ukloni</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Cart Drawer & GLOW15 Promo Code
     ------------------------------------------------------------------------ */
  function addToCart(productId, chosenSize) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const size = chosenSize || product.defaultSize || "Standard";
    const key = `${product.id}__${size}`;
    const existing = cart.find((c) => c.key === key);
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
    showToast(`Dodato u korpu: ${product.name}`);
  }

  function updateCartQty(key, delta) {
    const entry = cart.find((c) => c.key === key);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      cart = cart.filter((c) => c.key !== key);
    }
    renderCart();
  }

  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = promoApplied ? subtotal * PROMO_DISCOUNT_RATE : 0;
    const finalTotal = Math.max(0, subtotal - discount);

    if (cartBadge) cartBadge.textContent = String(totalItems);
    if (cartDrawerCount) cartDrawerCount.textContent = String(totalItems);
    if (mobileCartCount) mobileCartCount.textContent = String(totalItems);

    if (!cartBody || !cartFoot) return;

    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="drawer-empty">
          <p style="font-size: 15px; font-weight: 600; color: #4b2634; margin-bottom: 6px;">Tvoja korpa je prazna</p>
          <p style="font-size: 13px;">Dodaj omiljene proizvode i iskoristi kod <strong>GLOW15</strong> za 15% popusta.</p>
        </div>
      `;
      cartFoot.innerHTML = `
        <button class="btn-mauve btn-full" type="button" id="cartContinueBtn">NASTAVI KUPOVINU</button>
      `;
      const continueBtn = document.getElementById("cartContinueBtn");
      if (continueBtn) {
        continueBtn.addEventListener("click", () => {
          closeAllDrawers();
          scrollToSection("bestseleri");
        });
      }
      return;
    }

    cartBody.innerHTML = cart
      .map(
        (item) => `
          <div class="drawer-row">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <div class="drawer-row-title">${item.name}</div>
              <div class="drawer-row-meta">${item.size} &middot; ${formatRSD(item.price * item.qty)}</div>
              <div class="drawer-row-bottom">
                <div class="qty-control">
                  <button type="button" data-qty-minus="${item.key}" aria-label="Smanji količinu">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-plus="${item.key}" aria-label="Povećaj količinu">+</button>
                </div>
                <button class="row-remove" type="button" data-cart-remove="${item.key}">Ukloni</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - finalTotal);
    const shippingMsg =
      remaining === 0
        ? "Ostvarila si besplatnu dostavu širom Srbije!"
        : `Dodaj još ${formatRSD(remaining)} za besplatnu dostavu.`;

    cartFoot.innerHTML = `
      <p style="font-size: 12px; color: #9d6876; font-weight: 600; margin-bottom: 10px;">${shippingMsg}</p>
      <div class="cart-summary-line">
        <span>Međuzbir</span>
        <span>${formatRSD(subtotal)}</span>
      </div>
      ${
        promoApplied
          ? `<div class="cart-summary-line" style="color:#9d6876;font-weight:600;"><span>Promo kod (${VALID_PROMO_CODE} -15%)</span><span>-${formatRSD(discount)}</span></div>`
          : ""
      }
      <div class="cart-summary-total">
        <span>Ukupno</span>
        <span>${formatRSD(finalTotal)}</span>
      </div>
      <button class="btn-mauve btn-full" type="button" id="checkoutBtn">ZAVRŠI PORUDŽBINU</button>
    `;

    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        cart = [];
        promoApplied = false;
        if (cartPromoInput) cartPromoInput.value = "";
        if (cartPromoFeedback) cartPromoFeedback.textContent = "";
        renderCart();
        closeAllDrawers();
        showToast("Hvala! Tvoja Velvet Shop porudžbina je uspešno primljena.");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Drawer Management
     ------------------------------------------------------------------------ */
  function closeAllDrawers() {
    [mobileDrawer, cartDrawer, wishlistDrawer].forEach((d) => {
      if (!d) return;
      d.classList.remove("is-open");
      d.setAttribute("aria-hidden", "true");
    });
    if (hamburgerBtn) {
      hamburgerBtn.classList.remove("is-open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
    if (backdrop) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }
    syncScrollLock();
  }

  function openDrawer(drawerEl) {
    closeAllDrawers();
    if (!drawerEl) return;
    drawerEl.classList.add("is-open");
    drawerEl.setAttribute("aria-hidden", "false");
    if (drawerEl === mobileDrawer && hamburgerBtn) {
      hamburgerBtn.classList.add("is-open");
      hamburgerBtn.setAttribute("aria-expanded", "true");
    }
    if (backdrop) {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
    }
    syncScrollLock();
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  // Hero carousel controls
  if (heroPrevBtn) {
    heroPrevBtn.addEventListener("click", () => {
      setHeroSlide(activeSlide - 1);
      restartHeroTimer();
    });
  }

  if (heroNextBtn) {
    heroNextBtn.addEventListener("click", () => {
      setHeroSlide(activeSlide + 1);
      restartHeroTimer();
    });
  }

  if (heroDots) {
    heroDots.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-hero-dot]");
      if (!dot) return;
      setHeroSlide(Number(dot.getAttribute("data-hero-dot")));
      restartHeroTimer();
    });
  }

  if (heroCtaBtn) {
    heroCtaBtn.addEventListener("click", () => {
      const slide = HERO_SLIDES[activeSlide];
      applyCategoryFilter(slide.filter, true);
    });
  }

  // Smooth scrolling links
  document.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el === heroCtaBtn) return;
      e.preventDefault();
      closeAllDrawers();
      scrollToSection(el.getAttribute("data-scroll-to"));
      if (el.closest(".main-nav")) {
        document.querySelectorAll(".main-nav a").forEach((a) => {
          a.classList.toggle("is-active", a === el);
        });
      }
    });
  });

  // Category circles, filter pills, promo button, view all, footer categories
  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-cat-filter") || "all";
      const inPills = Boolean(btn.closest("#filterPills"));
      applyCategoryFilter(cat, !inPills);
    });
  });

  if (promoShopBtn) {
    promoShopBtn.addEventListener("click", () => applyCategoryFilter("akcija", true));
  }

  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      applyCategoryFilter("all", false);
    });
  }

  // Product grid delegated actions
  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) {
        toggleWishlist(wishBtn.getAttribute("data-toggle-wish"));
        return;
      }
      const addBtn = e.target.closest("[data-quick-add]");
      if (addBtn) {
        addToCart(addBtn.getAttribute("data-quick-add"));
        return;
      }
      const qvTrigger = e.target.closest("[data-open-qv]");
      if (qvTrigger) {
        openQuickView(qvTrigger.getAttribute("data-open-qv"));
      }
    });

    productsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const trigger = e.target.closest("[data-open-qv]");
        if (trigger) {
          e.preventDefault();
          openQuickView(trigger.getAttribute("data-open-qv"));
        }
      }
    });
  }

  // Quick-view modal interactions
  if (qvSizes) {
    qvSizes.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-qv-size]");
      if (!pill) return;
      activeQvSize = pill.getAttribute("data-qv-size") || activeQvSize;
      qvSizes.querySelectorAll(".qv-size-pill").forEach((b) => {
        b.classList.toggle("is-selected", b === pill);
      });
    });
  }

  if (qvAddCartBtn) {
    qvAddCartBtn.addEventListener("click", () => {
      if (!activeQvProduct) return;
      addToCart(activeQvProduct.id, activeQvSize);
      closeModals();
      openDrawer(cartDrawer);
    });
  }

  if (qvWishBtn) {
    qvWishBtn.addEventListener("click", () => {
      if (!activeQvProduct) return;
      toggleWishlist(activeQvProduct.id);
    });
  }

  // Search toggle & live filter
  if (searchToggleBtn && searchBar && searchInput) {
    searchToggleBtn.addEventListener("click", () => {
      const isHidden = searchBar.hasAttribute("hidden");
      if (isHidden) {
        searchBar.removeAttribute("hidden");
        window.setTimeout(() => searchInput.focus(), 50);
      } else {
        searchBar.setAttribute("hidden", "");
      }
    });
  }

  if (searchCloseBtn && searchBar && searchInput) {
    searchCloseBtn.addEventListener("click", () => {
      searchBar.setAttribute("hidden", "");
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
        const sec = document.getElementById("bestseleri");
        if (sec && sec.getBoundingClientRect().top > window.innerHeight * 0.72) {
          scrollToSection("bestseleri");
        }
      }
    });
  }

  // Drawer buttons
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", () => {
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        closeAllDrawers();
      } else {
        openDrawer(mobileDrawer);
      }
    });
  }

  if (mobileDrawerClose) mobileDrawerClose.addEventListener("click", closeAllDrawers);
  if (openCartBtn) openCartBtn.addEventListener("click", () => openDrawer(cartDrawer));
  if (mobileCartBtn) mobileCartBtn.addEventListener("click", () => openDrawer(cartDrawer));
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeAllDrawers);
  if (openWishlistBtn) openWishlistBtn.addEventListener("click", () => openDrawer(wishlistDrawer));
  if (mobileWishBtn) mobileWishBtn.addEventListener("click", () => openDrawer(wishlistDrawer));
  if (wishlistCloseBtn) wishlistCloseBtn.addEventListener("click", closeAllDrawers);
  if (backdrop) backdrop.addEventListener("click", closeAllDrawers);

  // Cart item quantity & remove
  if (cartBody) {
    cartBody.addEventListener("click", (e) => {
      const minus = e.target.closest("[data-qty-minus]");
      if (minus) {
        updateCartQty(minus.getAttribute("data-qty-minus"), -1);
        return;
      }
      const plus = e.target.closest("[data-qty-plus]");
      if (plus) {
        updateCartQty(plus.getAttribute("data-qty-plus"), 1);
        return;
      }
      const rem = e.target.closest("[data-cart-remove]");
      if (rem) {
        cart = cart.filter((c) => c.key !== rem.getAttribute("data-cart-remove"));
        renderCart();
      }
    });
  }

  // Promo code GLOW15
  if (cartPromoForm && cartPromoInput && cartPromoFeedback) {
    cartPromoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = cartPromoInput.value.trim().toUpperCase();
      if (code === VALID_PROMO_CODE) {
        promoApplied = true;
        cartPromoFeedback.textContent = "Kod GLOW15 je primenjen — 15% popusta na celu korpu!";
        renderCart();
      } else {
        promoApplied = false;
        cartPromoFeedback.textContent = "Neispravan kod. Probaj GLOW15 za 15% popusta.";
        renderCart();
      }
    });
  }

  // Wishlist drawer actions
  if (wishlistBody) {
    wishlistBody.addEventListener("click", (e) => {
      const toCart = e.target.closest("[data-wish-to-cart]");
      if (toCart) {
        addToCart(toCart.getAttribute("data-wish-to-cart"));
        openDrawer(cartDrawer);
        return;
      }
      const rem = e.target.closest("[data-toggle-wish]");
      if (rem) {
        toggleWishlist(rem.getAttribute("data-toggle-wish"));
      }
    });
  }

  // Contact modal & form
  [openContactLink, footerContactBtn, mobileContactBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => {
        closeAllDrawers();
        if (contactModal) {
          contactModal.classList.add("is-open");
          contactModal.setAttribute("aria-hidden", "false");
          syncScrollLock();
        }
      });
    }
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      closeModals();
      showToast("Hvala! Poruka je poslata Velvet Shop beauty timu.");
    });
  }

  document.querySelectorAll("[data-close-modal]").forEach((b) => {
    b.addEventListener("click", closeModals);
  });

  [quickViewModal, contactModal].forEach((m) => {
    if (!m) return;
    m.addEventListener("click", (e) => {
      if (e.target === m) closeModals();
    });
  });

  // Footer Newsletter
  if (newsletterForm && newsletterEmail && newsletterStatus) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterEmail.value.trim();
      if (!email || !email.includes("@")) {
        newsletterStatus.textContent = "Molimo unesi ispravnu email adresu.";
        return;
      }
      newsletterStatus.textContent = "Hvala na prijavi! Iskoristi kod GLOW15 za 15% popusta.";
      newsletterEmail.value = "";
      showToast("Uspešna prijava na Velvet Shop newsletter!");
    });
  }

  // Escape & desktop resize safety
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModals();
      closeAllDrawers();
      if (searchBar && !searchBar.hasAttribute("hidden")) {
        searchBar.setAttribute("hidden", "");
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920 && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
      closeAllDrawers();
    }
  });

  // Initial Render
  setHeroSlide(0);
  restartHeroTimer();
  renderProducts();
  renderWishlist();
  renderCart();
})();
