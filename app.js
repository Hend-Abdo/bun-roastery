/* ==========================================================================
   BUNNA ROASTERY
   Client-side state, i18n, cinematic hero reel, brew lab, and bag drawer
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    lang: "bunna_lang_v2",
    cart: "bunna_cart_v2",
  };

  const FREE_SHIPPING_THRESHOLD = 650;
  const REEL_DURATION_MS = 6500;
  // Set to "assets/hero-film.mp4" after adding a real H.264 MP4 file
  const HERO_VIDEO_URL = "";

  const I18N = {
    ar: {
      brandName: "بُنّة",
      navMenu: "المحاصيل",
      navStory: "الحكاية",
      navBrew: "التحضير",
      cart: "الحقيبة",
      heroLocation: "المعادي والزمالك، القاهرة",
      heroTitle: "قهوة محمصة بهدوء، لتفاصيل صباحك",
      heroCtaPrimary: "تصفح المحاصيل",
      heroCtaSecondary: "دليل التحضير",
      heroLead:
        "محاصيل موسمية أحادية المصدر من إثيوبيا وكولومبيا واليمن، نحمصها أسبوعياً على دفعات صغيرة.",
      storyLabel: "الحكاية",
      storyTitle: "مساحة هادئة لفنجان متوازن",
      storyDesc:
        "نختار كل محصول من مزرعته مباشرة، ونجرب منحنى التحميص حتى نصل إلى أوضح نكهة طبيعية في الحبة قبل ما توصلك بأيام قليلة من التحميص.",
      storyP1Title: "مصادر مباشرة وموسمية",
      storyP1Desc: "تعاون مستمر مع 14 مزرعة صغيرة في شرق أفريقيا وأمريكا اللاتينية واليمن.",
      storyP2Title: "تحميص أسبوعي طازج",
      storyP2Desc: "يشحن كل طلب خلال 48 ساعة من التحميص للحفاظ على العطر والنكهة.",
      storyP3Title: "طحن دقيق لعدتك",
      storyP3Desc: "حبوب كاملة أو مطحونة بدقة للإسبريسو والتقطير اليدوي والقهوة التركية.",
      menuLabel: "القائمة",
      menuTitle: "محاصيل ومشروبات اليوم",
      filterAll: "الكل",
      filterBeans: "حبوب محمصة",
      filterEspresso: "إسبريسو",
      filterFilter: "تقطير",
      filterCold: "بارد",
      currency: "ج.م",
      addToCart: "أضف للحقيبة",
      brewLabel: "مختبر التحضير",
      brewTitle: "حاسبة ومؤقّت الوصفة",
      brewDesc:
        "اختار طريقة التحضير وعدد الأكواب، وسنحسب لك الكميات المضبوطة مع مؤقت حي خطوة بخطوة.",
      cupsTitle: "عدد الأكواب",
      cupsSub: "كوب قياسي 250 مل تقريباً",
      metricCoffee: "القهوة",
      metricWater: "الماء",
      metricTemp: "الحرارة",
      metricRatio: "النسبة",
      timerStart: "ابدأ",
      timerPause: "إيقاف",
      timerReset: "إعادة",
      stepsTitle: "خطوات التحضير",
      newsTitle: "إصدارات الموسم في بريدك",
      newsDesc:
        "نرسل رسالة قصيرة فقط عند توفر محصول جديد، مع خصم 15% على أول طلب.",
      newsPlaceholder: "البريد الإلكتروني",
      newsBtn: "اشتراك",
      newsError: "يرجى إدخال بريد إلكتروني صحيح.",
      newsSuccess: "تم اشتراكك بنجاح. كود الخصم التجريبي: BUNNA15",
      footerDesc: "محمصة قهوة مختصة في المعادي والزمالك، القاهرة.",
      footerLinksTitle: "روابط",
      footerHoursTitle: "الزيارة",
      footerHours1: "السبت إلى الأربعاء، 8 ص حتى 11 م",
      footerHours2: "الخميس والجمعة، 8 ص حتى 12 ص",
      footerLocation: "شارع 9، المعادي، القاهرة",
      footerNote: "نسخة عرض واجهة أمامية",
      cartTitle: "حقيبة الطلبات",
      cartEmpty: "حقيبتك فارغة حالياً. اختار أول محصول لك.",
      subtotal: "الإجمالي",
      checkout: "إتمام الطلب التجريبي",
      checkoutNote: "واجهة عرض بدون دفع حقيقي",
      remove: "حذف",
      shippingFree: "تم تفعيل الشحن المجاني داخل القاهرة.",
      shippingLeft: "متبقي {amount} ج.م للشحن المجاني داخل القاهرة.",
      addedToast: "تمت إضافة {name} إلى الحقيبة",
      checkoutToast: "تم استلام طلبك التجريبي بإجمالي {total} ج.م",
      grindWhole: "حبوب كاملة",
      grindEspresso: "إسبريسو ناعم",
      grindFilter: "تقطير متوسط",
      grindTurkish: "تركي ناعم جداً",
      weight250: "250 جم",
      weight500: "500 جم",
      weight1000: "1 كجم",
      sizeSingle: "حجم قياسي",
      sizeLarge: "حجم كبير",
    },
    en: {
      brandName: "BUNNA",
      navMenu: "Shop",
      navStory: "Story",
      navBrew: "Brew",
      cart: "Bag",
      heroLocation: "Maadi & Zamalek, Cairo",
      heroTitle: "Quietly roasted for your morning ritual",
      heroCtaPrimary: "Shop Harvests",
      heroCtaSecondary: "Brew Guide",
      heroLead:
        "Seasonal single-origin lots from Ethiopia, Colombia, and Yemen, roasted weekly in small batches.",
      storyLabel: "Our Story",
      storyTitle: "A calm space built around balance",
      storyDesc:
        "We source every lot directly from its grower and tune each roast curve until the bean speaks clearly, shipped within days of roasting.",
      storyP1Title: "Direct seasonal sourcing",
      storyP1Desc: "Long-term partnerships across 14 small farms in East Africa, Latin America, and Yemen.",
      storyP2Title: "Small-batch weekly roasts",
      storyP2Desc: "Online orders dispatch within 48 hours of roasting to preserve aromatics.",
      storyP3Title: "Precision grind options",
      storyP3Desc: "Whole bean or freshly dialed for Espresso, Filter pour-over, or fine Turkish.",
      menuLabel: "Menu",
      menuTitle: "Current Harvests & Bar",
      filterAll: "All",
      filterBeans: "Beans",
      filterEspresso: "Espresso",
      filterFilter: "Filter",
      filterCold: "Cold",
      currency: "EGP",
      addToCart: "Add to Bag",
      brewLabel: "Brew Lab",
      brewTitle: "Ratio & Timer Guide",
      brewDesc:
        "Choose your brew method and cup count to calculate exact dose, water, temperature, and track every pour live.",
      cupsTitle: "Cups",
      cupsSub: "Standard cup around 250 ml",
      metricCoffee: "Coffee",
      metricWater: "Water",
      metricTemp: "Temp",
      metricRatio: "Ratio",
      timerStart: "Start",
      timerPause: "Pause",
      timerReset: "Reset",
      stepsTitle: "Method Steps",
      newsTitle: "Seasonal drops by email",
      newsDesc:
        "A short note only when a fresh micro-lot lands, plus 15% off your first bag.",
      newsPlaceholder: "Email address",
      newsBtn: "Join",
      newsError: "Please enter a valid email address.",
      newsSuccess: "Subscribed. Demo discount code: BUNNA15",
      footerDesc: "Specialty coffee roastery in Maadi and Zamalek, Cairo.",
      footerLinksTitle: "Explore",
      footerHoursTitle: "Visit",
      footerHours1: "Saturday to Wednesday, 8 AM to 11 PM",
      footerHours2: "Thursday and Friday, 8 AM to 12 AM",
      footerLocation: "Road 9, Maadi, Cairo",
      footerNote: "Frontend portfolio showcase",
      cartTitle: "Your Bag",
      cartEmpty: "Your bag is empty. Pick your first roast.",
      subtotal: "Subtotal",
      checkout: "Demo Checkout",
      checkoutNote: "Showcase interface without real payment",
      remove: "Remove",
      shippingFree: "Free Cairo delivery unlocked.",
      shippingLeft: "Add {amount} EGP for free Cairo delivery.",
      addedToast: "Added {name} to bag",
      checkoutToast: "Demo order received. Total {total} EGP",
      grindWhole: "Whole bean",
      grindEspresso: "Espresso fine",
      grindFilter: "Filter medium",
      grindTurkish: "Turkish extra fine",
      weight250: "250 g",
      weight500: "500 g",
      weight1000: "1 kg",
      sizeSingle: "Regular",
      sizeLarge: "Large",
    },
  };

  const REEL_CAPTIONS = [
    {
      ar: "استخلاص إسبريسو متوازن بكريمة ذهبية كثيفة من محمصة المعادي.",
      en: "Balanced bottomless espresso extraction pulled daily at our Maadi bar.",
    },
    {
      ar: "تقطير يدوي هادئ يبرز الروائح الزهرية والحلاوة الطبيعية لكل محصول.",
      en: "Slow hand pours designed to highlight floral clarity and natural sweetness.",
    },
    {
      ar: "مساحة مستوحاة من هدوء العمارة القاهرية وبساطة البار الإسكندنافي.",
      en: "A limewash and walnut space built for unhurried mornings in Cairo.",
    },
    {
      ar: "تحميص طازج بدفعات صغيرة كل أسبوع للحفاظ على شخصية الحبة.",
      en: "Small-batch weekly roasting tuned carefully for each origin.",
    },
  ];

  const PRODUCTS = [
    {
      id: "yirgacheffe",
      category: "beans",
      roastLevel: 2,
      price: 380,
      image: "assets/beans.jpg",
      origin: "Ethiopia",
      process: "Washed",
      name: { ar: "إثيوبيا يرجاشيف", en: "Ethiopia Yirgacheffe" },
      notes: { ar: "ياسمين، خوخ أبيض، قشر برتقال", en: "Jasmine, white peach, citrus zest" },
      configurable: "bag",
    },
    {
      id: "huila",
      category: "beans",
      roastLevel: 3,
      price: 360,
      image: "assets/roaster.jpg",
      origin: "Colombia",
      process: "Honey",
      name: { ar: "كولومبيا هويلا", en: "Colombia Huila" },
      notes: { ar: "كراميل، شوكولاتة بالحليب، تفاح أحمر", en: "Caramel, milk chocolate, red apple" },
      configurable: "bag",
    },
    {
      id: "haraz",
      category: "beans",
      roastLevel: 4,
      price: 490,
      image: "assets/bar.jpg",
      origin: "Yemen",
      process: "Natural",
      name: { ar: "اليمن حراز", en: "Yemen Haraz" },
      notes: { ar: "تين مجفف، كاكاو داكن، هيل خفيف", en: "Dried fig, dark cocoa, soft cardamom" },
      configurable: "bag",
    },
    {
      id: "espresso-shot",
      category: "espresso",
      roastLevel: 4,
      price: 85,
      image: "assets/espresso.jpg",
      origin: "House Blend",
      process: "9 Bar",
      name: { ar: "دبل إسبريسو بُنّة", en: "Bunna Double Espresso" },
      notes: { ar: "بندق محمص، شوكولاتة داكنة، قوام مخملي", en: "Toasted hazelnut, dark cocoa, syrupy body" },
      configurable: "cup",
    },
    {
      id: "v60-pour",
      category: "filter",
      roastLevel: 2,
      price: 95,
      image: "assets/hero.jpg",
      origin: "Single Origin",
      process: "Pour Over",
      name: { ar: "تقطير V60 يدوي", en: "Hand-Poured V60" },
      notes: { ar: "كوب صافي بنوتات زهرية وفاكهية واضحة", en: "Clean cup with crisp floral and stone fruit notes" },
      configurable: "cup",
    },
    {
      id: "cold-brew",
      category: "cold",
      roastLevel: 3,
      price: 110,
      image: "assets/drinks.jpg",
      origin: "Cold Steep",
      process: "18 Hours",
      name: { ar: "كولد برو 18 ساعة", en: "18h Cold Brew" },
      notes: { ar: "نقع بارد بطيء بطعم شوكولاتة ناعمة", en: "Slow cold steep with smooth cocoa sweetness" },
      configurable: "cup",
    },
  ];

  const BREW_METHODS = {
    v60: {
      name: { ar: "تقطير V60", en: "V60" },
      coffeePerCup: 15,
      waterPerCup: 250,
      temp: "93°C",
      ratio: "1:16.5",
      seconds: 180,
      steps: {
        ar: [
          { t: "0:00", title: "الترطيب", desc: "صب ضعف وزن القهوة ماء ساخن وانتظر 45 ثانية." },
          { t: "0:45", title: "الصبة الأولى", desc: "صب بحركة دائرية هادئة حتى 60% من الماء." },
          { t: "1:30", title: "الصبة الثانية", desc: "أكمل باقي الماء ببطء من المنتصف للأطراف." },
          { t: "3:00", title: "التقديم", desc: "ارفع القمع، حرك الإبريق بخفة، وقدمها دافئة." },
        ],
        en: [
          { t: "0:00", title: "Bloom", desc: "Pour twice the coffee weight in water and rest for 45 seconds." },
          { t: "0:45", title: "First pour", desc: "Pour slowly in steady circles up to 60% total water." },
          { t: "1:30", title: "Second pour", desc: "Complete the remaining volume evenly to finish." },
          { t: "3:00", title: "Serve", desc: "Lift the dripper, swirl gently, and pour." },
        ],
      },
    },
    french: {
      name: { ar: "فرنش برس", en: "French Press" },
      coffeePerCup: 18,
      waterPerCup: 250,
      temp: "94°C",
      ratio: "1:14",
      seconds: 240,
      steps: {
        ar: [
          { t: "0:00", title: "النقع", desc: "أضف طحنة خشنة وصب كامل الماء مرة واحدة." },
          { t: "1:00", title: "التقليب", desc: "قلّب السطح بلطف وغطّ الإبريق بدون ضغط." },
          { t: "4:00", title: "الضغط", desc: "اكسر الطبقة العلوية واضغط المكبس ببطء للأسفل." },
          { t: "4:15", title: "الصب", desc: "اسكبها فوراً حتى لا تزيد المرارة مع الوقت." },
        ],
        en: [
          { t: "0:00", title: "Steep", desc: "Use coarse grounds and pour all water evenly." },
          { t: "1:00", title: "Stir", desc: "Stir lightly and rest the lid without plunging." },
          { t: "4:00", title: "Plunge", desc: "Break the crust and press down smoothly." },
          { t: "4:15", title: "Decant", desc: "Pour right away to avoid over-extraction." },
        ],
      },
    },
    aeropress: {
      name: { ar: "إيروبرس", en: "AeroPress" },
      coffeePerCup: 14,
      waterPerCup: 220,
      temp: "88°C",
      ratio: "1:15.5",
      seconds: 120,
      steps: {
        ar: [
          { t: "0:00", title: "الخلط", desc: "صب الماء فوق طحنة متوسطة ناعمة وقلب 5 مرات." },
          { t: "0:30", title: "الإغلاق", desc: "ركب المكبس بخفة للحفاظ على الحرارة والضغط." },
          { t: "1:20", title: "الكبس", desc: "اضغط بثبات لمدة 35 ثانية بهدوء." },
          { t: "2:00", title: "الاستمتاع", desc: "قوام متوازن يمكن شربه مركزاً أو مخففاً بماء دافئ." },
        ],
        en: [
          { t: "0:00", title: "Mix", desc: "Pour over medium-fine grounds and stir five times." },
          { t: "0:30", title: "Seal", desc: "Insert the plunger lightly to hold the brew." },
          { t: "1:20", title: "Press", desc: "Press evenly for around 35 seconds." },
          { t: "2:00", title: "Enjoy", desc: "Smooth body ready straight or lengthened with water." },
        ],
      },
    },
    espresso: {
      name: { ar: "إسبريسو", en: "Espresso" },
      coffeePerCup: 18,
      waterPerCup: 36,
      temp: "93°C",
      ratio: "1:2",
      seconds: 28,
      steps: {
        ar: [
          { t: "0:00", title: "التحضير", desc: "18 جم طحنة ناعمة مع توزيع متوازن وكبس مستقيم." },
          { t: "0:05", title: "أول قطرات", desc: "تبدأ الكريمة الكثيفة بالنزول بلون البندق." },
          { t: "0:15", title: "التدفق", desc: "استخلاص ناعم ومتصل بقوام يشبه العسل الدافئ." },
          { t: "0:28", title: "الإنهاء", desc: "الهدف 36 جم إسبريسو متوازن وكثيف." },
        ],
        en: [
          { t: "0:00", title: "Prep", desc: "18 g fine grind, distributed evenly and tamped level." },
          { t: "0:05", title: "First drops", desc: "Rich hazelnut drops appear at 9 bar." },
          { t: "0:15", title: "Flow", desc: "A steady warm stream with balanced gloss." },
          { t: "0:28", title: "Finish", desc: "Target 36 g yield with velvety crema." },
        ],
      },
    },
  };

  const state = {
    lang: loadStorage(STORAGE_KEYS.lang, "ar"),
    filter: "all",
    method: "v60",
    cups: 2,
    timerRemaining: BREW_METHODS.v60.seconds,
    timerId: null,
    reelIndex: 0,
    reelPaused: false,
    reelId: null,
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
      // safe fallback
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

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* Cinematic Hero Reel & Optional Real MP4 Auto-Loader */
  function initHeroReel() {
    const slides = Array.from(document.querySelectorAll(".reel-slide"));
    const dotsWrap = document.getElementById("reelDots");
    const captionEl = document.getElementById("reelCaption");
    const heroEl = document.getElementById("heroSection");
    const pauseBtn = document.getElementById("reelPauseBtn");
    const videoEl = document.getElementById("heroVideo");

    if (!slides.length || !dotsWrap) return;

    // Optional drop-in real MP4 support: set HERO_VIDEO_URL once assets/hero-film.mp4 is added
    if (videoEl && HERO_VIDEO_URL && !window.__BUNNA_ARTIFACT__) {
      videoEl.src = HERO_VIDEO_URL;
      videoEl.addEventListener("canplay", () => {
        videoEl.classList.add("ready");
        videoEl.play().catch(() => {});
      }, { once: true });
      videoEl.load();
    }

    function renderDots() {
      dotsWrap.innerHTML = slides
        .map((_, idx) => {
          const cls = idx < state.reelIndex ? "done" : idx === state.reelIndex ? "active" : "";
          return `<button type="button" class="reel-dot ${cls}" data-slide="${idx}" aria-label="Scene ${idx + 1}"><span></span></button>`;
        })
        .join("");

      dotsWrap.querySelectorAll("[data-slide]").forEach((btn) => {
        btn.addEventListener("click", () => {
          goToSlide(Number(btn.getAttribute("data-slide")));
        });
      });
    }

    function goToSlide(index) {
      state.reelIndex = (index + slides.length) % slides.length;
      slides.forEach((sl, idx) => {
        sl.classList.toggle("active", idx === state.reelIndex);
        if (idx === state.reelIndex) {
          const img = sl.querySelector("img");
          if (img) {
            img.style.animation = "none";
            void img.offsetWidth;
            img.style.animation = "";
          }
        }
      });
      if (captionEl && REEL_CAPTIONS[state.reelIndex]) {
        captionEl.textContent = REEL_CAPTIONS[state.reelIndex][state.lang];
      }
      renderDots();
      scheduleReel();
    }

    function scheduleReel() {
      clearTimeout(state.reelId);
      if (state.reelPaused) return;
      state.reelId = setTimeout(() => goToSlide(state.reelIndex + 1), REEL_DURATION_MS);
    }

    if (pauseBtn && heroEl) {
      pauseBtn.addEventListener("click", () => {
        state.reelPaused = !state.reelPaused;
        heroEl.classList.toggle("paused", state.reelPaused);
        pauseBtn.textContent = state.reelPaused
          ? (state.lang === "ar" ? "تشغيل" : "PLAY")
          : (state.lang === "ar" ? "إيقاف" : "PAUSE");
        if (videoEl && videoEl.classList.contains("ready")) {
          state.reelPaused ? videoEl.pause() : videoEl.play().catch(() => {});
        }
        if (state.reelPaused) {
          clearTimeout(state.reelId);
        } else {
          scheduleReel();
        }
      });
    }

    renderDots();
    scheduleReel();
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });

    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = state.lang === "ar" ? "EN" : "AR";

    const pauseBtn = document.getElementById("reelPauseBtn");
    if (pauseBtn) {
      pauseBtn.textContent = state.reelPaused
        ? (state.lang === "ar" ? "تشغيل" : "PLAY")
        : (state.lang === "ar" ? "إيقاف" : "PAUSE");
    }

    const captionEl = document.getElementById("reelCaption");
    if (captionEl && REEL_CAPTIONS[state.reelIndex]) {
      captionEl.textContent = REEL_CAPTIONS[state.reelIndex][state.lang];
    }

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
        const bars = Array.from({ length: 5 }, (_, i) => {
          return `<span class="roast-bar ${i < p.roastLevel ? "on" : ""}"></span>`;
        }).join("");

        const selects =
          p.configurable === "bag"
            ? `
              <div class="product-selects">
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
              <div class="product-selects single">
                <select id="size-${p.id}" data-price-select="${p.id}" aria-label="Size">
                  <option value="1" data-label-key="sizeSingle">${t("sizeSingle")}</option>
                  <option value="1.25" data-label-key="sizeLarge">${t("sizeLarge")}</option>
                </select>
              </div>
            `;

        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-media">
              <img src="${p.image}" alt="${p.name[state.lang]}" loading="lazy" />
            </div>
            <div class="product-top-row">
              <span class="product-origin">${p.origin}, ${p.process}</span>
              <span class="roast-meter" title="Roast ${p.roastLevel}/5">${bars}</span>
            </div>
            <h3 class="product-title">${p.name[state.lang]}</h3>
            <p class="product-notes">${p.notes[state.lang]}</p>
            ${selects}
            <div class="product-bottom">
              <span class="product-price" id="price-${p.id}">${p.price} <small>${t("currency")}</small></span>
              <button type="button" class="add-link" data-add-id="${p.id}">${t("addToCart")}</button>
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
      const opt = weightEl ? weightEl.options[weightEl.selectedIndex] : null;
      optionKey = opt ? opt.getAttribute("data-label-key") : "weight250";
    } else {
      const sizeEl = document.getElementById(`size-${productId}`);
      multiplier = sizeEl ? Number(sizeEl.value) : 1;
      const opt = sizeEl ? sizeEl.options[sizeEl.selectedIndex] : null;
      optionKey = opt ? opt.getAttribute("data-label-key") : "sizeSingle";
    }

    const unitPrice = Math.round(prod.price * multiplier);
    const key = `${productId}_${optionKey}_${grindKey || "cup"}`;
    const existing = state.cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ key, productId, optionKey, grindKey, unitPrice, qty: 1 });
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

    const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = state.cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

    if (badge) badge.textContent = totalQty;
    if (subtotalEl) subtotalEl.textContent = `${subtotal} ${t("currency")}`;

    if (shipText && shipFill) {
      const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      shipFill.style.width = `${pct}%`;
      shipText.textContent =
        subtotal >= FREE_SHIPPING_THRESHOLD
          ? t("shippingFree")
          : t("shippingLeft").replace("{amount}", FREE_SHIPPING_THRESHOLD - subtotal);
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
        const meta = item.grindKey
          ? `${t(item.optionKey)}, ${t(item.grindKey)}`
          : t(item.optionKey);

        return `
          <div class="cart-item">
            <img src="${prod.image}" alt="${prod.name[state.lang]}" />
            <div>
              <div class="cart-item-top">
                <h4>${prod.name[state.lang]}</h4>
                <button type="button" class="remove-btn" data-remove="${item.key}">${t("remove")}</button>
              </div>
              <div class="cart-item-meta">${meta}</div>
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
        state.cart = state.cart.filter((i) => i.key !== btn.getAttribute("data-remove"));
        saveStorage(STORAGE_KEYS.cart, state.cart);
        renderCart();
      });
    });

    itemsEl.querySelectorAll("[data-qty-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-key");
        const target = state.cart.find((i) => i.key === key);
        if (!target) return;
        target.qty += Number(btn.getAttribute("data-qty-delta"));
        if (target.qty <= 0) state.cart = state.cart.filter((i) => i.key !== key);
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
    const timerFill = document.getElementById("timerFill");
    const timerStart = document.getElementById("timerStartBtn");

    if (tabsEl) {
      tabsEl.innerHTML = Object.entries(BREW_METHODS)
        .map(
          ([key, m]) =>
            `<button type="button" class="method-tab ${state.method === key ? "active" : ""}" data-method="${key}">${m.name[state.lang]}</button>`
        )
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
    if (timerFill) {
      const done = ((method.seconds - state.timerRemaining) / method.seconds) * 100;
      timerFill.style.width = `${Math.max(0, Math.min(100, done))}%`;
    }

    if (stepsEl) {
      stepsEl.innerHTML = method.steps[state.lang]
        .map(
          (step) => `
          <li class="brew-step">
            <span class="step-time">${step.t}</span>
            <div>
              <span class="step-title">${step.title}</span>
              <p>${step.desc}</p>
            </div>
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

    const total = BREW_METHODS[state.method].seconds;
    if (state.timerRemaining <= 0) state.timerRemaining = total;

    state.timerId = setInterval(() => {
      state.timerRemaining -= 1;
      const display = document.getElementById("timerDisplay");
      const fill = document.getElementById("timerFill");
      if (display) display.textContent = formatTime(Math.max(0, state.timerRemaining));
      if (fill) fill.style.width = `${Math.min(100, ((total - state.timerRemaining) / total) * 100)}%`;

      if (state.timerRemaining <= 0) {
        stopTimer();
        showToast(state.lang === "ar" ? "انتهى وقت التحضير. بالهنا" : "Brew complete. Enjoy your cup.");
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
    const header = document.getElementById("siteHeader");
    const syncHeader = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks && header) {
      menuToggle.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        header.classList.toggle("menu-open", open);
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("open");
          header.classList.remove("menu-open");
        });
      });
    }

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "ar" ? "en" : "ar";
        saveStorage(STORAGE_KEYS.lang, state.lang);
        applyLanguage();
      });
    }

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.filter = btn.getAttribute("data-filter");
        renderProducts();
      });
    });

    const cupsMinus = document.getElementById("cupsMinus");
    const cupsPlus = document.getElementById("cupsPlus");
    if (cupsMinus) cupsMinus.addEventListener("click", () => { state.cups = Math.max(1, state.cups - 1); renderBrewGuide(); });
    if (cupsPlus) cupsPlus.addEventListener("click", () => { state.cups = Math.min(6, state.cups + 1); renderBrewGuide(); });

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

    const cartOpenBtn = document.getElementById("cartOpenBtn");
    const cartCloseBtn = document.getElementById("cartCloseBtn");
    const backdrop = document.getElementById("drawerBackdrop");
    if (cartOpenBtn) cartOpenBtn.addEventListener("click", () => setDrawerOpen(true));
    if (cartCloseBtn) cartCloseBtn.addEventListener("click", () => setDrawerOpen(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawerOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    });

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

    const form = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("newsletterEmail");
    const msg = document.getElementById("newsletterMsg");
    if (form && emailInput && msg) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = emailInput.value.trim();
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        msg.className = "form-msg " + (ok ? "ok" : "err");
        msg.textContent = ok ? t("newsSuccess") : t("newsError");
        if (ok) emailInput.value = "";
      });
    }

    applyLanguage();
    initHeroReel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
