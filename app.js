/* ==========================================================================
   BUNNA ROASTERY — Interactive Application Logic
   Vanilla ES6+, Zero Dependencies, Clean State Management
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    lang: "bunna_lang_v1",
    cart: "bunna_cart_v1",
  };

  const FREE_SHIPPING_THRESHOLD = 650;

  const I18N = {
    ar: {
      brandName: "بُنّة",
      navStory: "حكايتنا",
      navMenu: "القائمة",
      navBrew: "دليل التحضير",
      navNewsletter: "النشرة",
      cart: "السلة",
      heroKicker: "محمصة قهوة مختصة — القاهرة",
      heroTitle: "تحميص يومي يليق بأول فنجان في يومك",
      heroLead:
        "نختار محاصيل أحادية المصدر من مزارع إثيوبيا وكولومبيا واليمن، ونحمصها على دفعات صغيرة كل أسبوع عشان توصلك طازة بنكهتها الكاملة.",
      heroCtaPrimary: "تصفّح المحاصيل والمشروبات",
      heroCtaSecondary: "احسب وصفة التحضير",
      statOrigins: "مزارع معتمدة",
      statFresh: "تحميص طازج أسبوعياً",
      statScore: "متوسط تقييم SCA",
      storyLabel: "حكايتنا وحرفتنا",
      storyTitle: "من أول حبة خضراء لحد آخر رشفة",
      storyDesc:
        "في بُنّة، مش بس بنبيع قهوة — بنوثّق رحلة كل محصول ونختبر منحنى التحميص لكل دفعة قبل ما نقدمها لك.",
      storyP1Title: "شراء مباشر من المزارع",
      storyP1Desc: "بنشتغل مع مزارع صغيرة بتركز على الجودة والمعالجة النظيفة والتجارة العادلة.",
      storyP2Title: "تحميص بدفعات صغيرة",
      storyP2Desc: "كل طلب بيتحمص قبل الشحن بحد أقصى 48 ساعة عشان يحتفظ بالزيوت العطرية.",
      storyP3Title: "طحن مخصص لطريقة تحضيرك",
      storyP3Desc: "سواء حبوب كاملة، إسبريسو، V60، أو كنكة تركي — بنطحنها بدرجة الدقة المناسبة.",
      menuLabel: "القائمة المختارة",
      menuTitle: "محاصيل ومشروبات بُنّة",
      menuDesc: "اختار بين حبوب القهوة المختصة أو مشروباتنا اليومية، واضبط درجة الطحن والوزن قبل ما تضيف للسلة.",
      filterAll: "الكل",
      filterBeans: "حبوب محمصة",
      filterEspresso: "إسبريسو",
      filterFilter: "تقطير V60",
      filterCold: "قهوة باردة",
      currency: "ج.م",
      addToCart: "أضف للسلة",
      brewLabel: "تفاعل معنا",
      brewTitle: "حاسبة ومؤقّت التحضير",
      brewDesc: "اختار طريقتك المفضلة وعدد الأكواب، وهنحسب لك الوزن والمية ودرجة الحرارة بالمللي مع مؤقّت حي.",
      cupsTitle: "عدد الأكواب",
      cupsSub: "كوب قياسي ~250 مل",
      metricCoffee: "وزن القهوة",
      metricWater: "كمية الماء",
      metricTemp: "درجة الحرارة",
      metricRatio: "النسبة",
      timerStart: "ابدأ",
      timerPause: "إيقاف",
      timerReset: "إعادة",
      stepsTitle: "خطوات التحضير خطوة بخطوة",
      newsTitle: "خلي فنجانك الجاي على ذوقك",
      newsDesc: "اشترك في نشرة بُنّة وهنبعثلك تنبيه أول ما تنزل محاصيل موسمية جديدة وخصم 15% على أول طلب.",
      newsPlaceholder: "بريدك الإلكتروني",
      newsBtn: "اشترك الآن",
      newsError: "من فضلك اكتب بريد إلكتروني صحيح.",
      newsSuccess: "تم تسجيلك بنجاح! كود الخصم التجريبي: BUNNA15",
      footerDesc: "محمصة قهوة مختصة في قلب القاهرة — المعادي والزمالك.",
      footerLinksTitle: "استكشف",
      footerHoursTitle: "مواعيد العمل",
      footerHours1: "السبت – الأربعاء: 8 ص – 11 م",
      footerHours2: "الخميس – الجمعة: 8 ص – 12 ص",
      footerLocation: "شارع 9، المعادي — القاهرة",
      footerNote: "مشروع تجريبي للعرض وجاهز للنشر المباشر على Netlify.",
      cartTitle: "سلة طلباتك",
      cartEmpty: "سلتك فاضية حالياً. اختار محصولك الأول!",
      subtotal: "الإجمالي",
      checkout: "تأكيد الطلب (تجريبي)",
      checkoutNote: "هذه واجهة عرض — لا يتم خصم أي مبالغ حقيقية.",
      remove: "حذف",
      shippingFree: "مبروك! حصلت على شحن مجاني داخل القاهرة.",
      shippingLeft: "اضف بقيمة {amount} ج.م للحصول على شحن مجاني.",
      addedToast: "تمت إضافة «{name}» للسلة",
      checkoutToast: "تم استلام طلبك التجريبي بنجاح بإجمالي {total} ج.م ☕",
      grindWhole: "حبوب كاملة",
      grindEspresso: "ناعم (إسبريسو)",
      grindFilter: "متوسط (V60)",
      grindTurkish: "ناعم جداً (تركي)",
      weight250: "250 جم",
      weight500: "500 جم",
      weight1000: "1 كجم",
      sizeSingle: "حجم قياسي",
      sizeLarge: "حجم كبير",
    },
    en: {
      brandName: "BUNNA",
      navStory: "Our Story",
      navMenu: "Menu",
      navBrew: "Brew Guide",
      navNewsletter: "Journal",
      cart: "Cart",
      heroKicker: "Specialty Coffee Roastery — Cairo",
      heroTitle: "Small-batch roasting crafted for your first cup",
      heroLead:
        "We source single-origin harvests from Ethiopia, Colombia, and Yemen — roasted in small batches weekly so every bag arrives vibrant and fresh.",
      heroCtaPrimary: "Explore Beans & Drinks",
      heroCtaSecondary: "Brew Calculator",
      statOrigins: "Partner Farms",
      statFresh: "Weekly Small Batches",
      statScore: "Avg. SCA Score",
      storyLabel: "Our Craft",
      storyTitle: "From green cherry to final pour",
      storyDesc:
        "At Bunna, we trace every lot back to its grower and dial in a dedicated roast curve before sharing it with your cup.",
      storyP1Title: "Direct Farm Sourcing",
      storyP1Desc: "We partner directly with growers focused on clean processing and fair trade.",
      storyP2Title: "Roasted in Small Batches",
      storyP2Desc: "Every online order ships within 48 hours of roasting to lock in aromatics.",
      storyP3Title: "Custom Precision Grind",
      storyP3Desc: "Whole bean, Espresso, V60 filter, or fine Turkish — dialed for your setup.",
      menuLabel: "Curated Menu",
      menuTitle: "Bunna Harvests & Bar",
      menuDesc: "Browse single-origin beans and daily drinks. Choose grind size and bag weight before adding.",
      filterAll: "All",
      filterBeans: "Whole Beans",
      filterEspresso: "Espresso",
      filterFilter: "Filter / V60",
      filterCold: "Cold Brew",
      currency: "EGP",
      addToCart: "Add to Cart",
      brewLabel: "Interactive Tool",
      brewTitle: "Brew Ratio & Timer",
      brewDesc: "Pick your brewing method and cup count to calculate exact dose, water volume, temperature, and follow our live timer.",
      cupsTitle: "Number of Cups",
      cupsSub: "Standard cup ~250 ml",
      metricCoffee: "Coffee Dose",
      metricWater: "Water Volume",
      metricTemp: "Water Temp",
      metricRatio: "Brew Ratio",
      timerStart: "Start",
      timerPause: "Pause",
      timerReset: "Reset",
      stepsTitle: "Step-by-Step Guide",
      newsTitle: "First dibs on seasonal harvests",
      newsDesc: "Join the Bunna journal for fresh micro-lot drops and 15% off your first bag.",
      newsPlaceholder: "Your email address",
      newsBtn: "Subscribe",
      newsError: "Please enter a valid email address.",
      newsSuccess: "You are subscribed! Demo code: BUNNA15",
      footerDesc: "Specialty coffee roastery in Cairo — Maadi & Zamalek.",
      footerLinksTitle: "Explore",
      footerHoursTitle: "Opening Hours",
      footerHours1: "Sat – Wed: 8 AM – 11 PM",
      footerHours2: "Thu – Fri: 8 AM – 12 AM",
      footerLocation: "Road 9, Maadi — Cairo",
      footerNote: "Demo frontend project, pre-configured for Netlify deployment.",
      cartTitle: "Your Bag",
      cartEmpty: "Your bag is currently empty. Pick your first roast!",
      subtotal: "Subtotal",
      checkout: "Demo Checkout",
      checkoutNote: "Portfolio demo — no real payment is charged.",
      remove: "Remove",
      shippingFree: "Unlocked! Free delivery within Cairo.",
      shippingLeft: "Add {amount} EGP more for free Cairo delivery.",
      addedToast: "Added \"{name}\" to your bag",
      checkoutToast: "Demo order received! Total: {total} EGP",
      grindWhole: "Whole Bean",
      grindEspresso: "Fine (Espresso)",
      grindFilter: "Medium (V60)",
      grindTurkish: "Extra Fine (Turkish)",
      weight250: "250g",
      weight500: "500g",
      weight1000: "1kg",
      sizeSingle: "Regular",
      sizeLarge: "Large",
    },
  };

  const PRODUCTS = [
    {
      id: "yirgacheffe",
      category: "beans",
      roastLevel: 2,
      price: 380,
      image: "assets/beans.jpg",
      origin: "Ethiopia • Washed",
      tag: { ar: "الأكثر مبيعاً", en: "Bestseller" },
      name: { ar: "إثيوبيا يرجاشيف", en: "Ethiopia Yirgacheffe" },
      notes: { ar: "ياسمين، خوخ أبيض، قشر برتقال منعش", en: "Jasmine, white peach, bright citrus zest" },
      configurable: "bag",
    },
    {
      id: "huila",
      category: "beans",
      roastLevel: 3,
      price: 360,
      image: "assets/roaster.jpg",
      origin: "Colombia • Honey",
      tag: { ar: "محصول جديد", en: "New Harvest" },
      name: { ar: "كولومبيا هويلا", en: "Colombia Huila" },
      notes: { ar: "كراميل محمص، شوكولاتة بالحليب، تفاح أحمر", en: "Toasted caramel, milk chocolate, red apple" },
      configurable: "bag",
    },
    {
      id: "haraz",
      category: "beans",
      roastLevel: 4,
      price: 490,
      image: "assets/beans.jpg",
      origin: "Yemen • Natural",
      tag: { ar: "إصدار محدود", en: "Limited Lot" },
      name: { ar: "اليمن حراز", en: "Yemen Haraz" },
      notes: { ar: "تين مجفف، كاكاو داكن، هيل خفيف", en: "Dried fig, dark cocoa, gentle cardamom" },
      configurable: "bag",
    },
    {
      id: "cortado",
      category: "espresso",
      roastLevel: 4,
      price: 85,
      image: "assets/drinks.jpg",
      origin: "House Blend",
      tag: { ar: "ساخن", en: "Hot Bar" },
      name: { ar: "كورتادو بُنّة", en: "Bunna Cortado" },
      notes: { ar: "شوت دبل إسبريسو متوازن مع حليب مخملي دافئ", en: "Balanced double espresso with silky micro-foam" },
      configurable: "cup",
    },
    {
      id: "v60-pour",
      category: "filter",
      roastLevel: 2,
      price: 95,
      image: "assets/hero.jpg",
      origin: "Single Origin",
      tag: { ar: "تحضير يدوي", en: "Hand Pour" },
      name: { ar: "V60 تقطير يدوي", en: "Hand-Poured V60" },
      notes: { ar: "استخلاص نقي يبرز الفاكهية والزهور في المحصول", en: "Clean extraction highlighting floral & fruit clarity" },
      configurable: "cup",
    },
    {
      id: "cold-brew",
      category: "cold",
      roastLevel: 3,
      price: 110,
      image: "assets/drinks.jpg",
      origin: "18h Steep",
      tag: { ar: "بارد ومنعش", en: "Chilled" },
      name: { ar: "كولد برو 18 ساعة", en: "18h Cold Brew" },
      notes: { ar: "نقع بارد بطيء بطعم شوكولاتة ناعمة وحموضة منخفضة", en: "Slow cold-steeped with smooth cocoa and low acidity" },
      configurable: "cup",
    },
  ];

  const BREW_METHODS = {
    v60: {
      name: { ar: "V60 تقطير", en: "V60 Pour Over" },
      sub: { ar: "نقي وزهري", en: "Clean & floral" },
      coffeePerCup: 15,
      waterPerCup: 250,
      temp: "93°C",
      ratio: "1 : 16.5",
      seconds: 180,
      steps: {
        ar: [
          { t: "0:00", title: "الترطيب (Bloom)", desc: "صب ضعف وزن القهوة ماء ساخن وانتظر 45 ثانية لخروج الغازات." },
          { t: "0:45", title: "الصبة الأولى", desc: "صب بحركة دائرية هادية لحد 60% من إجمالي كمية الماء." },
          { t: "1:30", title: "الصبة الأخيرة", desc: "أكمل باقي الماء ببطء من المنتصف للأطراف." },
          { t: "3:00", title: "جاهز للتقديم", desc: "شيل الفلتر، حرك الإبريق بخفة، واستمتع بفنجانك." },
        ],
        en: [
          { t: "0:00", title: "Bloom", desc: "Pour twice the coffee weight in water and rest for 45 seconds." },
          { t: "0:45", title: "First Pour", desc: "Pour slowly in gentle concentric circles up to 60% total water." },
          { t: "1:30", title: "Final Pour", desc: "Add the remaining water evenly to finish extraction." },
          { t: "3:00", title: "Serve", desc: "Remove the dripper, give the carafe a swirl, and enjoy." },
        ],
      },
    },
    french: {
      name: { ar: "فرنش برس", en: "French Press" },
      sub: { ar: "قوام غني", en: "Full-bodied" },
      coffeePerCup: 18,
      waterPerCup: 250,
      temp: "94°C",
      ratio: "1 : 14",
      seconds: 240,
      steps: {
        ar: [
          { t: "0:00", title: "إضافة القهوة والماء", desc: "استخدم طحنة خشنة وصب كامل كمية الماء مرة واحدة." },
          { t: "1:00", title: "تقليب خفيف", desc: "قلّب السطح بلطف واغطّي الفرنش برس بدون ضغط." },
          { t: "4:00", title: "اكسر الطبقة واضغط", desc: "اكسر القشرة العلوية واضغط المكبس ببطء للأسفل." },
          { t: "4:15", title: "صب فوراً", desc: "صب القهوة في الفناجين عشان ما تكملش استخلاص وتزيد مرارتها." },
        ],
        en: [
          { t: "0:00", title: "Add & Steep", desc: "Use coarse grounds and pour all water evenly." },
          { t: "1:00", title: "Gentle Stir", desc: "Stir once and place the lid without plunging yet." },
          { t: "4:00", title: "Break & Plunge", desc: "Break the crust and slowly press the plunger down." },
          { t: "4:15", title: "Decant", desc: "Pour immediately to avoid over-extraction." },
        ],
      },
    },
    aeropress: {
      name: { ar: "إيروبرس", en: "AeroPress" },
      sub: { ar: "مرن وسريع", en: "Balanced & fast" },
      coffeePerCup: 14,
      waterPerCup: 220,
      temp: "88°C",
      ratio: "1 : 15.5",
      seconds: 120,
      steps: {
        ar: [
          { t: "0:00", title: "الصب والتقليب", desc: "صب الماء مع طحنة متوسطة ناعمة وقلّب 5 مرات." },
          { t: "0:30", title: "النقع السريع", desc: "ركّب المكبس بخفة فوق القهوة وسيبها تستخلص." },
          { t: "1:20", title: "الضغط الثابت", desc: "اضغط بثبات لمدة 35 ثانية لحد ما تسمع صوت الهس الخفيف." },
          { t: "2:00", title: "جاهز", desc: "قوام كريمي نظيف تقدر تخففه بماء ساخن أو تشربه مركز." },
        ],
        en: [
          { t: "0:00", title: "Pour & Stir", desc: "Add water over medium-fine grounds and stir 5 times." },
          { t: "0:30", title: "Steep", desc: "Insert plunger lightly to seal and let steep." },
          { t: "1:20", title: "Steady Press", desc: "Press evenly for ~35 seconds until a gentle hiss." },
          { t: "2:00", title: "Enjoy", desc: "Smooth, syrupy cup ready straight or topped with hot water." },
        ],
      },
    },
    espresso: {
      name: { ar: "إسبريسو", en: "Espresso" },
      sub: { ar: "كثيف ومركز", en: "Bold & syrupy" },
      coffeePerCup: 18,
      waterPerCup: 36,
      temp: "93°C",
      ratio: "1 : 2",
      seconds: 28,
      steps: {
        ar: [
          { t: "0:00", title: "الطحن والكبس", desc: "18 جم طحنة ناعمة مع توزيع متساوي وكبس مستقيم." },
          { t: "0:05", title: "بداية النزول", desc: "تبدأ أول قطرات كثيفة بلون البندق الغامق." },
          { t: "0:15", title: "تدفق متوازن", desc: "استخلاص ناعم ومستمر بقوام شبيه بالعسل الدافئ." },
          { t: "0:28", title: "إيقاف الاستخلاص", desc: "الهدف 36 جم إسبريسو بكريمة ذهبية متماسكة." },
        ],
        en: [
          { t: "0:00", title: "Dose & Tamp", desc: "18g fine grind, evenly distributed and tamped level." },
          { t: "0:05", title: "First Drops", desc: "Dark hazelnut drops emerge under 9-bar pressure." },
          { t: "0:15", title: "Sweet Flow", desc: "Warm honey-like stream with steady flow rate." },
          { t: "0:28", title: "Cut the Shot", desc: "Target 36g yield topped with tiger-striped crema." },
        ],
      },
    },
  };

  // App state
  const state = {
    lang: loadStorage(STORAGE_KEYS.lang, "ar"),
    filter: "all",
    method: "v60",
    cups: 2,
    timerRemaining: BREW_METHODS.v60.seconds,
    timerId: null,
    cart: loadStorage(STORAGE_KEYS.cart, []),
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors in restricted browsing contexts
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  let toastTimeout = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.placeholder = t(key);
    });

    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = state.lang === "ar" ? "EN" : "AR";

    renderProducts();
    renderBrewGuide();
    renderCart();
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const list =
      state.filter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === state.filter);

    grid.innerHTML = list
      .map((p) => {
        const dots = Array.from({ length: 5 }, (_, i) => {
          return `<span class="roast-dot ${i < p.roastLevel ? "filled" : ""}"></span>`;
        }).join("");

        const optionControls =
          p.configurable === "bag"
            ? `
              <div class="product-options">
                <select id="grind-${p.id}" aria-label="Grind">
                  <option value="grindWhole">${t("grindWhole")}</option>
                  <option value="grindFilter">${t("grindFilter")}</option>
                  <option value="grindEspresso">${t("grindEspresso")}</option>
                  <option value="grindTurkish">${t("grindTurkish")}</option>
                </select>
                <select id="weight-${p.id}" data-price-select="${p.id}" aria-label="Weight">
                  <option value="1" data-label-key="weight250">${t("weight250")}</option>
                  <option value="1.85" data-label-key="weight500">${t("weight500")}</option>
                  <option value="3.5" data-label-key="weight1000">${t("weight1000")}</option>
                </select>
              </div>
            `
            : `
              <div class="product-options">
                <select id="size-${p.id}" data-price-select="${p.id}" aria-label="Size">
                  <option value="1" data-label-key="sizeSingle">${t("sizeSingle")}</option>
                  <option value="1.25" data-label-key="sizeLarge">${t("sizeLarge")}</option>
                </select>
              </div>
            `;

        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-img-wrap">
              <img src="${p.image}" alt="${p.name[state.lang]}" loading="lazy" />
              <span class="product-tag">${p.tag[state.lang]}</span>
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span class="product-origin">${p.origin}</span>
                <span class="roast-dots" title="Roast ${p.roastLevel}/5">${dots}</span>
              </div>
              <h3 class="product-title">${p.name[state.lang]}</h3>
              <p class="product-notes">${p.notes[state.lang]}</p>
              ${optionControls}
              <div class="product-footer">
                <span class="product-price" id="price-${p.id}">${p.price} <small>${t("currency")}</small></span>
                <button type="button" class="add-btn" data-add-id="${p.id}">${t("addToCart")}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-price-select]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const id = sel.getAttribute("data-price-select");
        const prod = PRODUCTS.find((p) => p.id === id);
        if (!prod) return;
        const unitPrice = Math.round(prod.price * Number(sel.value));
        const priceEl = document.getElementById(`price-${id}`);
        if (priceEl) priceEl.innerHTML = `${unitPrice} <small>${t("currency")}</small>`;
      });
    });

    grid.querySelectorAll("[data-add-id]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add-id")));
    });
  }

  function addToCart(productId) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;

    let optionKey = "sizeSingle";
    let grindKey = null;
    let multiplier = 1;

    if (prod.configurable === "bag") {
      const grindEl = document.getElementById(`grind-${productId}`);
      const weightEl = document.getElementById(`weight-${productId}`);
      grindKey = grindEl ? grindEl.value : "grindWhole";
      multiplier = weightEl ? Number(weightEl.value) : 1;
      const selectedOpt = weightEl ? weightEl.options[weightEl.selectedIndex] : null;
      optionKey = selectedOpt ? selectedOpt.getAttribute("data-label-key") : "weight250";
    } else {
      const sizeEl = document.getElementById(`size-${productId}`);
      multiplier = sizeEl ? Number(sizeEl.value) : 1;
      const selectedOpt = sizeEl ? sizeEl.options[sizeEl.selectedIndex] : null;
      optionKey = selectedOpt ? selectedOpt.getAttribute("data-label-key") : "sizeSingle";
    }

    const unitPrice = Math.round(prod.price * multiplier);
    const cartKey = `${productId}_${optionKey}_${grindKey || "cup"}`;
    const existing = state.cart.find((item) => item.key === cartKey);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key: cartKey,
        productId,
        optionKey,
        grindKey,
        unitPrice,
        qty: 1,
      });
    }

    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
    showToast(t("addedToast").replace("{name}", prod.name[state.lang]));
  }

  function renderCart() {
    const badge = document.getElementById("cartBadge");
    const itemsEl = document.getElementById("cartItems");
    const subtotalEl = document.getElementById("cartSubtotal");
    const shipText = document.getElementById("shippingText");
    const shipFill = document.getElementById("shippingFill");

    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

    if (badge) badge.textContent = totalQty;
    if (subtotalEl) subtotalEl.textContent = `${subtotal} ${t("currency")}`;

    if (shipText && shipFill) {
      const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      shipFill.style.width = `${pct}%`;
      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        shipText.textContent = t("shippingFree");
      } else {
        const diff = FREE_SHIPPING_THRESHOLD - subtotal;
        shipText.textContent = t("shippingLeft").replace("{amount}", diff);
      }
    }

    if (!itemsEl) return;

    if (state.cart.length === 0) {
      itemsEl.innerHTML = `<div class="cart-empty">${t("cartEmpty")}</div>`;
      return;
    }

    itemsEl.innerHTML = state.cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        if (!prod) return "";
        const metaParts = [t(item.optionKey)];
        if (item.grindKey) metaParts.push(t(item.grindKey));

        return `
          <div class="cart-item">
            <img src="${prod.image}" alt="${prod.name[state.lang]}" />
            <div>
              <div class="cart-item-top">
                <h4>${prod.name[state.lang]}</h4>
                <button type="button" class="remove-btn" data-remove="${item.key}">${t("remove")}</button>
              </div>
              <div class="cart-item-meta">${metaParts.join(" · ")}</div>
              <div class="cart-item-bottom">
                <div class="qty-mini">
                  <button type="button" data-qty-delta="-1" data-key="${item.key}" aria-label="Decrease">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-delta="1" data-key="${item.key}" aria-label="Increase">+</button>
                </div>
                <strong>${item.unitPrice * item.qty} ${t("currency")}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    itemsEl.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-remove");
        state.cart = state.cart.filter((i) => i.key !== key);
        saveStorage(STORAGE_KEYS.cart, state.cart);
        renderCart();
      });
    });

    itemsEl.querySelectorAll("[data-qty-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-key");
        const delta = Number(btn.getAttribute("data-qty-delta"));
        const target = state.cart.find((i) => i.key === key);
        if (!target) return;
        target.qty += delta;
        if (target.qty <= 0) {
          state.cart = state.cart.filter((i) => i.key !== key);
        }
        saveStorage(STORAGE_KEYS.cart, state.cart);
        renderCart();
      });
    });
  }

  function renderBrewGuide() {
    const tabsEl = document.getElementById("methodTabs");
    const stepsEl = document.getElementById("brewSteps");
    const cupsVal = document.getElementById("cupsValue");
    const mCoffee = document.getElementById("metricCoffee");
    const mWater = document.getElementById("metricWater");
    const mTemp = document.getElementById("metricTemp");
    const mRatio = document.getElementById("metricRatio");
    const timerDisplay = document.getElementById("timerDisplay");
    const timerStart = document.getElementById("timerStartBtn");

    if (tabsEl) {
      tabsEl.innerHTML = Object.entries(BREW_METHODS)
        .map(([key, m]) => {
          return `
            <button type="button" class="method-tab ${state.method === key ? "active" : ""}" data-method="${key}">
              <strong>${m.name[state.lang]}</strong>
              <span>${m.sub[state.lang]}</span>
            </button>
          `;
        })
        .join("");

      tabsEl.querySelectorAll("[data-method]").forEach((btn) => {
        btn.addEventListener("click", () => {
          stopTimer();
          state.method = btn.getAttribute("data-method");
          state.timerRemaining = BREW_METHODS[state.method].seconds;
          renderBrewGuide();
        });
      });
    }

    const method = BREW_METHODS[state.method];
    if (cupsVal) cupsVal.textContent = state.cups;
    if (mCoffee) mCoffee.textContent = `${method.coffeePerCup * state.cups} g`;
    if (mWater) mWater.textContent = `${method.waterPerCup * state.cups} ml`;
    if (mTemp) mTemp.textContent = method.temp;
    if (mRatio) mRatio.textContent = method.ratio;
    if (timerDisplay) timerDisplay.textContent = formatTime(state.timerRemaining);
    if (timerStart) timerStart.textContent = state.timerId ? t("timerPause") : t("timerStart");

    if (stepsEl) {
      stepsEl.innerHTML = method.steps[state.lang]
        .map(
          (step) => `
          <li class="brew-step">
            <span class="step-time">${step.t}</span>
            <p><strong>${step.title} — </strong>${step.desc}</p>
          </li>
        `
        )
        .join("");
    }
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function toggleTimer() {
    if (state.timerId) {
      stopTimer();
      renderBrewGuide();
      return;
    }

    if (state.timerRemaining <= 0) {
      state.timerRemaining = BREW_METHODS[state.method].seconds;
    }

    state.timerId = setInterval(() => {
      state.timerRemaining -= 1;
      const display = document.getElementById("timerDisplay");
      if (display) display.textContent = formatTime(Math.max(0, state.timerRemaining));
      if (state.timerRemaining <= 0) {
        stopTimer();
        showToast(state.lang === "ar" ? "القهوة جاهزة — بالهنا!" : "Brew complete — enjoy your cup!");
        renderBrewGuide();
      }
    }, 1000);
    renderBrewGuide();
  }

  function setDrawerOpen(open) {
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (!drawer || !backdrop) return;
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
  }

  function init() {
    // Scroll header border
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 18);
    });

    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => navLinks.classList.remove("open"));
      });
    }

    // Language toggle
    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "ar" ? "en" : "ar";
        saveStorage(STORAGE_KEYS.lang, state.lang);
        applyLanguage();
      });
    }

    // Menu filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.filter = btn.getAttribute("data-filter");
        renderProducts();
      });
    });

    // Brew stepper
    const cupsMinus = document.getElementById("cupsMinus");
    const cupsPlus = document.getElementById("cupsPlus");
    if (cupsMinus) {
      cupsMinus.addEventListener("click", () => {
        state.cups = Math.max(1, state.cups - 1);
        renderBrewGuide();
      });
    }
    if (cupsPlus) {
      cupsPlus.addEventListener("click", () => {
        state.cups = Math.min(6, state.cups + 1);
        renderBrewGuide();
      });
    }

    // Timer controls
    const timerStartBtn = document.getElementById("timerStartBtn");
    const timerResetBtn = document.getElementById("timerResetBtn");
    if (timerStartBtn) timerStartBtn.addEventListener("click", toggleTimer);
    if (timerResetBtn) {
      timerResetBtn.addEventListener("click", () => {
        stopTimer();
        state.timerRemaining = BREW_METHODS[state.method].seconds;
        renderBrewGuide();
      });
    }

    // Cart drawer
    const cartOpenBtn = document.getElementById("cartOpenBtn");
    const cartCloseBtn = document.getElementById("cartCloseBtn");
    const backdrop = document.getElementById("drawerBackdrop");
    if (cartOpenBtn) cartOpenBtn.addEventListener("click", () => setDrawerOpen(true));
    if (cartCloseBtn) cartCloseBtn.addEventListener("click", () => setDrawerOpen(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawerOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    });

    // Demo checkout
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        if (state.cart.length === 0) return;
        const total = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
        state.cart = [];
        saveStorage(STORAGE_KEYS.cart, state.cart);
        renderCart();
        setDrawerOpen(false);
        showToast(t("checkoutToast").replace("{total}", total));
      });
    }

    // Newsletter validation
    const form = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("newsletterEmail");
    const msg = document.getElementById("newsletterMsg");
    if (form && emailInput && msg) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = emailInput.value.trim();
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        msg.className = "form-msg " + (ok ? "success" : "error");
        msg.textContent = ok ? t("newsSuccess") : t("newsError");
        if (ok) emailInput.value = "";
      });
    }

    applyLanguage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
