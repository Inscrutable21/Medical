(function () {
  "use strict";

  var KEY_PROFILE = "upcea_clinic_profile_v1";
  var KEY_TARIFF = "upcea_clinic_tariff_v1";
  var KEY_PHOTO = "upcea_clinic_doc_photo_v1";

  var defaultProfile = {
    clinicName: "ArogyaCare Polyclinic & Day-Care Center",
    ceaReg: "UP-LKO-CEA-2025-08814",
    nivesh: "NM-UP32-CLINIC-7741",
    bmw: "UPPCB-CBWTF-LKO-3319",
    address: "12-B Sapru Marg, Hazratganj, Lucknow, UP - 226001 • Mon–Sat 09:30 AM – 08:30 PM",
    director: "Dr. Raghavendra Pratap",
    directorQual: "MBBS, MD (Internal Medicine) — KGMU",
    directorReg: "UP-MC-54129",
    publicUrl: /^https?:/.test(window.location.protocol)
      ? new URL("./tariff.html", window.location.href).href
      : "https://medical-ivory-phi.vercel.app/standalone-clinic/tariff.html"
  };

  var defaultTariffs = [
    { service_code: "OPD-001", service_name: "General Physician & Internal Medicine Consultation", category: "OPD Consultations", inclusion_notes: "Includes 1 free follow-up within 5 days", fee_inr: "500" },
    { service_code: "OPD-002", service_name: "Diabetology & Metabolic Specialist Consultation", category: "OPD Consultations", inclusion_notes: "Includes capillary glucometry & diet chart", fee_inr: "700" },
    { service_code: "OPD-003", service_name: "Pediatric & Child Wellness Consultation", category: "OPD Consultations", inclusion_notes: "Includes growth & immunization review", fee_inr: "600" },
    { service_code: "OPD-004", service_name: "Emergency / After-Hours Outpatient Assessment", category: "OPD Consultations", inclusion_notes: "Available 08:00 PM - 10:00 PM", fee_inr: "800" },
    { service_code: "DIAG-101", service_name: "12-Lead Digital Resting ECG with Interpretation", category: "Diagnostics & Point-of-Care", inclusion_notes: "Instant printed & digital cardiogram", fee_inr: "350" },
    { service_code: "DIAG-102", service_name: "Nebulization Therapy (Single Sterile Respule)", category: "Minor Procedures", inclusion_notes: "Administered in clinic day-care bay", fee_inr: "200" },
    { service_code: "PROC-201", service_name: "Aseptic Wound Dressing & Suture Care (Minor)", category: "Minor Procedures", inclusion_notes: "Sterile disposable dressing kit included", fee_inr: "400" },
    { service_code: "PROC-202", service_name: "IM / IV Injection Administration (With Valid Rx)", category: "Minor Procedures", inclusion_notes: "Administration fee only; excludes external drug cost", fee_inr: "150" },
    { service_code: "VACC-301", service_name: "Adult Influenza Quadrivalent Vaccination (Cold-Chain)", category: "Vaccinations & Day-Care", inclusion_notes: "2-8°C WHO-GMP pre-filled syringe + observation", fee_inr: "1450" },
    { service_code: "VACC-302", service_name: "Tetanus Toxoid (TT) Prophylaxis Injection", category: "Vaccinations & Day-Care", inclusion_notes: "Batch-logged emergency tray administration", fee_inr: "120" }
  ];

  var profile = loadJson(KEY_PROFILE, defaultProfile);
  var tariffs = loadJson(KEY_TARIFF, defaultTariffs);
  var activeCat = "ALL";
  var query = "";

  function $(id) { return document.getElementById(id); }
  function setText(id, val) { var el = $(id); if (el) el.textContent = val; }
  function on(id, evt, fn) { var el = $(id); if (el) el.addEventListener(evt, fn); }

  function loadJson(k, fb) { try { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : fb; } catch (e) { return fb; } }
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function renderProfile() {
    setText("navClinicName", profile.clinicName);
    setText("cardClinicName", profile.clinicName);
    setText("standeeClinicName", profile.clinicName);
    setText("footerClinicName", profile.clinicName);
    setText("heroCeaReg", profile.ceaReg);
    setText("cardCeaReg", profile.ceaReg);
    setText("standeeCea", profile.ceaReg);
    setText("heroBmw", profile.bmw);
    setText("cardBmw", profile.bmw + " (Daily Pickup)");
    setText("cardAddress", profile.address);
    setText("heroDirector", profile.director);
    setText("cardDirector", profile.director);
    setText("cardDirectorQual", profile.directorQual);
    setText("cardDirectorReg", "UPMC Reg. No.: " + profile.directorReg);
    setText("standeeDirector", profile.director + " (" + profile.directorReg + ")");
    var u = $("publicUrlInput");
    if (u) u.value = profile.publicUrl;
    renderQr(profile.publicUrl);
    var savedPhoto = localStorage.getItem(KEY_PHOTO);
    var img = $("leadDocPhoto");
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

  function renderTariffs() {
    setText("metricServiceCount", String(tariffs.length));
    var tbody = $("tariffTableBody");
    if (!tbody) return;
    var q = query.toLowerCase();
    var filtered = tariffs.filter(function (t) {
      var cMatch = activeCat === "ALL" || t.category === activeCat;
      var qMatch = !q || (t.service_name || "").toLowerCase().indexOf(q) !== -1 || (t.service_code || "").toLowerCase().indexOf(q) !== -1 || (t.inclusion_notes || "").toLowerCase().indexOf(q) !== -1;
      return cMatch && qMatch;
    });
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:2rem;color:#64748b;">No matching clinical services found.</td></tr>';
      return;
    }
    tbody.innerHTML = filtered.map(function (t) {
      return (
        "<tr>" +
        '<td class="mono" style="font-weight:700;color:var(--blue-700);">' + esc(t.service_code) + "</td>" +
        "<td><strong>" + esc(t.service_name) + "</strong></td>" +
        '<td><span class="status-pill info">' + esc(t.category) + "</span></td>" +
        '<td style="color:var(--text-secondary);">' + esc(t.inclusion_notes) + "</td>" +
        '<td class="mono" style="font-weight:800;color:var(--navy-900);font-size:0.95rem;">₹' + esc(Number(t.fee_inr || 0).toFixed(2)) + "</td>" +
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
      if (cols.length < 3) continue;
      var o = {};
      hdrs.forEach(function (h, idx) { o[h] = (cols[idx] || "").trim(); });
      out.push({ service_code: o.service_code || "SVC-" + i, service_name: o.service_name || o.service || "Clinical Service", category: o.category || "OPD Consultations", inclusion_notes: o.inclusion_notes || o.notes || "Standard tariff", fee_inr: o.fee_inr || o.fee || "500" });
    }
    return out;
  }

  on("tariffSearch", "input", function (e) { query = e.target.value || ""; renderTariffs(); });
  on("tariffCatBar", "click", function (e) {
    var b = e.target.closest(".cat-pill");
    if (!b) return;
    document.querySelectorAll(".cat-pill").forEach(function (el) { el.classList.remove("active"); });
    b.classList.add("active");
    activeCat = b.getAttribute("data-cat") || "ALL";
    renderTariffs();
  });
  on("csvTariffInput", "change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var rdr = new FileReader();
    rdr.onload = function (ev) {
      var parsed = parseCsv(String(ev.target.result || ""));
      if (parsed.length > 0) {
        tariffs = parsed;
        localStorage.setItem(KEY_TARIFF, JSON.stringify(tariffs));
        renderTariffs();
        alert("Clinic tariff rate card updated (" + parsed.length + " services).");
      }
    };
    rdr.readAsText(f);
  });
  on("docPhotoInput", "change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var rdr = new FileReader();
    rdr.onload = function (ev) {
      var url = String(ev.target.result || "");
      var img = $("leadDocPhoto");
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
  on("btnEditClinic", "click", function () {
    if (!modal) return;
    $("inpClinicName").value = profile.clinicName;
    $("inpCeaReg").value = profile.ceaReg;
    $("inpBmw").value = profile.bmw;
    $("inpAddress").value = profile.address;
    $("inpDirector").value = profile.director;
    $("inpDirectorReg").value = profile.directorReg;
    $("inpDirectorQual").value = profile.directorQual;
    modal.classList.add("open");
  });
  function closeModal() { if (modal) modal.classList.remove("open"); }
  on("btnCloseModal", "click", closeModal);
  on("btnCancelModal", "click", closeModal);
  on("clinicForm", "submit", function (e) {
    e.preventDefault();
    profile.clinicName = $("inpClinicName").value.trim();
    profile.ceaReg = $("inpCeaReg").value.trim();
    profile.bmw = $("inpBmw").value.trim();
    profile.address = $("inpAddress").value.trim();
    profile.director = $("inpDirector").value.trim();
    profile.directorReg = $("inpDirectorReg").value.trim();
    profile.directorQual = $("inpDirectorQual").value.trim();
    localStorage.setItem(KEY_PROFILE, JSON.stringify(profile));
    renderProfile();
    closeModal();
  });

  renderProfile();
  renderTariffs();
})();
