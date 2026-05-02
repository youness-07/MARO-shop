const STORE_PHONE = "393508154417";

const products = [
  {
    id: "argan-oil",
    emoji: "🌿",
    category: "wellness",
    price: 24.9,
    rating: 4.8,
    fr: {
      name: "Huile d'Argan Pure",
      short: "Huile naturelle pour cheveux, visage et barbe.",
      desc: "Une huile d'argan inspirée du sud marocain, idéale pour une routine naturelle et premium.",
      features: ["100% inspiration marocaine", "Format cadeau", "Parfait pour routine beauté"]
    },
    it: {
      name: "Olio di Argan Puro",
      short: "Olio naturale per capelli, viso e barba.",
      desc: "Olio di argan ispirato al sud del Marocco, perfetto per una routine naturale e premium.",
      features: ["Ispirazione marocchina", "Formato regalo", "Ideale per beauty routine"]
    },
    ar: {
      name: "زيت أركان طبيعي",
      short: "زيت للشعر والوجه واللحية.",
      desc: "زيت أركان مستوحى من جنوب المغرب، مناسب لروتين طبيعي وراقي.",
      features: ["ستايل مغربي", "مناسب كهدية", "للعناية اليومية"]
    }
  },
  {
    id: "tea-set",
    emoji: "🫖",
    category: "home",
    price: 49.9,
    rating: 4.9,
    fr: {
      name: "Set Thé Marocain",
      short: "Théière, verres et plateau pour servir le thé.",
      desc: "Un set élégant pour créer le rituel du thé marocain à la maison.",
      features: ["Ambiance salon marocain", "Idée cadeau", "Design décoratif"]
    },
    it: {
      name: "Set Tè Marocchino",
      short: "Teiera, bicchieri e vassoio per servire il tè.",
      desc: "Un set elegante per portare il rituale del tè marocchino a casa.",
      features: ["Atmosfera marocchina", "Idea regalo", "Design decorativo"]
    },
    ar: {
      name: "طقم أتاي مغربي",
      short: "براد، كيسان وصينية للتقديم.",
      desc: "طقم أنيق باش تعيش أجواء الأتاي المغربي فالدار.",
      features: ["أجواء مغربية", "مناسب كهدية", "ديكور زوين"]
    }
  },
  {
    id: "zellige-coasters",
    emoji: "🔷",
    category: "decor",
    price: 18.9,
    rating: 4.7,
    fr: {
      name: "Dessous de Verre Zellige",
      short: "Motifs géométriques inspirés de Fès et Marrakech.",
      desc: "Des accessoires déco pour ajouter une touche zellige à la table.",
      features: ["Motifs marocains", "Facile à vendre", "Petit prix"]
    },
    it: {
      name: "Sottobicchieri Zellige",
      short: "Motivi geometrici ispirati a Fès e Marrakech.",
      desc: "Accessori decorativi per aggiungere un tocco zellige alla tavola.",
      features: ["Motivi marocchini", "Facile da vendere", "Prezzo accessibile"]
    },
    ar: {
      name: "حاملات كؤوس زليج",
      short: "نقوش هندسية مستوحاة من فاس ومراكش.",
      desc: "إكسسوارات صغيرة كتزيد لمسة زليج للطابلة.",
      features: ["نقوش مغربية", "ساهل للبيع", "ثمن مناسب"]
    }
  },
  {
    id: "beni-rug",
    emoji: "🧶",
    category: "decor",
    price: 129.9,
    rating: 4.9,
    fr: {
      name: "Tapis Style Beni Ourain",
      short: "Tapis doux avec motif berbère minimaliste.",
      desc: "Une pièce forte pour donner chaleur et caractère à un salon moderne.",
      features: ["Style berbère", "Produit premium", "Maison & déco"]
    },
    it: {
      name: "Tappeto Stile Beni Ourain",
      short: "Tappeto morbido con motivo berbero minimal.",
      desc: "Un pezzo forte per dare calore e carattere a un salotto moderno.",
      features: ["Stile berbero", "Prodotto premium", "Casa & decor"]
    },
    ar: {
      name: "زرابي ستايل بني ورين",
      short: "زربية ناعمة بنقش أمازيغي بسيط.",
      desc: "قطعة قوية كتزيد الدفء والستايل لأي صالون.",
      features: ["ستايل أمازيغي", "منتج premium", "ديكور الدار"]
    }
  },
  {
    id: "lantern",
    emoji: "🏮",
    category: "decor",
    price: 39.9,
    rating: 4.6,
    fr: {
      name: "Lanterne Marrakech",
      short: "Lumière chaude avec motifs orientaux.",
      desc: "Une lanterne décorative pour créer une ambiance chaleureuse le soir.",
      features: ["Lumière douce", "Décoration salon", "Très visuel pour ads"]
    },
    it: {
      name: "Lanterna Marrakech",
      short: "Luce calda con motivi orientali.",
      desc: "Una lanterna decorativa per creare un'atmosfera calda la sera.",
      features: ["Luce morbida", "Decorazione salotto", "Ottima per ads"]
    },
    ar: {
      name: "فانوس مراكشي",
      short: "ضو دافئ بنقوش شرقية.",
      desc: "فانوس ديكور كيخلق أجواء زوينة فالليل.",
      features: ["ضو هادئ", "ديكور الصالون", "مزيان للإعلانات"]
    }
  },
  {
    id: "babouches",
    emoji: "👞",
    category: "fashion",
    price: 34.9,
    rating: 4.5,
    fr: {
      name: "Babouches Artisanales",
      short: "Chaussures marocaines confortables pour la maison.",
      desc: "Des babouches au style marocain, parfaites pour un look maison chic.",
      features: ["Confort maison", "Style traditionnel", "Plusieurs couleurs"]
    },
    it: {
      name: "Babouche Artigianali",
      short: "Calzature marocchine comode per casa.",
      desc: "Babouche in stile marocchino, perfette per un look casa elegante.",
      features: ["Comfort per casa", "Stile tradizionale", "Vari colori"]
    },
    ar: {
      name: "بلاغي مغربية",
      short: "صباط مغربي مريح للدار.",
      desc: "بلاغي بستايل مغربي، مناسبة للراحة واللباس فالدار.",
      features: ["راحة فالدار", "ستايل تقليدي", "ألوان مختلفة"]
    }
  },
  {
    id: "spice-box",
    emoji: "🌶️",
    category: "food",
    price: 22.9,
    rating: 4.8,
    fr: {
      name: "Coffret Épices Marocaines",
      short: "Ras el hanout, cumin, paprika et cannelle.",
      desc: "Un coffret pour préparer tajine, couscous et recettes marocaines.",
      features: ["Cuisine marocaine", "Bon produit cadeau", "Facile à expédier"]
    },
    it: {
      name: "Box Spezie Marocchine",
      short: "Ras el hanout, cumino, paprika e cannella.",
      desc: "Un kit per preparare tajine, couscous e ricette marocchine.",
      features: ["Cucina marocchina", "Ottima idea regalo", "Facile da spedire"]
    },
    ar: {
      name: "علبة عطرية مغربية",
      short: "راس الحانوت، كمون، تحميرة وقرفة.",
      desc: "علبة للتجربة ديال طاجين، كسكس ووصفات مغربية.",
      features: ["المطبخ المغربي", "هدية زوينة", "ساهلة فالإرسال"]
    }
  },
  {
    id: "palm-basket",
    emoji: "🧺",
    category: "decor",
    price: 27.9,
    rating: 4.6,
    fr: {
      name: "Panier Palmier Tressé",
      short: "Panier naturel pour plage, courses ou déco.",
      desc: "Un panier polyvalent avec look marocain naturel et tendance.",
      features: ["Eco-style", "Produit léger", "Usage quotidien"]
    },
    it: {
      name: "Cesto in Palma Intrecciata",
      short: "Cesto naturale per mare, spesa o decor.",
      desc: "Un cesto versatile con look marocchino naturale e trendy.",
      features: ["Eco-style", "Prodotto leggero", "Uso quotidiano"]
    },
    ar: {
      name: "قفة من الدوم",
      short: "قفة طبيعية للبحر، القشلة ولا الديكور.",
      desc: "قفة مغربية خفيفة وعملية بستايل طبيعي.",
      features: ["ستايل طبيعي", "خفيفة", "استعمال يومي"]
    }
  }
];

