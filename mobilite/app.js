/* ============================================================
   Directo Maroc — page d'accueil (recherche + carte + aperçu)
   S'appuie sur assets/site.js (window.DM) pour i18n et données.
   ============================================================ */
(function () {
  "use strict";
  var DM = window.DM;
  var companies = DM.companies, t = DM.t, esc = DM.esc;

  var heroInput, resultsBox, mapInput, listScroll, listCount;
  var sheet, sheetOverlay, sheetBody, sheetName, sheetSector, sheetStatus, sheetLink;
  var map, markers = {}, clusterGroup = null, openCompanyId = null;

  function matches(c, q) {
    if (!q) return true; q = q.toLowerCase();
    return c.name.toLowerCase().indexOf(q) > -1 || c.ice.indexOf(q) > -1 ||
      (c.city || "").toLowerCase().indexOf(q) > -1 || (c.region || "").toLowerCase().indexOf(q) > -1 ||
      (c.quartier || "").toLowerCase().indexOf(q) > -1 || (c.activity || "").toLowerCase().indexOf(q) > -1 ||
      (c.sector || "").toLowerCase().indexOf(q) > -1 || (c.nma || "").indexOf(q) > -1 ||
      (c.dirigeants || []).some(function (d) { return d.name.toLowerCase().indexOf(q) > -1; });
  }

  function renderResults(q) {
    var list = companies.filter(function (c) { return matches(c, q); }).slice(0, 8);
    if (!q) { resultsBox.classList.remove("is-open"); resultsBox.innerHTML = ""; return; }
    if (!list.length) { resultsBox.innerHTML = '<div class="results__empty">' + DM.t("no_results") + "</div>"; resultsBox.classList.add("is-open"); return; }
    resultsBox.innerHTML = list.map(function (c) {
      return '<a class="result" href="entreprise.html?id=' + c.id + '">' +
        '<div><div class="result__name">' + esc(c.name) + '</div>' +
        '<div class="result__meta">' + esc(c.sector) + " · " + esc(c.city) + " · ICE " + esc(c.ice) + "</div></div>" +
        '<div class="result__go">' + DM.t("view_sheet") + " →</div></a>";
    }).join("");
    resultsBox.classList.add("is-open");
  }

  function renderList(q) {
    if (!listScroll) return;
    var list = companies.filter(function (c) { return matches(c, q); });
    listCount.textContent = list.length + " " + DM.t("map_count");
    var shown = list.slice(0, 300);
    listScroll.innerHTML = shown.map(function (c) {
      return '<div class="li-company" data-id="' + c.id + '">' +
        '<div class="li-company__name">' + esc(c.name) + "</div>" +
        '<div class="li-company__meta"><span class="li-company__sector">' + esc(c.sector) + "</span> · " + esc(c.city) + "</div></div>";
    }).join("") + (list.length > shown.length ? '<div style="padding:12px 18px;color:var(--faint);font-size:.82rem">+ ' + (list.length - shown.length) + '</div>' : "");
    listScroll.querySelectorAll(".li-company").forEach(function (li) {
      var c = DM.company(li.getAttribute("data-id"));
      li.addEventListener("click", function () { focusCompany(c, true); });
      li.addEventListener("mouseenter", function () { highlightMarker(c.id, true); });
      li.addEventListener("mouseleave", function () { highlightMarker(c.id, false); });
    });
    if (clusterGroup) {
      clusterGroup.clearLayers();
      clusterGroup.addLayers(list.map(function (c) { return markers[c.id]; }));
    }
  }

  function highlightMarker(id, on) {
    var m = markers[id]; if (!m) return;
    var el = m.getElement && m.getElement();
    if (el) { var pin = el.querySelector(".pin"); if (pin) pin.classList.toggle("is-active", on); }
    var li = listScroll && listScroll.querySelector('.li-company[data-id="' + id + '"]');
    if (li) li.classList.toggle("is-active", on);
  }

  function focusCompany(c, openIt) { if (!c) return; if (map) map.flyTo([c.lat, c.lng], 15, { duration: 0.8 }); if (openIt) openSheet(c); }

  function fillSheet(c) {
    if (!c) return;
    sheetSector.textContent = c.sector;
    sheetName.textContent = c.name;
    sheetStatus.innerHTML = '<span class="dot"></span>' + esc(c.status);
    var rows = [
      { k: t("lbl_name"), v: esc(c.name) },
      { k: t("lbl_ice"), v: esc(c.ice), mono: true, verify: true },
      { k: t("lbl_form"), v: esc(c.formLong), verify: true },
      { k: t("lbl_activity_main"), v: esc(c.activityMain) },
      { k: t("lbl_effectif"), v: esc(c.effectif) + " " + t("salaries") + " · " + esc(c.sizeClass), verify: true },
      { k: t("lbl_address"), v: esc(c.address) + ", " + esc(c.quartier) + ", " + esc(c.city) }
    ];
    sheetBody.innerHTML = rows.map(function (r) {
      return '<div class="frow"><div class="frow__k">' + r.k + "</div><div class=\"frow__v" + (r.mono ? " mono" : "") + '">' + r.v + "</div></div>";
    }).join("") + '<div class="sheet__note">' + t("sheet_note") + "</div>";
    sheetLink.href = "entreprise.html?id=" + c.id;
    sheetLink.innerHTML = '<span>' + t("view_full") + "</span> →";
  }

  function openSheet(c) { openCompanyId = c.id; fillSheet(c); sheetOverlay.classList.add("is-open"); sheet.classList.add("is-open"); sheet.setAttribute("aria-hidden", "false"); }
  function closeSheet() { openCompanyId = null; sheetOverlay.classList.remove("is-open"); sheet.classList.remove("is-open"); sheet.setAttribute("aria-hidden", "true"); }

  function initMap() {
    map = L.map("map", { zoomControl: true, scrollWheelZoom: true }).setView([33.80, -7.22], 9);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      subdomains: "abc", maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    clusterGroup = L.markerClusterGroup({ chunkedLoading: true, maxClusterRadius: 55, showCoverageOnHover: false });
    companies.forEach(function (c) {
      var icon = L.divIcon({ className: "pin-wrap", html: '<div class="pin"></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
      var m = L.marker([c.lat, c.lng], { icon: icon, title: c.name });
      m.bindTooltip(c.name + " · " + c.sector + " · " + c.city, { direction: "top", offset: [0, -8], opacity: 0.95 });
      m.on("click", function () { focusCompany(c, true); });
      markers[c.id] = m;
    });
    clusterGroup.addLayers(companies.map(function (c) { return markers[c.id]; }));
    map.addLayer(clusterGroup);
  }

  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (ents) { ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }); }, { threshold: 0.14 });
    els.forEach(function (e) { io.observe(e); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    heroInput = document.getElementById("hero-search");
    resultsBox = document.getElementById("hero-results");
    mapInput = document.getElementById("map-search");
    listScroll = document.getElementById("map-list-scroll");
    listCount = document.getElementById("map-list-count");
    sheet = document.getElementById("sheet");
    sheetOverlay = document.getElementById("sheet-overlay");
    sheetBody = document.getElementById("sheet-body");
    sheetName = document.getElementById("sheet-name");
    sheetSector = document.getElementById("sheet-sector");
    sheetStatus = document.getElementById("sheet-status");
    sheetLink = document.getElementById("sheet-link");

    document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = ({ search: DM.ICON.search })[el.getAttribute("data-icon")] || DM.ICON.search; });

    if (heroInput) {
      heroInput.addEventListener("input", function () { renderResults(heroInput.value.trim()); });
      heroInput.addEventListener("focus", function () { if (heroInput.value.trim()) renderResults(heroInput.value.trim()); });
      document.addEventListener("click", function (e) { if (!e.target.closest(".search-shell")) resultsBox.classList.remove("is-open"); });
    }
    if (mapInput) mapInput.addEventListener("input", function () { renderList(mapInput.value.trim()); });

    document.getElementById("sheet-close").addEventListener("click", closeSheet);
    sheetOverlay.addEventListener("click", closeSheet);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });

    initMap();
    renderList("");
    initReveal();

    // Statistiques dynamiques (bande sous le héro)
    (function () {
      var emp = companies.reduce(function (s, c) { return s + (c.effectif || 0); }, 0);
      var sectors = {}; companies.forEach(function (c) { sectors[c.sector] = 1; });
      var e0 = document.getElementById("stat-companies");
      if (e0) e0.textContent = String(companies.length).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      var e1 = document.getElementById("stat-employees");
      if (e1) e1.textContent = "~" + String(Math.round(emp / 100) * 100).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      var e2 = document.getElementById("stat-sectors");
      if (e2) e2.textContent = Object.keys(sectors).length;
    })();

    DM.onLang(function () { renderList(mapInput ? mapInput.value.trim() : ""); if (heroInput && heroInput.value.trim()) renderResults(heroInput.value.trim()); if (openCompanyId != null) fillSheet(DM.company(openCompanyId)); });
  });
})();
