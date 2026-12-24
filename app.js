(function () {
  "use strict";
  var V = window.VENDOR || {};
  var $ = function (id) { return document.getElementById(id); };

  var moneyFmt = null;
  try {
    moneyFmt = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
  } catch (e) { moneyFmt = null; }
  function money(n) {
    if (moneyFmt) return moneyFmt.format(Math.round(n));
    return "NGN " + Math.round(n).toLocaleString("en-NG");
  }
  function round500(n) { return Math.max(500, Math.round(n / 500) * 500); }
  function digits(p) { return String(p || "").replace(/\D/g, ""); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var waDigits = digits(V.whatsappNumber);
  var callHref = "tel:+" + digits(V.callNumber);

  document.title = (V.businessName || "Vendor") + " — Services, prices & instant quote";
  $("businessName").textContent = V.businessName || "";
  $("tagline").textContent = V.tagline || "";
  if (V.isSample) $("sampleBadge").hidden = false;

  $("callBtn").setAttribute("href", callHref);
  $("stickyCall").setAttribute("href", callHref);

  var genericWa = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent("Hello " + (V.businessName || "") + ", please I need a quote.");
  var heroWa = $("heroWhatsappBtn");
  heroWa.setAttribute("href", genericWa);
  $("stickyWhatsapp").setAttribute("href", genericWa);

  $("addressText").textContent = V.address || "";
  var mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(V.mapsQuery || V.address || V.businessName || "");
  $("directionsBtn").setAttribute("href", mapsUrl);
  $("footerText").textContent = (V.businessName || "") + (V.address ? " · " + V.address : "");

  /* ---- Opening hours + open-now badge (in the vendor's timezone) ---- */
  var nowInZone = null;
  try {
    nowInZone = new Date(new Date().toLocaleString("en-US", { timeZone: V.timezone || "Africa/Lagos" }));
  } catch (e) { nowInZone = new Date(); }
  var todayIdx = nowInZone.getDay(); // 0=Sunday
  var todayHours = null;
  var hoursHtml = "";
  (V.hours || []).forEach(function (h) {
    var isToday = (h.day === ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][todayIdx]);
    if (isToday) todayHours = h;
    var label = h.closed ? "Closed" : fmtTime(h.open) + " – " + fmtTime(h.close);
    hoursHtml += '<li' + (isToday ? ' class="today"' : "") + "><span>" + esc(h.day) + (isToday ? " (today)" : "") + "</span><span>" + label + "</span></li>";
  });
  $("hoursList").innerHTML = hoursHtml;

  function fmtTime(t) {
    if (!t) return "";
    var p = t.split(":"), hh = parseInt(p[0], 10), mm = p[1] || "00";
    var ap = hh >= 12 ? "PM" : "AM", h12 = hh % 12 === 0 ? 12 : hh % 12;
    return h12 + ":" + mm + " " + ap;
  }
  function toMin(t) { var p = String(t || "").split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1] || "0", 10); }

  var openText = "Hours unavailable";
  var isOpen = false;
  if (todayHours && !todayHours.closed) {
    var mins = nowInZone.getHours() * 60 + nowInZone.getMinutes();
    isOpen = mins >= toMin(todayHours.open) && mins < toMin(todayHours.close);
    openText = isOpen
      ? "Open now · closes " + fmtTime(todayHours.close)
      : "Closed now · opens today " + fmtTime(todayHours.open);
  } else if (todayHours && todayHours.closed) {
    openText = "Closed today";
  }
  $("openText").textContent = openText;
  $("openDot").className = "dot " + (isOpen ? "open" : "closed");

  /* ---- Services ---- */
  var services = V.services || [];
  var svcHtml = "";
  services.forEach(function (s, i) {
    svcHtml +=
      '<label class="service">' +
        '<input type="checkbox" class="svc-check" data-i="' + i + '">' +
        '<span class="svc-main"><span class="svc-name">' + esc(s.name) + '</span> ' +
        '<span class="svc-price">' + esc(s.priceNote === "fixed" ? "" : "from ") + money(s.price) + "</span>" +
        '<span class="svc-detail">' + esc(s.detail || "") + "</span>" +
        '<span class="qty">Qty <input type="number" class="svc-qty" data-i="' + i + '" min="1" max="20" value="1" disabled aria-label="Quantity for ' + esc(s.name) + '"></span>' +
        "</span></label>";
  });
  $("serviceList").innerHTML = svcHtml;

  /* ---- Urgency options ---- */
  var urgency = V.urgencyOptions || [{ id: "standard", label: "Standard", multiplier: 1, note: "" }];
  var urgHtml = "";
  urgency.forEach(function (u, i) {
    urgHtml += '<label class="option"><input type="radio" name="urgency" value="' + i + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(u.label) + '</span><span class="opt-note">' + esc(u.note || "") + "</span></label>";
  });
  $("urgencyList").innerHTML = urgHtml;

  /* ---- Zones ---- */
  var zones = V.zones || [{ id: "town", label: "Inside town", fee: 0 }];
  $("zoneSelect").innerHTML = zones.map(function (z, i) {
    var tail = z.fee ? " (+" + money(z.fee) + " transport)" : " (no extra fee)";
    return '<option value="' + i + '">' + esc(z.label) + esc(tail) + "</option>";
  }).join("");

  /* ---- Payment ---- */
  var pay = V.payment || {};
  if (digits(pay.accountNumber)) {
    $("paymentSection").hidden = false;
    $("payBank").textContent = pay.bankName || "";
    $("payNumber").textContent = pay.accountNumber;
    $("payName").textContent = pay.accountName || "";
    $("payNote").textContent = pay.note || "";
  }
  $("copyAccountBtn").addEventListener("click", function () {
    copyText([pay.bankName, pay.accountNumber, pay.accountName].filter(Boolean).join(" "));
    $("payNote").textContent = "Account details copied.";
  });

  /* ---- Quote calculation ---- */
  function currentUrgency() {
    var r = document.querySelector('input[name="urgency"]:checked');
    return urgency[r ? parseInt(r.value, 10) : 0] || urgency[0];
  }
  function currentZone() {
    var i = parseInt($("zoneSelect").value || "0", 10);
    return zones[i] || zones[0];
  }
  function selectedItems() {
    var out = [];
    document.querySelectorAll(".svc-check:checked").forEach(function (cb) {
      var i = parseInt(cb.getAttribute("data-i"), 10);
      var qtyEl = document.querySelector('.svc-qty[data-i="' + i + '"]');
      var qty = qtyEl ? Math.max(1, Math.min(20, parseInt(qtyEl.value, 10) || 1)) : 1;
      out.push({ service: services[i], qty: qty });
    });
    return out;
  }
  function calc() {
    var items = selectedItems();
    var urg = currentUrgency(), zone = currentZone();
    var subtotal = items.reduce(function (sum, it) { return sum + it.service.price * it.qty; }, 0);
    var total = subtotal * (urg.multiplier || 1) + (zone.fee || 0);
    var low = round500(total * 0.9), high = round500(total * 1.1);
    if (Math.abs(high - low) < 500) high = low + 500;
    return { items: items, urg: urg, zone: zone, subtotal: subtotal, total: total, low: low, high: high };
  }

  function renderSummary() {
    var c = calc();
    document.querySelectorAll(".svc-qty").forEach(function (q) {
      var cb = document.querySelector('.svc-check[data-i="' + q.getAttribute("data-i") + '"]');
      q.disabled = !(cb && cb.checked);
    });
    if (!c.items.length) {
      $("summaryText").textContent = "Tick at least one service above to see your estimate.";
      $("summaryTotal").textContent = "";
      return;
    }
    var lines = c.items.map(function (it) {
      return it.qty + " × " + it.service.name + " — " + money(it.service.price * it.qty);
    }).join("<br>");
    $("summaryText").innerHTML = lines +
      "<br>Speed: " + esc(c.urg.label) +
      "<br>Area: " + esc(c.zone.label) + (c.zone.fee ? " (transport " + money(c.zone.fee) + ")" : "");
    $("summaryTotal").textContent = "Estimate: " + money(c.low) + " – " + money(c.high);
  }

  function buildMessage() {
    var c = calc();
    var name = $("customerName").value.trim();
    var date = $("neededDate").value;
    var dateText = "";
    if (date) {
      try {
        dateText = new Date(date + "T00:00:00").toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      } catch (e) { dateText = date; }
    }
    var lines = ["Hello " + (V.businessName || "") + ", please I need a quote for:"];
    c.items.forEach(function (it) { lines.push("• " + it.qty + " × " + it.service.name + " (" + money(it.service.price) + " each)"); });
    lines.push("Speed: " + c.urg.label);
    lines.push("Area: " + c.zone.label + (c.zone.fee ? " (transport " + money(c.zone.fee) + ")" : ""));
    lines.push("Estimate from your page: " + money(c.low) + " – " + money(c.high));
    if (name) lines.push("My name: " + name);
    if (dateText) lines.push("Needed by: " + dateText);
    var notes = $("notes").value.trim();
    if (notes) lines.push("Note: " + notes);
    lines.push("Please confirm the final price. Thank you.");
    return lines.join("\n");
  }

  function copyText(text) {
    function done() { $("copyStatus").textContent = "Copied — paste it anywhere to send."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  $("sendWhatsappBtn").addEventListener("click", function () {
    if (!selectedItems().length) {
      $("quoteError").hidden = false;
      document.getElementById("servicesHeading").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    $("quoteError").hidden = true;
    var url = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(buildMessage());
    window.location.href = url;
  });
  $("copyQuoteBtn").addEventListener("click", function () {
    if (!selectedItems().length) { $("quoteError").hidden = false; return; }
    $("quoteError").hidden = true;
    copyText(buildMessage());
  });

  document.getElementById("quote").addEventListener("input", renderSummary);
  document.getElementById("quote").addEventListener("change", renderSummary);
  $("serviceList").addEventListener("change", function (e) {
    $("quoteError").hidden = true;
    renderSummary();
  });

  /* ---- LocalBusiness structured data for Google ---- */
  try {
    var ld = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: V.businessName || "",
      telephone: "+" + digits(V.callNumber),
      address: V.address || "",
      url: window.location.href
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  } catch (e) {}

  renderSummary();

  /* ---- Offline (service worker) ---- */
  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