const translations = {
  fr: {
    top_banner: "Livraison disponible en Italie & France · Paiement à la livraison / WhatsApp",
    nav_home: "Accueil", nav_products: "Produits", nav_collections: "Collections", nav_about: "À propos", nav_contact: "Contact",
    hero_eyebrow: "Boutique inspirée du Maroc",
    hero_title: "Produits marocains authentiques pour une maison pleine de caractère.",
    hero_desc: "Une sélection élégante d'artisanat marocain : argan, zellige, tapis, lanternes, thé et accessoires — pensée pour l'Europe.",
    shop_now: "Voir les produits", discover_collections: "Découvrir les collections",
    trust_1: "🇲🇦 Style marocain", trust_2: "🚚 Livraison EU", trust_3: "💬 Commande WhatsApp",
    featured_badge: "Produit vedette", featured_title: "Rituel du Thé Marocain", featured_desc: "Théière artisanale, verres décorés et menthe sèche pour une ambiance marocaine authentique.",
    add_to_cart: "Ajouter au panier",
    benefit_1_title: "Ambiance premium", benefit_1_desc: "Un design chaud avec couleurs inspirées de Marrakech, du désert et du zellige.",
    benefit_2_title: "Catalogue flexible", benefit_2_desc: "Produits faciles à modifier dans le fichier JavaScript sans toucher au HTML.",
    benefit_3_title: "Panier simple", benefit_3_desc: "Panier local avec commande par WhatsApp, parfait pour une première démo.",
    products_eyebrow: "Catalogue", products_title: "Produits à vendre", products_desc: "Commence avec ces produits demo, puis on remplace par tes vrais produits, photos et prix.",
    search_placeholder: "Rechercher un produit...", all: "Tous", wellness: "Bien-être", home: "Maison", decor: "Décor", fashion: "Mode", food: "Cuisine",
    view: "Voir", collections_eyebrow: "Collections", collections_title: "Un thème 100% Maroc",
    col_1_title: "Artisanat", col_1_desc: "Pièces décoratives, zellige, poterie, paniers et objets faits main.",
    col_2_title: "Bien-être", col_2_desc: "Argan, savon noir, parfums d'ambiance et soins naturels.",
    col_3_title: "Thé & maison", col_3_desc: "Verres, plateaux, théières, lanternes et accessoires pour recevoir.",
    about_eyebrow: "Concept", about_title: "Une vitrine e-commerce prête pour tester le marché.",
    about_p1: "Ce site est une première version statique hébergée sur GitHub Pages. Il peut servir de vitrine pour tester les produits, recevoir les commandes par WhatsApp et préparer un futur Shopify/Stripe.",
    about_p2: "La prochaine étape sera d'ajouter tes vraies photos, les descriptions finales, les conditions de livraison, puis une solution de paiement.",
    stat_products: "Produits demo", stat_langs: "Langues", stat_checkout: "Checkout WhatsApp",
    contact_eyebrow: "Contact", contact_title: "Besoin d'un produit ou d'une commande spéciale ?", contact_desc: "Envoie un message et on prépare la commande. Le panier peut aussi générer un message WhatsApp automatiquement.",
    form_name: "Nom", form_message: "Message", send_message: "Préparer le message", form_ok: "Message prêt. Ouvre WhatsApp pour l'envoyer.", form_error: "Remplis tous les champs correctement.",
    cart_eyebrow: "Panier", cart_title: "Votre commande", total: "Total", checkout_whatsapp: "Commander sur WhatsApp", clear_cart: "Vider le panier", empty_cart: "Ton panier est vide.", footer_copy: "© 2026 Atlas Souk — Boutique marocaine demo."
  },
  it: {
    top_banner: "Consegna disponibile in Italia & Francia · Ordine via WhatsApp",
    nav_home: "Home", nav_products: "Prodotti", nav_collections: "Collezioni", nav_about: "Concept", nav_contact: "Contatto",
    hero_eyebrow: "Boutique ispirata al Marocco",
    hero_title: "Prodotti marocchini autentici per una casa piena di carattere.",
    hero_desc: "Una selezione elegante di artigianato marocchino: argan, zellige, tappeti, lanterne, tè e accessori — pensata per l'Europa.",
    shop_now: "Vedi prodotti", discover_collections: "Scopri le collezioni",
    trust_1: "🇲🇦 Stile marocchino", trust_2: "🚚 Consegna EU", trust_3: "💬 Ordine WhatsApp",
    featured_badge: "Prodotto in evidenza", featured_title: "Rituale del Tè Marocchino", featured_desc: "Teiera artigianale, bicchieri decorati e menta secca per un'atmosfera marocchina autentica.",
    add_to_cart: "Aggiungi al carrello",
    benefit_1_title: "Atmosfera premium", benefit_1_desc: "Design caldo con colori ispirati a Marrakech, deserto e zellige.",
    benefit_2_title: "Catalogo flessibile", benefit_2_desc: "Prodotti facili da modificare nel file JavaScript senza toccare l'HTML.",
    benefit_3_title: "Carrello semplice", benefit_3_desc: "Carrello locale con ordine via WhatsApp, perfetto per una prima demo.",
    products_eyebrow: "Catalogo", products_title: "Prodotti in vendita", products_desc: "Inizia con questi prodotti demo, poi sostituiamo con i tuoi prodotti reali, foto e prezzi.",
    search_placeholder: "Cerca prodotto...", all: "Tutti", wellness: "Benessere", home: "Casa", decor: "Decor", fashion: "Moda", food: "Cucina",
    view: "Vedi", collections_eyebrow: "Collezioni", collections_title: "Un tema 100% Marocco",
    col_1_title: "Artigianato", col_1_desc: "Decorazioni, zellige, ceramica, cesti e pezzi fatti a mano.",
    col_2_title: "Benessere", col_2_desc: "Argan, sapone nero, profumi d'ambiente e cura naturale.",
    col_3_title: "Tè & casa", col_3_desc: "Bicchieri, vassoi, teiere, lanterne e accessori per ricevere.",
    about_eyebrow: "Concept", about_title: "Una vetrina e-commerce pronta per testare il mercato.",
    about_p1: "Questo sito è una prima versione statica su GitHub Pages. Può servire per testare prodotti, ricevere ordini via WhatsApp e preparare un futuro Shopify/Stripe.",
    about_p2: "Il prossimo step sarà aggiungere foto reali, descrizioni finali, condizioni di consegna e pagamento.",
    stat_products: "Prodotti demo", stat_langs: "Lingue", stat_checkout: "Checkout WhatsApp",
    contact_eyebrow: "Contatto", contact_title: "Cerchi un prodotto o un ordine speciale?", contact_desc: "Invia un messaggio e prepariamo l'ordine. Il carrello può generare un messaggio WhatsApp automaticamente.",
    form_name: "Nome", form_message: "Messaggio", send_message: "Prepara messaggio", form_ok: "Messaggio pronto. Apri WhatsApp per inviarlo.", form_error: "Compila correttamente tutti i campi.",
    cart_eyebrow: "Carrello", cart_title: "Il tuo ordine", total: "Totale", checkout_whatsapp: "Ordina su WhatsApp", clear_cart: "Svuota carrello", empty_cart: "Il carrello è vuoto.", footer_copy: "© 2026 Atlas Souk — Boutique marocchina demo."
  },
  ar: {
    top_banner: "التوصيل متاح فإيطاليا وفرنسا · الطلب عبر WhatsApp",
    nav_home: "الرئيسية", nav_products: "المنتجات", nav_collections: "المجموعات", nav_about: "الفكرة", nav_contact: "تواصل",
    hero_eyebrow: "متجر مستوحى من المغرب",
    hero_title: "منتجات مغربية أصيلة لدار فيها الدفء والتميز.",
    hero_desc: "اختيار أنيق من الصناعة التقليدية المغربية: أركان، زليج، زرابي، فوانيس، أتاي وإكسسوارات — موجه لأوروبا.",
    shop_now: "شوف المنتجات", discover_collections: "شوف المجموعات",
    trust_1: "🇲🇦 ستايل مغربي", trust_2: "🚚 توصيل فـ EU", trust_3: "💬 طلب عبر واتساب",
    featured_badge: "منتج مميز", featured_title: "طقوس الأتاي المغربي", featured_desc: "براد تقليدي، كيسان مزوقين ونعناع يابس لأجواء مغربية أصيلة.",
    add_to_cart: "زيد للسلة",
    benefit_1_title: "أجواء راقية", benefit_1_desc: "ديزاين دافئ بألوان مستوحاة من مراكش، الصحراء والزليج.",
    benefit_2_title: "كاتالوگ ساهل", benefit_2_desc: "المنتجات كتبدلهم فـ JavaScript بلا ما تمس HTML.",
    benefit_3_title: "سلة بسيطة", benefit_3_desc: "سلة محلية والطلب عبر WhatsApp، مناسبة لأول demo.",
    products_eyebrow: "الكاتالوگ", products_title: "منتجات للبيع", products_desc: "نبداو بمنتجات demo، ومن بعد نبدلوهم بالمنتجات الحقيقية والصور والأثمنة.",
    search_placeholder: "قلب على منتج...", all: "الكل", wellness: "العناية", home: "الدار", decor: "ديكور", fashion: "لباس", food: "مطبخ",
    view: "شوف", collections_eyebrow: "المجموعات", collections_title: "ثيم مغربي 100%",
    col_1_title: "الصناعة التقليدية", col_1_desc: "ديكور، زليج، فخار، قفف وحوايج يدوية.",
    col_2_title: "العناية", col_2_desc: "أركان، صابون بلدي، عطور للدار ومنتجات طبيعية.",
    col_3_title: "أتاي والدار", col_3_desc: "كيسان، صواني، براريد، فوانيس وإكسسوارات للضيافة.",
    about_eyebrow: "الفكرة", about_title: "واجهة e-commerce جاهزة باش نجربو السوق.",
    about_p1: "هاد الموقع نسخة static فوق GitHub Pages. يقدر يخدم كواجهة نجربو بها المنتجات ونستقبلو الطلبات عبر WhatsApp ونوجدو من بعد Shopify/Stripe.",
    about_p2: "المرحلة الجاية نزيدو الصور الحقيقية، descriptions النهائية، شروط التوصيل وطريقة الدفع.",
    stat_products: "منتجات demo", stat_langs: "لغات", stat_checkout: "Checkout WhatsApp",
    contact_eyebrow: "تواصل", contact_title: "بغيتي منتج ولا طلب خاص؟", contact_desc: "صيفط message ونوجد الطلب. حتى السلة كتخرج message واتساب أوتوماتيكياً.",
    form_name: "الاسم", form_message: "الرسالة", send_message: "وجد الرسالة", form_ok: "الرسالة واجدة. حل WhatsApp باش تصيفطها.", form_error: "عمر جميع الخانات مزيان.",
    cart_eyebrow: "السلة", cart_title: "الطلب ديالك", total: "المجموع", checkout_whatsapp: "طلب عبر WhatsApp", clear_cart: "خوي السلة", empty_cart: "السلة خاوية.", footer_copy: "© 2026 Atlas Souk — متجر مغربي demo."
  }
};

