(function () {
  "use strict";

  var KEY_PROFILE = "upfsda_wholesale_profile_v1";
  var KEY_CATALOG = "upfsda_wholesale_catalog_v1";
  var KEY_PHOTO = "upfsda_wholesale_comp_photo_v1";

  var defaultProfile = {
    firmName: "ArogyaCare Pharma Distributors",
    form20B: "UP32-20B-2024-011890",
    form21B: "UP32-21B-2024-011891",
    gstin: "09AABCS9481K1Z6",
    address: "Plot C-42, Pharma Logistics Park, Transport Nagar, Lucknow, UP - 226012",
    competent: "Mahendra Kumar Nigam",
    compId: "UPFSDA-CP-32-04918",
    publicUrl: /^https?:/.test(window.location.protocol)
      ? new URL("./catalogue.html", window.location.href).href
      : "https://medical-ivory-phi.vercel.app/wholesale-pharma/catalogue.html"
  };

  var defaultCatalog = [
    { brand_name: "SunCef-1000 Sterile IV/IM", generic_name: "Ceftriaxone Sodium IP 1000mg", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "Sterile Injectables", case_pack: "Box of 20 Vials", batch_no: "SW26-CF19", expiry: "Nov 2028", hsn_gst: "3004 / 12%", ptr: 42.50, mrp: 67.85, stock_status: "Ready Stock (640 Vials)" },
    { brand_name: "SunMero-1g Lyophilized Vial", generic_name: "Meropenem Trihydrate IP 1000mg", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "Sterile Injectables", case_pack: "Box of 10 Vials", batch_no: "SW26-MR08", expiry: "Sep 2028", hsn_gst: "3004 / 12%", ptr: 420.00, mrp: 1120.00, stock_status: "Ready Stock (310 Vials)" },
    { brand_name: "SunTazo-4.5g IV Injection", generic_name: "Piperacillin 4g + Tazobactam 500mg", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "Sterile Injectables", case_pack: "Box of 10 Vials", batch_no: "SW26-TZ44", expiry: "Dec 2028", hsn_gst: "3004 / 12%", ptr: 165.00, mrp: 462.00, stock_status: "Ready Stock (520 Vials)" },
    { brand_name: "SunPanto-40 IV Vial", generic_name: "Pantoprazole Sodium IP 40mg", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "Sterile Injectables", case_pack: "Box of 25 Vials", batch_no: "SW26-PN12", expiry: "Oct 2028", hsn_gst: "3004 / 12%", ptr: 22.50, mrp: 54.80, stock_status: "Ready Stock (1200 Vials)" },
    { brand_name: "SunAmika-500 Injection", generic_name: "Amikacin Sulphate IP 500mg/2ml", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "Sterile Injectables", case_pack: "Tray of 25 Vials", batch_no: "SW26-AM31", expiry: "Jan 2029", hsn_gst: "3004 / 12%", ptr: 38.00, mrp: 104.00, stock_status: "Ready Stock (850 Vials)" },
    { brand_name: "GlargiWave 100IU/ml Cartridge", generic_name: "Insulin Glargine r-DNA 100IU/ml", manufacturer: "Biocon Biologics (WHO-GMP)", category: "Cold-Chain (2-8°C)", case_pack: "Pack of 5 Cartridges", batch_no: "BC26-GL77", expiry: "Jun 2028", hsn_gst: "3004 / 5%", ptr: 490.00, mrp: 684.00, stock_status: "Cold-Room (145 Packs)" },
    { brand_name: "HepariSun 25000 IU Vial", generic_name: "Heparin Sodium Injection IP 25000 IU/5ml", manufacturer: "Gland Pharma Ltd (WHO-GMP)", category: "Cold-Chain (2-8°C)", case_pack: "Box of 10 Vials", batch_no: "GP26-HP04", expiry: "Aug 2028", hsn_gst: "3004 / 12%", ptr: 218.00, mrp: 378.00, stock_status: "Cold-Room (220 Vials)" },
    { brand_name: "NormoSaline 0.9% IV 500ml", generic_name: "Sodium Chloride Injection IP 0.9% w/v", manufacturer: "Fresenius Kabi India", category: "IV Infusions", case_pack: "Carton of 24 Bottles", batch_no: "FK26-NS92", expiry: "Feb 2029", hsn_gst: "3004 / 12%", ptr: 21.00, mrp: 38.50, stock_status: "Ready Stock (96 Cartons)" },
    { brand_name: "ParaWave IV 100ml Infusion", generic_name: "Paracetamol Infusion IP 1000mg/100ml", manufacturer: "ArogyaCare Sterile Formulations (WHO-GMP)", category: "IV Infusions", case_pack: "Carton of 20 Bottles", batch_no: "SW26-PR63", expiry: "Dec 2028", hsn_gst: "3004 / 12%", ptr: 48.00, mrp: 148.00, stock_status: "Ready Stock (68 Cartons)" },
    { brand_name: "AzithroWave 500 Institutional Pack", generic_name: "Azithromycin Dihydrate IP 500mg", manufacturer: "Alembic Pharmaceuticals", category: "Hospital Oral Solids", case_pack: "Box of 10x5 Strips", batch_no: "AL26-AZ15", expiry: "Nov 2028", hsn_gst: "3004 / 12%", ptr: 94.00, mrp: 132.40, stock_status: "Ready Stock (140 Boxes)" }
  ];

  var profile = loadJson(KEY_PROFILE, defaultProfile);
  var catalog = loadJson(KEY_CATALOG, defaultCatalog);
  var activeCat = "ALL";
  var query = "";

  function $(id) { return document.getElementById(id); }
  function setText(id, val) { var el = $(id); if (el) el.textContent = val; }
  function on(id, evt, fn) { var el = $(id); if (el) el.addEventListener(evt, fn); }

  function loadJson(k, fb) { try { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : fb; } catch (e) { return fb; } }
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function renderProfile() {
    setText("navFirmName", profile.firmName);
    setText("cardFirmName", profile.firmName);
    setText("standeeFirmName", profile.firmName);
    setText("footerFirmName", profile.firmName);
    setText("hero20B", profile.form20B);
    setText("card20B", profile.form20B);
    setText("hero21B", profile.form21B);
    setText("card21B", profile.form21B);
    setText("standeeLicences", profile.form20B + " / " + profile.form21B);
    setText("heroGstin", profile.gstin);
    setText("cardGstin", profile.gstin);
    setText("cardAddress", profile.address);
    setText("heroCompetent", profile.competent);
    setText("cardCompetent", profile.competent);
    setText("standeeCompetent", profile.competent);
    var u = $("publicUrlInput");
    if (u) u.value = profile.publicUrl;
    renderQr(profile.publicUrl);
    var savedPhoto = localStorage.getItem(KEY_PHOTO);
    var img = $("compPhotoImg");
    if (savedPhoto && img) img.src = savedPhoto;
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

  function populateSelect() {
    var sel = $("buyerProductSelect");
    if (!sel) return;
    sel.innerHTML = catalog.map(function (it, idx) {
      return '<option value="' + idx + '">' + esc(it.brand_name) + " (PTR ₹" + Number(it.ptr).toFixed(2) + ")</option>";
    }).join("");
  }

  function renderCatalog() {
    setText("metricCatalogCount", String(catalog.length));
    populateSelect();
    var tbody = $("catalogTableBody");
    if (!tbody) return;
    var q = query.toLowerCase();
    var filtered = catalog.filter(function (it) {
      var cMatch = activeCat === "ALL" || it.category === activeCat;
      var qMatch = !q || (it.brand_name || "").toLowerCase().indexOf(q) !== -1 || (it.generic_name || "").toLowerCase().indexOf(q) !== -1 || (it.manufacturer || "").toLowerCase().indexOf(q) !== -1 || (it.batch_no || "").toLowerCase().indexOf(q) !== -1;
      return cMatch && qMatch;
    });
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:2rem;color:#64748b;">No matching batches found in wholesale inventory.</td></tr>';
      return;
    }
    tbody.innerHTML = filtered.map(function (r) {
      var pill = String(r.category || "").indexOf("Cold") !== -1 ? "status-pill info" : "status-pill";
      return (
        "<tr>" +
        '<td><strong style="color:var(--navy-900);display:block;">' + esc(r.brand_name) + '</strong><span style="font-size:0.78rem;color:var(--text-muted);">' + esc(r.generic_name) + "</span></td>" +
        "<td>" + esc(r.manufacturer) + "</td>" +
        "<td>" + esc(r.case_pack) + "</td>" +
        '<td class="mono" style="font-size:0.8rem;"><strong>' + esc(r.batch_no) + "</strong><br/><span style='color:#64748b;'>Exp: " + esc(r.expiry) + "</span></td>" +
        '<td class="mono" style="font-size:0.79rem;">' + esc(r.hsn_gst) + "</td>" +
        '<td class="mono ptr-highlight">₹' + Number(r.ptr || 0).toFixed(2) + "</td>" +
        '<td class="mono">₹' + Number(r.mrp || 0).toFixed(2) + "</td>" +
        '<td><span class="' + pill + '">' + esc(r.stock_status) + "</span></td>" +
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
      out.push({ brand_name: o.brand_name || "Formulation", generic_name: o.generic_name || "-", manufacturer: o.manufacturer || "WHO-GMP Certified", category: o.category || "Sterile Injectables", case_pack: o.case_pack || "Standard Box", batch_no: o.batch_no || "SW-BATCH", expiry: o.expiry || "Dec 2028", hsn_gst: o.hsn_gst || "3004 / 12%", ptr: parseFloat(o.ptr || "0") || 0, mrp: parseFloat(o.mrp || "0") || 0, stock_status: o.stock_status || "Ready Stock" });
    }
    return out;
  }

  on("catalogSearch", "input", function (e) { query = e.target.value || ""; renderCatalog(); });
  on("catalogCats", "click", function (e) {
    var b = e.target.closest(".cat-pill");
    if (!b) return;
    document.querySelectorAll(".cat-pill").forEach(function (el) { el.classList.remove("active"); });
    b.classList.add("active");
    activeCat = b.getAttribute("data-cat") || "ALL";
    renderCatalog();
  });
  on("csvCatalogueInput", "change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var rdr = new FileReader();
    rdr.onload = function (ev) {
      var parsed = parseCsv(String(ev.target.result || ""));
      if (parsed.length > 0) {
        catalog = parsed;
        localStorage.setItem(KEY_CATALOG, JSON.stringify(catalog));
        renderCatalog();
        alert("Wholesale batch & PTR catalogue updated (" + parsed.length + " items).");
      }
    };
    rdr.readAsText(f);
  });
  on("b2bVerifyForm", "submit", function (e) {
    e.preventDefault();
    var buyer = $("buyerName").value.trim();
    var authType = $("buyerAuthType").value;
    var dlNo = $("buyerLicenceNo").value.trim();
    var prodIdx = parseInt($("buyerProductSelect").value, 10) || 0;
    var qty = Math.max(1, parseInt($("buyerQty").value, 10) || 1);
    if (dlNo.length < 6) {
      alert("Rule 65 Block: A valid Buyer Drug Licence or Medical Council Registration Number is mandatory before B2B billing.");
      return;
    }
    var item = catalog[prodIdx] || catalog[0];
    var gstPct = String(item.hsn_gst || "").indexOf("5%") !== -1 ? 5 : 12;
    var taxable = item.ptr * qty, gstAmt = taxable * (gstPct / 100), netTotal = taxable + gstAmt;
    var invNo = "B2B/UP32/26-27/" + Math.floor(1000 + Math.random() * 9000);
    $("invoicePreviewBox").innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbd5e1;padding-bottom:0.6rem;margin-bottom:0.65rem;">' +
      '<strong>RULE 65 B2B PROFORMA TAX INVOICE</strong><span class="status-pill">Buyer DL Verified</span></div>' +
      '<div style="display:grid;gap:0.32rem;">' +
      '<div><strong>Invoice Ref:</strong> <span class="mono">' + esc(invNo) + "</span></div>" +
      '<div><strong>Seller (20B/21B):</strong> ' + esc(profile.firmName) + ' (<span class="mono">' + esc(profile.form20B) + "</span>)</div>" +
      '<div><strong>Buyer Entity:</strong> ' + esc(buyer) + "</div>" +
      '<div><strong>Buyer Licence (' + esc(authType) + '):</strong> <span class="mono" style="color:var(--blue-700);font-weight:700;">' + esc(dlNo) + "</span></div>" +
      '<hr style="border:none;border-top:1px dashed #cbd5e1;margin:0.4rem 0;"/>' +
      '<div><strong>Formulation:</strong> ' + esc(item.brand_name) + " &times; " + qty + " units</div>" +
      '<div><strong>Batch &amp; Expiry:</strong> <span class="mono">' + esc(item.batch_no) + " (Exp: " + esc(item.expiry) + ")</span> &bull; HSN/GST: " + esc(item.hsn_gst) + "</div>" +
      '<div><strong>Official PTR:</strong> <span class="mono">₹' + item.ptr.toFixed(2) + "</span> &bull; <strong>Printed MRP:</strong> <span class='mono'>₹" + item.mrp.toFixed(2) + "</span></div>" +
      '<div><strong>Taxable Value:</strong> <span class="mono">₹' + taxable.toFixed(2) + "</span> + GST (" + gstPct + "%): <span class='mono'>₹" + gstAmt.toFixed(2) + "</span></div>" +
      '<div style="font-size:0.95rem;margin-top:0.25rem;"><strong>Net Payable B2B Total: <span class="mono" style="color:var(--navy-900);">₹' + netTotal.toFixed(2) + "</span></strong></div>" +
      '<div style="font-size:0.75rem;color:#64748b;margin-top:0.35rem;">Authorized Signatory (Competent Person): ' + esc(profile.competent) + "</div></div>";
  });
  on("compPhotoInput", "change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var rdr = new FileReader();
    rdr.onload = function (ev) {
      var url = String(ev.target.result || "");
      var img = $("compPhotoImg");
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
  on("btnPrintStandee", "click", function () { window.print(); });
  on("btnPrintTop", "click", function () { window.print(); });

  var modal = $("editModal");
  on("btnEditWholesale", "click", function () {
    if (!modal) return;
    $("inpFirmName").value = profile.firmName;
    $("inp20B").value = profile.form20B;
    $("inp21B").value = profile.form21B;
    $("inpGstin").value = profile.gstin;
    $("inpCompetent").value = profile.competent;
    $("inpAddress").value = profile.address;
    modal.classList.add("open");
  });
  function closeModal() { if (modal) modal.classList.remove("open"); }
  on("btnCloseModal", "click", closeModal);
  on("btnCancelModal", "click", closeModal);
  on("wholesaleForm", "submit", function (e) {
    e.preventDefault();
    profile.firmName = $("inpFirmName").value.trim();
    profile.form20B = $("inp20B").value.trim();
    profile.form21B = $("inp21B").value.trim();
    profile.gstin = $("inpGstin").value.trim();
    profile.competent = $("inpCompetent").value.trim();
    profile.address = $("inpAddress").value.trim();
    localStorage.setItem(KEY_PROFILE, JSON.stringify(profile));
    renderProfile();
    closeModal();
  });

  renderProfile();
  renderCatalog();
})();
