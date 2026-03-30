(function () {
  var STORAGE_KEY = "cargolink_lang";
  var DEFAULT_LANG = "en";

  function setText(selector, value) {
    var node = document.querySelector(selector);
    if (node && typeof value === "string") node.textContent = value;
  }

  function setHTML(selector, value) {
    var node = document.querySelector(selector);
    if (node && typeof value === "string") node.innerHTML = value;
  }

  function setAttr(selector, attr, value) {
    var node = document.querySelector(selector);
    if (node && typeof value === "string") node.setAttribute(attr, value);
  }

  var t = {
    en: {
      index: function () {
        setText(".top-strip .header-tools a", "Track Shipment");
        setText(".top-strip .header-tools span", "United States");
        setText(".top-strip .header-tools strong", "EN");
        setText(".nav-strip .main-nav a:nth-child(1)", "Services");
        setText(".nav-strip .main-nav a:nth-child(2)", "About");
        setText(".nav-strip .main-nav a:nth-child(3)", "Tracking");
        setText(".nav-strip .main-nav a:nth-child(4)", "Contact");
        setText(".nav-strip .main-nav a:nth-child(5)", "Track Shipment");
        setText(".hero-content .eyebrow", "CargoLink International");
        setHTML(".hero-copy-glass h1", "Simplify your <span class='hero-expedition'>shipments</span>");
        setHTML(".hero-copy-glass .lead", "Track your parcels in real time with <span class='brand-inline'><span class='brand-cargo'>Cargo</span><span class='brand-link'>Link</span></span>.");
        setAttr("#trackingInput", "placeholder", "Ex: SKH009960661663S");
        setText(".hero-track-btn", "Track");
        setText(".quick-actions article:nth-child(1) h3", "Ship now");
        setText(".quick-actions article:nth-child(1) p", "Find the right service to ship quickly.");
        setText(".quick-actions article:nth-child(2) h3", "Get a quote");
        setText(".quick-actions article:nth-child(2) p", "Estimate costs and compare delivery options.");
        setText(".quick-actions article:nth-child(3) h3", "Business account");
        setText(".quick-actions article:nth-child(3) p", "Unlock company pricing and dedicated support.");
        setText(".stats-strip .stat-card:nth-child(1) p", "Countries covered");
        setText(".stats-strip .stat-card:nth-child(2) p", "Operational support");
        setText(".stats-strip .stat-card:nth-child(3) p", "On-time delivery rate");
        setText("#how-it-works .section-head h2", "How it works?");
        setText("#how-it-works .section-head p", "Track your shipments easily by following these simple steps.");
        setHTML(".steps .step-card:nth-child(1) h3", "<span>Step 1:</span> Enter tracking number");
        setText(".steps .step-card:nth-child(1) p", "Enter your tracking number in the search bar.");
        setHTML(".steps .step-card:nth-child(2) h3", "<span>Step 2:</span> Real-time tracking");
        setText(".steps .step-card:nth-child(2) p", "Check shipment progress at every stage.");
        setHTML(".steps .step-card:nth-child(3) h3", "<span>Step 3:</span> Delivery");
        setText(".steps .step-card:nth-child(3) p", "Receive confirmation as soon as your shipment is delivered.");
        setText("#services .section-head .eyebrow", "Our services");
        setText("#services .section-head h2", "A complete logistics chain");
        setText("#services .card:nth-child(1) h3", "Air Freight");
        setText("#services .card:nth-child(1) p", "Urgent deliveries with real-time visibility.");
        setText("#services .card:nth-child(2) h3", "Ocean Freight");
        setText("#services .card:nth-child(2) p", "Competitive solutions for large international volumes.");
        setText("#services .card:nth-child(3) h3", "Road Transport");
        setText("#services .card:nth-child(3) p", "Regional and domestic distribution with optimized planning.");
        setText("#services .card:nth-child(4) h3", "Customs & Compliance");
        setText("#services .card:nth-child(4) p", "Documentation and compliance support to speed up your flow.");
        setText("#apropos .eyebrow", "About");
        setText("#apropos h2", "Your trusted shipping partner");
        setText("#apropos > div > p", "CargoLink supports businesses and individuals with smooth, secure and trackable shipments.");
        setText("#apropos .ticks li:nth-child(1)", "End-to-end visibility");
        setText("#apropos .ticks li:nth-child(2)", "Responsive operations team");
        setText("#apropos .ticks li:nth-child(3)", "Standardized multi-country tracking");
        setText("main > section:nth-of-type(7) .section-head .eyebrow", "Team");
        setText("main > section:nth-of-type(7) .section-head h2", "Freight experts by your side");
        setText(".testimonials .section-head .eyebrow", "Trusted by clients");
        setText(".testimonials .section-head h2", "Customer testimonials");
        setText(".cta-content h2", "Ready to optimize your shipments?");
        setText(".cta-content p", "Start your first tracking in seconds.");
        setText(".cta-content .btn", "Open tracking");
        setText(".site-footer > div:nth-child(1) p", "CargoLink - International logistics platform.");
        setText(".site-footer > div:nth-child(3) h4", "Links");
        setText(".site-footer > div:nth-child(3) a:nth-child(4)", "Legal notice");
        setText(".site-footer > div:nth-child(3) a:nth-child(5)", "Privacy policy");
      },
      tracking: function () {
        setAttr(".tracking-brand-v2", "aria-label", "Back to homepage");
        setAttr("#trackingSearchInput", "placeholder", "Ex: SKH009960661663S");
        setText(".tracking-v2-search-btn", "Track");
        setText(".tracking-v2-search .hint", "Examples: SKH009960661663S, CLK20260327001");
        setText(".site-footer a:nth-child(2)", "Legal notice");
        setText(".site-footer a:nth-child(3)", "Privacy policy");
      },
      contact: function () {
        setText(".main-nav a:nth-child(1)", "Home");
        setText(".main-nav a:nth-child(2)", "Tracking");
        setText("main .eyebrow", "Contact");
        setText("main h1", "Let's discuss your logistics needs");
        setText("main > p", "Our team replies within 24h for shipment and tracking requests.");
        setText(".contact-grid article:nth-child(1) h3", "Contact details");
        setText(".contact-grid article:nth-child(2) h3", "Hours");
      },
      legal: function () {
        setText("main h1", "Legal notice");
        setText("main p:last-child a", "Back to homepage");
      },
      privacy: function () {
        setText("main h1", "Privacy policy");
        setText("main p:last-child a", "Back to homepage");
      }
    },
    fr: {
      index: function () {
        setText(".top-strip .header-tools a", "Suivre un colis");
        setText(".top-strip .header-tools span", "France");
        setText(".top-strip .header-tools strong", "FR");
        setText(".nav-strip .main-nav a:nth-child(1)", "Services");
        setText(".nav-strip .main-nav a:nth-child(2)", "A propos");
        setText(".nav-strip .main-nav a:nth-child(3)", "Tracking");
        setText(".nav-strip .main-nav a:nth-child(4)", "Contact");
        setText(".nav-strip .main-nav a:nth-child(5)", "Suivre un colis");
        setText(".hero-content .eyebrow", "CargoLink International");
        setHTML(".hero-copy-glass h1", "Simplifiez vos <span class='hero-expedition'>expeditions</span>");
        setHTML(".hero-copy-glass .lead", "Suivez vos colis en temps reel avec <span class='brand-inline'><span class='brand-cargo'>Cargo</span><span class='brand-link'>Link</span></span>.");
        setAttr("#trackingInput", "placeholder", "Ex: SKH009960661663S");
        setText(".hero-track-btn", "Suivre");
        setText(".quick-actions article:nth-child(1) h3", "Envoyer maintenant");
        setText(".quick-actions article:nth-child(1) p", "Trouver le bon service pour expedier rapidement.");
        setText(".quick-actions article:nth-child(2) h3", "Obtenir un devis");
        setText(".quick-actions article:nth-child(2) p", "Estimer les couts et comparer les options de livraison.");
        setText(".quick-actions article:nth-child(3) h3", "Compte professionnel");
        setText(".quick-actions article:nth-child(3) p", "Activez des tarifs entreprise et un support dedie.");
        setText(".stats-strip .stat-card:nth-child(1) p", "Pays desservis");
        setText(".stats-strip .stat-card:nth-child(2) p", "Support operationnel");
        setText(".stats-strip .stat-card:nth-child(3) p", "Livraisons dans les delais");
        setText("#how-it-works .section-head h2", "Comment ca marche ?");
        setText("#how-it-works .section-head p", "Suivez facilement vos expeditions en suivant ces etapes simples.");
        setHTML(".steps .step-card:nth-child(1) h3", "<span>Etape 1:</span> Entrer le numero");
        setText(".steps .step-card:nth-child(1) p", "Saisissez votre numero de suivi dans la barre de recherche.");
        setHTML(".steps .step-card:nth-child(2) h3", "<span>Etape 2:</span> Suivi en temps reel");
        setText(".steps .step-card:nth-child(2) p", "Consultez la progression de votre colis a chaque etape.");
        setHTML(".steps .step-card:nth-child(3) h3", "<span>Etape 3:</span> Livraison");
        setText(".steps .step-card:nth-child(3) p", "Recevez une confirmation des que votre expedition est livree.");
      },
      tracking: function () {
        setAttr(".tracking-brand-v2", "aria-label", "Retour a l'accueil");
        setAttr("#trackingSearchInput", "placeholder", "Ex: SKH009960661663S");
        setText(".tracking-v2-search-btn", "Suivre");
        setText(".tracking-v2-search .hint", "Exemples: SKH009960661663S, CLK20260327001");
        setText(".site-footer a:nth-child(2)", "Mentions legales");
        setText(".site-footer a:nth-child(3)", "Confidentialite");
      },
      contact: function () {
        setText(".main-nav a:nth-child(1)", "Accueil");
        setText(".main-nav a:nth-child(2)", "Tracking");
        setText("main .eyebrow", "Contact");
        setText("main h1", "Parlons de votre projet logistique");
        setText("main > p", "Notre equipe repond sous 24h pour vos demandes d'expedition et de suivi.");
        setText(".contact-grid article:nth-child(1) h3", "Coordonnees");
        setText(".contact-grid article:nth-child(2) h3", "Horaires");
      },
      legal: function () {
        setText("main h1", "Mentions legales");
        setText("main p:last-child a", "Retour a l'accueil");
      },
      privacy: function () {
        setText("main h1", "Politique de confidentialite");
        setText("main p:last-child a", "Retour a l'accueil");
      }
    }
  };

  function getLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    return saved === "fr" || saved === "en" ? saved : DEFAULT_LANG;
  }

  function pageKey() {
    var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "index.html" || path === "") return "index";
    if (path === "tracking.html") return "tracking";
    if (path === "contact.html") return "contact";
    if (path === "mentions-legales.html") return "legal";
    if (path === "politique-confidentialite.html") return "privacy";
    return "index";
  }

  function apply(lang) {
    var key = pageKey();
    document.documentElement.lang = lang;
    window.CARGOLINK_LANG = lang;
    if (t[lang] && t[lang][key]) t[lang][key]();

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.textContent = lang === "en" ? "FR" : "EN";
      toggle.setAttribute("aria-label", lang === "en" ? "Switch to French" : "Switch to English");
    }
    window.dispatchEvent(new Event("cargolink:langchange"));
    if (window.CARGOLINK_TRACKING_RERENDER) window.CARGOLINK_TRACKING_RERENDER();
  }

  function toggleLang() {
    var next = getLang() === "en" ? "fr" : "en";
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(getLang());
    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.addEventListener("click", toggleLang);
  });
})();
