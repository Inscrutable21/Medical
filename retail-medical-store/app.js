(function () {
  "use strict";

  var STORAGE_KEY_PROFILE = "upfsda_retail_profile_v1";
  var STORAGE_KEY_STOCK = "upfsda_retail_stock_v1";
  var STORAGE_KEY_UPDATED = "upfsda_retail_updated_v1";
  var STORAGE_KEY_PHOTO = "upfsda_retail_pharmacist_photo_v1";

  var defaultProfile = {
    storeName: "ArogyaCare Chemist",
    form20: "UP32-20-2024-008419",
    form21: "UP32-21-2024-008420",
    holder: "Rajeshwar Prasad Verma (Proprietor)",
    address: "Shop No. G-14, Gomti Nagar Commercial Complex, Vibhuti Khand, Lucknow, Uttar Pradesh - 226010",
    contact: "+91-522-4089210 • Daily 08:30 AM – 10:30 PM",
    pharmacistName: "Ananya Sharma",
    pharmacistQual: "Bachelor of Pharmacy (B.Pharm)",
    pharmacistReg: "UPPC-REG-094812",
    publicUrl: /^https?:/.test(window.location.protocol)
      ? new URL("./stock.html", window.location.href).href
      : "https://medical-ivory-phi.vercel.app/retail-medical-store/stock.html"
  };

  var defaultStock = [
    { brand_name: "Augmentin 625 Duo Tablet", generic_name: "Amoxycillin 500mg + Clavulanic Acid 125mg", manufacturer: "GlaxoSmithKline Pharmaceuticals", category: "Tablets & Capsules", pack_size: "Strip of 10 Tablets", schedule: "Sch H", mrp: "204.50", stock_qty: "48", stock_status: "In Stock" },
    { brand_name: "Dolo 650 Tablet", generic_name: "Paracetamol 650mg", manufacturer: "Micro Labs Ltd", category: "Tablets & Capsules", pack_size: "Strip of 15 Tablets", schedule: "OTC", mrp: "33.60", stock_qty: "180", stock_status: "In Stock" },
    { brand_name: "Pan-D Capsule PR", generic_name: "Pantoprazole 40mg + Domperidone 30mg", manufacturer: "Alkem Laboratories Ltd", category: "Tablets & Capsules", pack_size: "Strip of 15 Capsules", schedule: "Sch H", mrp: "210.00", stock_qty: "64", stock_status: "In Stock" },
    { brand_name: "Azithral 500 Tablet", generic_name: "Azithromycin 500mg", manufacturer: "Alembic Pharmaceuticals Ltd", category: "Tablets & Capsules", pack_size: "Strip of 5 Tablets", schedule: "Sch H1", mrp: "132.40", stock_qty: "26", stock_status: "In Stock" },
    { brand_name: "Telma 40 Tablet", generic_name: "Telmisartan 40mg", manufacturer: "Glenmark Pharmaceuticals", category: "Tablets & Capsules", pack_size: "Strip of 30 Tablets", schedule: "Sch H", mrp: "228.00", stock_qty: "52", stock_status: "In Stock" },
    { brand_name: "Lantus Solostar Pen 100IU/ml", generic_name: "Insulin Glargine 100IU/ml", manufacturer: "Sanofi India Ltd", category: "Cold-Chain (2-8°C)", pack_size: "1 Pre-filled Pen (3ml)", schedule: "Sch H", mrp: "684.00", stock_qty: "9", stock_status: "Low Stock" },
    { brand_name: "Monocef 1g Injection", generic_name: "Ceftriaxone 1000mg Sterile Powder", manufacturer: "Aristo Pharmaceuticals", category: "Injectables", pack_size: "1 Vial + Sterile Water", schedule: "Sch H1", mrp: "67.85", stock_qty: "35", stock_status: "In Stock" },
    { brand_name: "Ascoril LS Expectorant", generic_name: "Ambroxol + Levosalbutamol + Guaiphenesin", manufacturer: "Glenmark Pharmaceuticals", category: "Syrups & Drops", pack_size: "100ml Bottle", schedule: "Sch H", mrp: "118.00", stock_qty: "40", stock_status: "In Stock" },
    { brand_name: "Shelcal 500 Tablet", generic_name: "Elemental Calcium 500mg + Vitamin D3 250IU", manufacturer: "Torrent Pharmaceuticals", category: "Tablets & Capsules", pack_size: "Strip of 15 Tablets", schedule: "OTC", mrp: "144.00", stock_qty: "75", stock_status: "In Stock" },
    { brand_name: "Alprax 0.25 Tablet", generic_name: "Alprazolam 0.25mg", manufacturer: "Torrent Pharmaceuticals", category: "Tablets & Capsules", pack_size: "Strip of 15 Tablets", schedule: "Sch H1", mrp: "42.50", stock_qty: "0", stock_status: "Out of Stock" }
  ];

  var profile = loadJson(STORAGE_KEY_PROFILE, defaultProfile);
  var stockList = loadJson(STORAGE_KEY_STOCK, defaultStock);
  var lastUpdatedIso = localStorage.getItem(STORAGE_KEY_UPDATED) || new Date().toISOString();
  var activeCategory = "ALL";
  var searchQuery = "";

  function $(id) { return document.getElementById(id); }
  function setText(id, val) { var el = $(id); if (el) el.textContent = val; }
  function on(id, evt, fn) { var el = $(id); if (el) el.addEventListener(evt, fn); }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTimestamp(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) d = new Date();
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
      " • " +
      d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  function renderProfile() {
    setText("navStoreName", profile.storeName);
    setText("cardStoreName", profile.storeName);
    setText("standeeStoreName", profile.storeName);
    setText("footerStoreName", profile.storeName);
    setText("heroForm20", profile.form20);
    setText("cardForm20", profile.form20);
    setText("heroForm21", profile.form21);
    setText("cardForm21", profile.form21);
    setText("heroHolder", profile.holder.replace(/\s*\(.*?\)\s*/, ""));
    setText("cardHolder", profile.holder);
    setText("cardAddress", profile.address);
    setText("cardContact", profile.contact);
    setText("heroPharmacist", profile.pharmacistName);
    setText("cardPharmacistName", profile.pharmacistName);
    setText("cardPharmacistQual", profile.pharmacistQual);
    setText("cardPharmacistReg", profile.pharmacistReg);
    setText("standeeLicences", profile.form20 + " / " + profile.form21);
    setText("standeePharmacist", profile.pharmacistName + " (" + profile.pharmacistReg + ")");

    var urlInput = $("publicUrlInput");
    if (urlInput) urlInput.value = profile.publicUrl;
    renderQrCodes(profile.publicUrl);

    var savedPhoto = localStorage.getItem(STORAGE_KEY_PHOTO);
    var img = $("pharmacistPhotoImg");
    if (savedPhoto && img) img.src = savedPhoto;

    renderTimestamp();
  }

  function renderTimestamp() {
    var formatted = formatTimestamp(lastUpdatedIso);
    setText("heroLastUpdated", formatted);
    var daysElapsed = (Date.now() - new Date(lastUpdatedIso).getTime()) / (1000 * 60 * 60 * 24);
    var badge = $("stockFreshnessBadge");
    var topBadge = $("topSyncBadge");
    if (daysElapsed <= 7) {
      if (badge) { badge.className = "status-pill"; badge.textContent = "Weekly Compliant • Updated " + formatted; }
      if (topBadge) topBadge.textContent = "Stock Synced: " + formatted;
    } else {
      if (badge) { badge.className = "status-pill danger"; badge.textContent = "Weekly Refresh Overdue • Last: " + formatted; }
      if (topBadge) topBadge.textContent = "Weekly Update Due";
    }
  }

  function renderQrCodes(url) {
    var target = (url || "").trim() || window.location.href;
    setText("standeeUrlText", target);
    if (window.PharmaQR) {
      var s = $("standeeQrContainer");
      var h = $("heroQrContainer");
      if (s) s.innerHTML = window.PharmaQR.renderSvg(target, { darkColor: "#1a1a1a", margin: 4 });
      if (h) h.innerHTML = window.PharmaQR.renderSvg(target, { darkColor: "#1a1a1a", margin: 1 });
    }
  }

  function renderStockTable() {
    setText("metricSkuCount", String(stockList.length));
    setText("metricSkuCountInline", String(stockList.length));
    var tbody = $("stockTableBody");
    if (!tbody) return;

    var q = searchQuery.toLowerCase();
    var filtered = stockList.filter(function (item) {
      var catMatch = activeCategory === "ALL" || item.category === activeCategory;
      var textMatch =
        !q ||
        (item.brand_name || "").toLowerCase().indexOf(q) !== -1 ||
        (item.generic_name || "").toLowerCase().indexOf(q) !== -1 ||
        (item.manufacturer || "").toLowerCase().indexOf(q) !== -1;
      return catMatch && textMatch;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:2rem;color:#64748b;">No matching medicines found for the current search/filter.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (row) {
      var status = String(row.stock_status || "In Stock");
      var qtyNum = parseInt(row.stock_qty, 10);
      var pillClass = "status-pill";
      if (status.toLowerCase().indexOf("out") !== -1 || qtyNum === 0) pillClass = "status-pill danger";
      else if (status.toLowerCase().indexOf("low") !== -1 || (qtyNum > 0 && qtyNum <= 10)) pillClass = "status-pill warn";
      var schedClass = String(row.schedule || "").indexOf("H1") !== -1 ? "sched-tag h1" : "sched-tag";
      var qtyLabel = !isNaN(qtyNum) ? " (" + qtyNum + " packs)" : "";
      return (
        "<tr>" +
        '<td><span class="med-brand">' + escapeHtml(row.brand_name) + '</span><span class="med-generic">' + escapeHtml(row.generic_name) + "</span></td>" +
        "<td>" + escapeHtml(row.manufacturer) + "</td>" +
        "<td>" + escapeHtml(row.category || "General") + "</td>" +
        "<td>" + escapeHtml(row.pack_size) + "</td>" +
        '<td><span class="' + schedClass + '">' + escapeHtml(row.schedule || "OTC") + "</span></td>" +
        '<td class="mono">₹' + escapeHtml(Number(row.mrp || 0).toFixed(2)) + "</td>" +
        '<td><span class="' + pillClass + '">' + escapeHtml(status + qtyLabel) + "</span></td>" +
        "</tr>"
      );
    }).join("");
  }

  function parseCsv(text) {
    var lines = text.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
    if (lines.length < 2) return [];
    var headers = lines[0].split(",").map(function (h) { return h.trim().toLowerCase(); });
    var items = [];
    for (var i = 1; i < lines.length; i++) {
      var cols = lines[i].split(",");
      if (cols.length < 3) continue;
      var obj = {};
      headers.forEach(function (h, idx) { obj[h] = (cols[idx] || "").trim(); });
      items.push({
        brand_name: obj.brand_name || obj.medicine || obj.name || "Unnamed Formulation",
        generic_name: obj.generic_name || obj.salt || obj.composition || "-",
        manufacturer: obj.manufacturer || obj.company || "-",
        category: obj.category || "Tablets & Capsules",
        pack_size: obj.pack_size || obj.pack || "1 Pack",
        schedule: obj.schedule || "Sch H",
        mrp: obj.mrp || "0.00",
        stock_qty: obj.stock_qty || obj.qty || "10",
        stock_status: obj.stock_status || (parseInt(obj.stock_qty || "10", 10) > 0 ? "In Stock" : "Out of Stock")
      });
    }
    return items;
  }

  on("stockSearchInput", "input", function (e) { searchQuery = e.target.value || ""; renderStockTable(); });
  on("categoryFilterBar", "click", function (e) {
    var btn = e.target.closest(".cat-pill");
    if (!btn) return;
    document.querySelectorAll(".cat-pill").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    activeCategory = btn.getAttribute("data-cat") || "ALL";
    renderStockTable();
  });
  on("csvFileInput", "change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (evt) {
      var parsed = parseCsv(String(evt.target.result || ""));
      if (parsed.length > 0) {
        stockList = parsed;
        lastUpdatedIso = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY_STOCK, JSON.stringify(stockList));
        localStorage.setItem(STORAGE_KEY_UPDATED, lastUpdatedIso);
        renderStockTable();
        renderTimestamp();
        alert("Weekly medicine stock updated (" + parsed.length + " items imported).");
      }
    };
    reader.readAsText(file);
  });
  on("pharmacistPhotoInput", "change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (evt) {
      var dataUrl = String(evt.target.result || "");
      var img = $("pharmacistPhotoImg");
      if (img) img.src = dataUrl;
      try { localStorage.setItem(STORAGE_KEY_PHOTO, dataUrl); } catch (err) {}
    };
    reader.readAsDataURL(file);
  });
  on("publicUrlInput", "input", function (e) {
    profile.publicUrl = e.target.value;
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    renderQrCodes(profile.publicUrl);
  });
  on("btnRefreshTimestamp", "click", function () {
    lastUpdatedIso = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY_UPDATED, lastUpdatedIso);
    renderTimestamp();
  });
  on("btnPrintStandee", "click", function () { window.print(); });
  on("btnPrintStandeeTop", "click", function () { window.print(); });

  var modal = $("editModalBackdrop");
  on("btnEditCredentials", "click", function () {
    if (!modal) return;
    $("inpStoreName").value = profile.storeName;
    $("inpForm20").value = profile.form20;
    $("inpForm21").value = profile.form21;
    $("inpHolder").value = profile.holder;
    $("inpContact").value = profile.contact;
    $("inpAddress").value = profile.address;
    $("inpPharmacistName").value = profile.pharmacistName;
    $("inpPharmacistReg").value = profile.pharmacistReg;
    $("inpPharmacistQual").value = profile.pharmacistQual;
    modal.classList.add("open");
  });
  function closeModal() { if (modal) modal.classList.remove("open"); }
  on("btnCloseModal", "click", closeModal);
  on("btnCancelModal", "click", closeModal);
  on("credentialsForm", "submit", function (e) {
    e.preventDefault();
    profile.storeName = $("inpStoreName").value.trim();
    profile.form20 = $("inpForm20").value.trim();
    profile.form21 = $("inpForm21").value.trim();
    profile.holder = $("inpHolder").value.trim();
    profile.contact = $("inpContact").value.trim();
    profile.address = $("inpAddress").value.trim();
    profile.pharmacistName = $("inpPharmacistName").value.trim();
    profile.pharmacistReg = $("inpPharmacistReg").value.trim();
    profile.pharmacistQual = $("inpPharmacistQual").value.trim();
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    renderProfile();
    closeModal();
  });

  renderProfile();
  renderStockTable();
})();
