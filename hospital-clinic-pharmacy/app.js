(function () {
  "use strict";

  var KEY_PROFILE = "upfsda_hosp_profile_v1";
  var KEY_STOCK = "upfsda_hosp_stock_v1";
  var KEY_UPDATED = "upfsda_hosp_updated_v1";
  var KEY_PHOTO = "upfsda_hosp_chief_photo_v1";

  var defaultProfile = {
    hospName: "ArogyaCare Super-Specialty Hospital Pharmacy",
    entity: "ArogyaCare Healthcare Pvt. Ltd. (CEA Reg: UP-LKO-CEA-0419)",
    licences: "UP32-20-HOSP-01942 / UP32-21-HOSP-01943",
    address: "Ground Floor, IPD Atrium Block, Sector-B, Kanpur Road, Lucknow, UP - 226012",
    chiefPharm: "Dr. Siddharth Mishra (Pharm.D)",
    chiefReg: "UPPC-REG-078310",
    publicUrl: /^https?:/.test(window.location.protocol)
      ? new URL("./stock.html", window.location.href).href
      : "https://medical-ivory-phi.vercel.app/hospital-clinic-pharmacy/stock.html"
  };

  var defaultStock = [
    { brand_name: "SunPoly-B 500000 IU Injection", generic_name: "Polymyxin B Sulphate 500000 IU Lyophilized", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "Critical Care Injectables", pack_size: "1 Single-Dose Vial", ptr: 485.00, ptc: 560.00, mrp: 1450.00, stock_qty: 42, stock_status: "In Stock" },
    { brand_name: "ColistiWave 1 MIU Injection", generic_name: "Colistimethate Sodium 1000000 IU", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "Critical Care Injectables", pack_size: "1 Vial + Diluent", ptr: 310.00, ptc: 365.00, mrp: 980.00, stock_qty: 55, stock_status: "In Stock" },
    { brand_name: "MeroSun 1g IV Injection", generic_name: "Meropenem Trihydrate IP 1000mg", manufacturer: "Cipla Critical Care Ltd", category: "Critical Care Injectables", pack_size: "1 Glass Vial (20ml)", ptr: 420.00, ptc: 490.00, mrp: 1120.00, stock_qty: 84, stock_status: "In Stock" },
    { brand_name: "TerliPress 1mg Injection", generic_name: "Terlipressin Acetate 1mg/10ml", manufacturer: "Sun Pharmaceutical Industries", category: "ICU & Cardiac", pack_size: "10ml Ampoule", ptr: 390.00, ptc: 455.00, mrp: 1050.00, stock_qty: 28, stock_status: "In Stock" },
    { brand_name: "PantoWave 40mg IV", generic_name: "Pantoprazole Sodium 40mg Sterile Powder", manufacturer: "Alkem Hospital Division", category: "GI & Ward Injectables", pack_size: "1 Vial + 10ml NaCl", ptr: 22.50, ptc: 28.00, mrp: 54.80, stock_qty: 240, stock_status: "In Stock" },
    { brand_name: "TazoWave 4.5g Injection", generic_name: "Piperacillin 4g + Tazobactam 500mg", manufacturer: "Lupin Institutional Care", category: "Critical Care Injectables", pack_size: "1 Single Vial", ptr: 165.00, ptc: 198.00, mrp: 462.00, stock_qty: 115, stock_status: "In Stock" },
    { brand_name: "AlbuPure 20% Infusion 100ml", generic_name: "Human Normal Albumin IP 20%", manufacturer: "Reliance Life Sciences", category: "IV Fluids & Biologics", pack_size: "100ml Glass Bottle", ptr: 3650.00, ptc: 4050.00, mrp: 5680.00, stock_qty: 16, stock_status: "In Stock" },
    { brand_name: "EnoxaSun 40mg PFS", generic_name: "Enoxaparin Sodium 40mg/0.4ml", manufacturer: "Sanofi Healthcare India", category: "ICU & Cardiac", pack_size: "1 Pre-filled Syringe", ptr: 295.00, ptc: 345.00, mrp: 485.00, stock_qty: 64, stock_status: "In Stock" },
    { brand_name: "Ringer Lactate IV 500ml", generic_name: "Compound Sodium Lactate Injection IP", manufacturer: "Fresenius Kabi India", category: "IV Fluids & Biologics", pack_size: "500ml Eurohead Bottle", ptr: 24.00, ptc: 30.00, mrp: 46.50, stock_qty: 420, stock_status: "In Stock" },
    { brand_name: "VancoSun 500mg IV", generic_name: "Vancomycin Hydrochloride IP 500mg", manufacturer: "Abbott Hospital Care", category: "Critical Care Injectables", pack_size: "1 Lyophilized Vial", ptr: 178.00, ptc: 212.00, mrp: 395.00, stock_qty: 8, stock_status: "Low Stock" }
  ];

  var profile = loadJson(KEY_PROFILE, defaultProfile);
  var stock = loadJson(KEY_STOCK, defaultStock);
  var updatedIso = localStorage.getItem(KEY_UPDATED) || new Date().toISOString();
  var activeCat = "ALL";
  var query = "";

  function $(id) { return document.getElementById(id); }
  function setText(id, val) { var el = $(id); if (el) el.textContent = val; }
  function on(id, evt, fn) { var el = $(id); if (el) el.addEventListener(evt, fn); }

  function loadJson(k, fb) {
    try { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : fb; } catch (e) { return fb; }
  }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) d = new Date();
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) + " • " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  function renderProfile() {
    setText("navHospitalName", profile.hospName);
    setText("cardHospitalName", profile.hospName);
    setText("standeeHospitalName", profile.hospName);
    setText("footerHospitalName", profile.hospName);
    setText("heroParentEntity", profile.entity.split("(")[0].trim());
    setText("cardEntity", profile.entity);
    setText("heroLicences", profile.licences);
    setText("cardLicences", profile.licences);
    setText("standeeLicences", profile.licences);
    setText("cardAddress", profile.address);
    setText("heroChiefPharm", profile.chiefPharm);
    setText("cardChiefPharm", profile.chiefPharm);
    setText("cardChiefReg", profile.chiefReg);
    setText("standeePharmacist", profile.chiefPharm + " (" + profile.chiefReg + ")");
    var u = $("publicUrlInput");
    if (u) u.value = profile.publicUrl;
    renderQr(profile.publicUrl);
    var savedPhoto = localStorage.getItem(KEY_PHOTO);
    var img = $("chiefPhotoImg");
    if (savedPhoto && img) img.src = savedPhoto;
    renderTimestamp();
  }

  function renderTimestamp() {
    var txt = fmtDate(updatedIso);
    setText("heroLastUpdated", txt);
    setText("kpiTimestamp", txt);
    var days = (Date.now() - new Date(updatedIso).getTime()) / 86400000;
    var b = $("freshnessBadge");
    if (b) {
      b.className = days <= 7 ? "status-pill" : "status-pill danger";
      b.textContent = (days <= 7 ? "Weekly Compliant • " : "Refresh Overdue • ") + txt;
    }
  }

  function renderQr(url) {
    var u = (url || "").trim() || window.location.href;
    setText("standeeUrlText", u);
    if (window.PharmaQR) {
      var s = $("standeeQrContainer");
      var h = $("heroQrContainer");
      if (s) s.innerHTML = window.PharmaQR.renderSvg(u, { darkColor: "#1a1a1a", margin: 4 });
      if (h) h.innerHTML = window.PharmaQR.renderSvg(u, { darkColor: "#1a1a1a", margin: 1 });
    }
  }

  function renderLedger() {
    setText("heroItemCount", String(stock.length));
    var totalPct = 0, countPct = 0;
    stock.forEach(function (it) {
      var mrp = Number(it.mrp) || 0, ptc = Number(it.ptc) || 0;
      if (mrp > 0 && ptc <= mrp) { totalPct += ((mrp - ptc) / mrp) * 100; countPct++; }
    });
    var avgPct = countPct > 0 ? Math.round(totalPct / countPct) : 0;
    setText("heroAvgSavings", avgPct + "%");
    setText("kpiSavingsText", avgPct + "% Avg. Below MRP");

    var tbody = $("ledgerTableBody");
    if (!tbody) return;
    var q = query.toLowerCase();
    var filtered = stock.filter(function (it) {
      var cMatch = activeCat === "ALL" || it.category === activeCat;
      var qMatch = !q || (it.brand_name || "").toLowerCase().indexOf(q) !== -1 || (it.generic_name || "").toLowerCase().indexOf(q) !== -1 || (it.manufacturer || "").toLowerCase().indexOf(q) !== -1;
      return cMatch && qMatch;
    });
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:2rem;color:#64748b;">No formulations match your search criteria.</td></tr>';
      return;
    }
    tbody.innerHTML = filtered.map(function (r) {
      var ptr = Number(r.ptr || 0), ptc = Number(r.ptc || 0), mrp = Number(r.mrp || 0);
      var savingPct = mrp > 0 ? Math.max(0, Math.round(((mrp - ptc) / mrp) * 100)) : 0;
      var qty = parseInt(r.stock_qty, 10), st = String(r.stock_status || "In Stock");
      var pill = "status-pill";
      if (st.toLowerCase().indexOf("out") !== -1 || qty === 0) pill = "status-pill danger";
      else if (st.toLowerCase().indexOf("low") !== -1 || (qty > 0 && qty <= 10)) pill = "status-pill warn";
      return (
        "<tr>" +
        '<td><span class="med-brand">' + esc(r.brand_name) + '</span><span class="med-generic">' + esc(r.generic_name) + "</span></td>" +
        "<td>" + esc(r.manufacturer) + "</td>" +
        "<td>" + esc(r.pack_size) + "</td>" +
        '<td class="mono ptr-col">₹' + ptr.toFixed(2) + "</td>" +
        '<td class="mono ptc-col">₹' + ptc.toFixed(2) + "</td>" +
        '<td class="mono">₹' + mrp.toFixed(2) + "</td>" +
        '<td><span class="savings-tag">' + savingPct + "% Below MRP</span></td>" +
        '<td><span class="' + pill + '">' + esc(st) + (!isNaN(qty) ? " (" + qty + ")" : "") + "</span></td>" +
        "</tr>"
      );
    }).join("");
  }

  function parseCsv(txt) {
    var lines = txt.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
    if (lines.length < 2) return [];
    var hdrs = lines[0].split(",").map(function (h) { return h.trim().toLowerCase(); });
    var out = [];
    for (var i = 1; i < lines.length; i++) {
      var cols = lines[i].split(",");
      if (cols.length < 4) continue;
      var o = {};
      hdrs.forEach(function (h, idx) { o[h] = (cols[idx] || "").trim(); });
      out.push({
        brand_name: o.brand_name || o.medicine || "Formulation",
        generic_name: o.generic_name || o.salt || "-",
        manufacturer: o.manufacturer || "-",
        category: o.category || "Critical Care Injectables",
        pack_size: o.pack_size || "1 Unit",
        ptr: parseFloat(o.ptr || o.purchase_price || "0") || 0,
        ptc: parseFloat(o.ptc || o.selling_price || o.mrp || "0") || 0,
        mrp: parseFloat(o.mrp || o.ptc || "0") || 0,
        stock_qty: parseInt(o.stock_qty || o.qty || "10", 10),
        stock_status: o.stock_status || "In Stock"
      });
    }
    return out;
  }

  on("searchMedInput", "input", function (e) { query = e.target.value || ""; renderLedger(); });
  on("catPills", "click", function (e) {
    var b = e.target.closest(".cat-pill");
    if (!b) return;
    document.querySelectorAll(".cat-pill").forEach(function (el) { el.classList.remove("active"); });
    b.classList.add("active");
    activeCat = b.getAttribute("data-cat") || "ALL";
    renderLedger();
  });
  on("csvHospitalInput", "change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var rdr = new FileReader();
    rdr.onload = function (ev) {
      var parsed = parseCsv(String(ev.target.result || ""));
      if (parsed.length > 0) {
        stock = parsed;
        updatedIso = new Date().toISOString();
        localStorage.setItem(KEY_STOCK, JSON.stringify(stock));
        localStorage.setItem(KEY_UPDATED, updatedIso);
        renderLedger();
        renderTimestamp();
        alert("Hospital PTR/PTC stock ledger updated (" + parsed.length + " formulations).");
      }
    };
    rdr.readAsText(f);
  });
  on("chiefPhotoInput", "change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var rdr = new FileReader();
    rdr.onload = function (ev) {
      var url = String(ev.target.result || "");
      var img = $("chiefPhotoImg");
      if (img) img.src = url;
      try { localStorage.setItem(KEY_PHOTO, url); } catch (err) {}
    };
    rdr.readAsDataURL(f);
  });
  on("publicUrlInput", "input", function (e) {
    profile.publicUrl = e.target.value;
    localStorage.setItem(KEY_PROFILE, JSON.stringify(profile));
    renderQr(profile.publicUrl);
  });
  on("btnMarkAudited", "click", function () {
    updatedIso = new Date().toISOString();
    localStorage.setItem(KEY_UPDATED, updatedIso);
    renderTimestamp();
  });
  on("btnPrintStandee", "click", function () { window.print(); });
  on("btnPrintTop", "click", function () { window.print(); });

  var modal = $("editModal");
  on("btnEditHospital", "click", function () {
    if (!modal) return;
    $("inpHospName").value = profile.hospName;
    $("inpEntity").value = profile.entity;
    $("inpLicences").value = profile.licences;
    $("inpAddress").value = profile.address;
    $("inpChiefPharm").value = profile.chiefPharm;
    $("inpChiefReg").value = profile.chiefReg;
    modal.classList.add("open");
  });
  function closeModal() { if (modal) modal.classList.remove("open"); }
  on("btnCloseModal", "click", closeModal);
  on("btnCancelModal", "click", closeModal);
  on("hospitalForm", "submit", function (e) {
    e.preventDefault();
    profile.hospName = $("inpHospName").value.trim();
    profile.entity = $("inpEntity").value.trim();
    profile.licences = $("inpLicences").value.trim();
    profile.address = $("inpAddress").value.trim();
    profile.chiefPharm = $("inpChiefPharm").value.trim();
    profile.chiefReg = $("inpChiefReg").value.trim();
    localStorage.setItem(KEY_PROFILE, JSON.stringify(profile));
    renderProfile();
    closeModal();
  });

  renderProfile();
  renderLedger();
})();