let currentLang = localStorage.getItem("atlas-lang") || "fr";
let activeCategory = "all";
let searchTerm = "";
let cart = JSON.parse(localStorage.getItem("atlas-cart") || "[]");
let selectedProductId = null;

const formatPrice = value => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
const t = key => translations[currentLang]?.[key] || translations.fr[key] || key;
const productText = product => product[currentLang] || product.fr;

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("atlas-lang", lang);
  document.documentElement.lang = lang;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang]?.[key]) el.innerHTML = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[lang]?.[key]) el.placeholder = translations[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
  renderCategories();
  renderProducts();
  renderCart();
}

function renderCategories() {
  const categories = ["all", ...new Set(products.map(product => product.category))];
  const wrap = document.getElementById("category-filters");
  if (!wrap) return;
  wrap.innerHTML = categories.map(cat => `
    <button class="filter-btn ${activeCategory === cat ? "active" : ""}" data-category="${cat}">${t(cat)}</button>
  `).join("");
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const filtered = products.filter(product => {
    const text = productText(product);
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const query = `${text.name} ${text.short} ${text.desc}`.toLowerCase();
    return matchesCategory && query.includes(searchTerm.toLowerCase());
  });

  grid.innerHTML = filtered.map(product => {
    const text = productText(product);
    return `
      <article class="product-card">
        <div class="product-art">${product.emoji}</div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-category">${t(product.category)}</span>
            <span class="product-rating">★ ${product.rating}</span>
          </div>
          <h3 class="product-title">${text.name}</h3>
          <p class="product-desc">${text.short}</p>
          <div class="product-foot">
            <strong class="price">${formatPrice(product.price)}</strong>
            <div class="card-actions">
              <button class="small-btn view" data-view="${product.id}" title="${t("view")}">👁</button>
              <button class="small-btn add" data-add="${product.id}" title="${t("add_to_cart")}">+</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const line = cart.find(item => item.id === productId);
  if (line) line.qty += 1;
  else cart.push({ id: productId, qty: 1 });
  saveCart();
  openCart();
}

function updateQty(productId, delta) {
  const line = cart.find(item => item.id === productId);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function saveCart() {
  localStorage.setItem("atlas-cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = formatPrice(total);

  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;
  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="cart-empty">${t("empty_cart")}</p>`;
  } else {
    cartItems.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return "";
      const text = productText(product);
      return `
        <div class="cart-item">
          <div class="cart-art">${product.emoji}</div>
          <div class="cart-info">
            <h4>${text.name}</h4>
            <p>${formatPrice(product.price)} × ${item.qty}</p>
            <div class="qty-row">
              <div class="qty-controls">
                <button data-qty-minus="${product.id}">−</button>
                <strong>${item.qty}</strong>
                <button data-qty-plus="${product.id}">+</button>
              </div>
              <button class="remove-btn" data-remove="${product.id}">×</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  const whatsapp = document.getElementById("whatsapp-checkout");
  const lines = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";
    return `- ${productText(product).name} x${item.qty} = ${formatPrice(product.price * item.qty)}`;
  }).join("%0A");
  const message = encodeURIComponent(`Salam, bghit ndir commande mn Atlas Souk:\n${decodeURIComponent(lines)}\n\nTotal: ${formatPrice(total)}\nChokran.`);
  whatsapp.href = cart.length ? `https://wa.me/${STORE_PHONE}?text=${message}` : "#";
}

function openCart() {
  document.getElementById("cart-drawer")?.classList.add("active");
  document.getElementById("overlay")?.classList.add("active");
}
function closeCart() {
  document.getElementById("cart-drawer")?.classList.remove("active");
  document.getElementById("overlay")?.classList.remove("active");
}

function openModal(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  selectedProductId = productId;
  const text = productText(product);
  document.getElementById("modal-art").textContent = product.emoji;
  document.getElementById("modal-category").textContent = t(product.category);
  document.getElementById("modal-title").textContent = text.name;
  document.getElementById("modal-desc").textContent = text.desc;
  document.getElementById("modal-price").textContent = formatPrice(product.price);
  document.getElementById("modal-features").innerHTML = text.features.map(f => `<li>${f}</li>`).join("");
  document.getElementById("product-modal").classList.add("active");
}
function closeModal() {
  document.getElementById("product-modal")?.classList.remove("active");
}

function setupEvents() {
  document.getElementById("burger")?.addEventListener("click", () => document.getElementById("nav-links")?.classList.toggle("active"));
  document.querySelectorAll("#nav-links a").forEach(link => link.addEventListener("click", () => document.getElementById("nav-links")?.classList.remove("active")));
  document.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => applyLang(btn.dataset.lang)));

  document.getElementById("cart-open")?.addEventListener("click", openCart);
  document.getElementById("cart-close")?.addEventListener("click", closeCart);
  document.getElementById("overlay")?.addEventListener("click", closeCart);
  document.getElementById("cart-clear")?.addEventListener("click", () => { cart = []; saveCart(); });

  document.getElementById("category-filters")?.addEventListener("click", event => {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderCategories();
    renderProducts();
  });

  document.getElementById("search-input")?.addEventListener("input", event => {
    searchTerm = event.target.value;
    renderProducts();
  });

  document.body.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add], .add-featured");
    if (addButton) addToCart(addButton.dataset.add || addButton.dataset.productId);

    const viewButton = event.target.closest("[data-view]");
    if (viewButton) openModal(viewButton.dataset.view);

    const plus = event.target.closest("[data-qty-plus]");
    if (plus) updateQty(plus.dataset.qtyPlus, 1);

    const minus = event.target.closest("[data-qty-minus]");
    if (minus) updateQty(minus.dataset.qtyMinus, -1);

    const remove = event.target.closest("[data-remove]");
    if (remove) removeFromCart(remove.dataset.remove);
  });

  document.getElementById("modal-close")?.addEventListener("click", closeModal);
  document.getElementById("product-modal")?.addEventListener("click", event => {
    if (event.target.id === "product-modal") closeModal();
  });
  document.getElementById("modal-add")?.addEventListener("click", () => {
    if (selectedProductId) addToCart(selectedProductId);
    closeModal();
  });

  document.getElementById("contact-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const notice = document.getElementById("form-notice");
    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notice.textContent = t("form_error");
      notice.style.color = "#b71f2a";
      return;
    }
    const whatsappText = encodeURIComponent(`Salam, smiti ${name}. Email: ${email}. Message: ${message}`);
    notice.textContent = t("form_ok");
    notice.style.color = "#0f6b4f";
    window.open(`https://wa.me/${STORE_PHONE}?text=${whatsappText}`, "_blank");
    event.target.reset();
  });

  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (navbar) navbar.style.boxShadow = window.scrollY > 20 ? "0 16px 55px rgba(55, 28, 13, 0.1)" : "none";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupEvents();
  applyLang(currentLang);
});
