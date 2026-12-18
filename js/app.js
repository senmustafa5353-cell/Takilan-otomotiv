"use strict";
const fleet = [
    { id: "clio", name: "Renault Clio", className: "Ekonomi", price: 1250, gear: "Otomatik", fuel: "Benzin", seats: 5, photo: "images/renault-clio.webp", tag: "Şehir içi" },
    { id: "corolla", name: "Toyota Corolla", className: "Konfor", price: 1850, gear: "Otomatik", fuel: "Benzin", seats: 5, photo: "images/toyota-corolla.webp", tag: "Konfor" },
    { id: "golf", name: "Volkswagen Golf", className: "Konfor", price: 2200, gear: "Otomatik", fuel: "Benzin", seats: 5, photo: "images/volkswagen-golf.webp", tag: "Yol arkadaşı" },
    { id: "astra", name: "Opel Astra", className: "Konfor", price: 1750, gear: "Otomatik", fuel: "Benzin", seats: 5, photo: "images/opel-astra.webp", tag: "Konfor" },
    { id: "passat", name: "Volkswagen Passat", className: "Konfor", price: 2600, gear: "Otomatik", fuel: "Dizel", seats: 5, photo: "images/volkswagen-passat.webp", tag: "Geniş sedan" },
    { id: "polo", name: "Volkswagen Polo", className: "Ekonomi", price: 1450, gear: "Otomatik", fuel: "Benzin", seats: 5, photo: "images/volkswagen-polo.webp", tag: "Şehir içi" }
];
const CART = "takilan_reservation_cart";
const formatPrice = n => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(n);
function readCart() { try { return JSON.parse(localStorage.getItem(CART)) || [] } catch (e) { return [] } }
function writeCart(items) { localStorage.setItem(CART, JSON.stringify(items)); }
function vehicleCard(v) { return `<article class="vehicle-card"><div class="vehicle-photo"><span class="vehicle-tag">${v.tag}</span><img src="${v.photo}" alt="${v.name} gerçek araç fotoğrafı" loading="lazy"></div><div class="vehicle-body"><div class="vehicle-head"><div><h3>${v.name}</h3><p>${v.className} sınıfı</p></div><div class="price">${formatPrice(v.price)}<small>/ günlük</small></div></div><div class="vehicle-specs"><span>⚙ ${v.gear}</span><span>◉ ${v.fuel}</span><span>♙ ${v.seats} kişi</span></div><div class="vehicle-bottom"><a class="quiet-link" href="booking.html">Rezervasyon bilgisi →</a><button class="add-button" data-add="${v.id}">Rezervasyon yap →</button></div></div></article>` }
function renderVehicles(target, items) { if (target) target.innerHTML = items.map(vehicleCard).join("") }
function refreshCartBadge() { const count = readCart().reduce((sum, x) => sum + x.qty, 0); document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count) }
function addVehicle(id) { const cart = readCart(), found = cart.find(x => x.id === id); if (found) found.qty++; else cart.push({ id, qty: 1 }); writeCart(cart); refreshCartBadge(); const btn = document.querySelector(`[data-add="${id}"]`); if (btn) { btn.textContent = "Eklendi ✓"; btn.disabled = true; } window.setTimeout(() => { window.location.href = "booking.html"; }, 650); }
function setupCatalog() { renderVehicles(document.getElementById("home-vehicles"), fleet); const list = document.getElementById("vehicle-list"); if (!list) return; const search = document.getElementById("vehicle-search"), cls = document.getElementById("vehicle-class"), sort = document.getElementById("vehicle-sort"); function filter() { let items = fleet.filter(v => (v.name + " " + v.className).toLocaleLowerCase("tr").includes(search.value.toLocaleLowerCase("tr")) && (cls.value === "all" || v.className === cls.value)); if (sort.value === "low") items.sort((a, b) => a.price - b.price); if (sort.value === "high") items.sort((a, b) => b.price - a.price); renderVehicles(list, items); document.getElementById("catalog-count").textContent = `${items.length} araç gösteriliyor`; document.getElementById("catalog-empty").classList.toggle("hidden", items.length > 0) } [search, cls, sort].forEach(el => el.addEventListener("input", filter)); filter() }
function rentalDays() {
    const pickup = document.getElementById("booking-pickup");
    const ret = document.getElementById("booking-return");
    if (!pickup || !ret || !pickup.value || !ret.value) return 0;
    const a = new Date(pickup.value + "T12:00:00");
    const b = new Date(ret.value + "T12:00:00");
    return Math.max(0, Math.round((b - a) / 86400000));
}
function bookingTotals() {
    const cart = readCart();
    const daily = cart.reduce((sum, item) => {
        const vehicle = fleet.find(v => v.id === item.id);
        return sum + (vehicle ? vehicle.price * item.qty : 0);
    }, 0);
    const days = rentalDays();
    return { count: cart.reduce((sum, item) => sum + item.qty, 0), daily, days, total: daily * days };
}
function renderBookingCart() {
    const target = document.getElementById("booking-cart");
    if (!target) return;
    const cart = readCart();
    document.getElementById("booking-empty").classList.toggle("hidden", cart.length > 0);
    target.innerHTML = cart.map(item => {
        const v = fleet.find(x => x.id === item.id);
        if (!v) return "";
        return `<article class="booking-item"><img src="${v.photo}" alt="${v.name}"><div><h3>${v.name}</h3><p>${v.className} · ${formatPrice(v.price)} / günlük</p><button class="remove-item" data-remove="${v.id}">Sepetten kaldır</button></div><div class="item-price">${formatPrice(v.price * item.qty)}<small style="display:block;font:400 10px 'DM Sans';color:#687781">${item.qty} araç</small></div></article>`;
    }).join("");
    const totals = bookingTotals();
    document.getElementById("booking-count").textContent = totals.count;
    document.getElementById("booking-total").textContent = totals.days > 0
        ? `${formatPrice(totals.total)} (${totals.days} gün)`
        : `${formatPrice(totals.daily)} / günlük`;
    const dailyEl = document.getElementById("booking-daily");
    if (dailyEl) dailyEl.textContent = formatPrice(totals.daily);
    const daysEl = document.getElementById("booking-days");
    if (daysEl) daysEl.textContent = totals.days ? `${totals.days} gün` : "Tarih seçilmedi";
    const btn = document.getElementById("complete-booking");
    if (btn) btn.disabled = totals.count === 0;
}
function feedback(el, msg, type) { if (!el) return; el.textContent = msg; el.className = "feedback " + (type || "") }
function setupContact() { const form = document.getElementById("contact-form"); if (!form) return; form.addEventListener("submit", e => { e.preventDefault(); const out = document.getElementById("contact-feedback"); if (!form.checkValidity()) { feedback(out, "Lütfen boş veya hatalı alanları kontrol edin.", "error"); form.reportValidity(); return } feedback(out, "Mesajınız hazırlandı. Bu form şu anda çevrim içi gönderim hizmetine bağlı değildir.", "success"); }) }
function digits(value) { return value.replace(/\D/g, "") }
function setupPaymentFormat() { /* Kart bilgisi alınmaz; ödeme altyapısı bağlı değildir. */ }
function setupBooking() {
    const form = document.getElementById("booking-form");
    if (!form) return;
    const pickup = document.getElementById("booking-pickup");
    const ret = document.getElementById("booking-return");
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    pickup.min = today; ret.min = today;
    try {
        const savedDates = JSON.parse(sessionStorage.getItem("takilan_dates") || "null");
        if (savedDates) {
            if (savedDates.pickup) pickup.value = savedDates.pickup;
            if (savedDates.return) ret.value = savedDates.return;
            const locationSelect = document.getElementById("booking-location");
            if (savedDates.location && locationSelect) locationSelect.value = savedDates.location;
        }
    } catch (_) {}
    pickup.addEventListener("change", () => {
        ret.min = pickup.value;
        if (ret.value && ret.value < pickup.value) ret.value = pickup.value;
        renderBookingCart();
    });
    ret.addEventListener("change", renderBookingCart);
    form.addEventListener("submit", e => {
        e.preventDefault();
        const out = document.getElementById("booking-feedback");
        if (!readCart().length) { feedback(out, "Önce araçlarımız sayfasından araç ekleyin.", "error"); return; }
        if (!form.checkValidity()) { feedback(out, "Lütfen rezervasyon alanlarını eksiksiz ve doğru biçimde doldurun.", "error"); form.reportValidity(); return; }
        if (ret.value <= pickup.value) { feedback(out, "İade tarihi alış tarihinden sonra olmalıdır.", "error"); return; }
        const totals = bookingTotals();
        const chosen = readCart().map(item => {
            const v = fleet.find(x => x.id === item.id);
            return v ? `${v.name} (${item.qty} adet)` : "";
        }).filter(Boolean).join(", ");
        document.getElementById("booking-success-summary").textContent =
            `${chosen}. ${totals.days} gün için tahmini toplam: ${formatPrice(totals.total)}. Alış: ${pickup.value}, iade: ${ret.value}.`;
        document.getElementById("booking-success").classList.remove("hidden");
        writeCart([]); refreshCartBadge(); renderBookingCart(); form.reset();
        sessionStorage.removeItem("takilan_dates");
    });
    const close = document.getElementById("success-close");
    if (close) close.addEventListener("click", () => {
        document.getElementById("booking-success").classList.add("hidden");
        location.href = "index.html";
    });
    renderBookingCart();
}
function setupQuickBook() { const form = document.getElementById("quick-book-form"); if (!form) return; const p = document.getElementById("quick-pickup"), r = document.getElementById("quick-return"), now = new Date(), today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); p.min = today; r.min = today; p.addEventListener("change", () => { r.min = p.value; if (r.value && r.value < p.value) r.value = p.value }); form.addEventListener("submit", e => { e.preventDefault(); if (!form.checkValidity()) { form.reportValidity(); return } if (r.value <= p.value) { alert("İade tarihi alış tarihinden sonra olmalıdır."); return } sessionStorage.setItem("takilan_dates", JSON.stringify({ pickup: p.value, return: r.value, location: document.getElementById("quick-location").value })); location.href = "vehicles.html" }) }
function setupMenu() { const button = document.querySelector(".nav-toggle"), nav = document.querySelector(".nav-links"); if (!button || !nav) return; button.addEventListener("click", () => { const opened = nav.classList.toggle("open"); button.setAttribute("aria-expanded", String(opened)) }) }
document.addEventListener("click", e => { const add = e.target.closest("[data-add]"); if (add) addVehicle(add.dataset.add); const remove = e.target.closest("[data-remove]"); if (remove) { writeCart(readCart().filter(x => x.id !== remove.dataset.remove)); refreshCartBadge(); renderBookingCart() } });
document.addEventListener("DOMContentLoaded", () => { refreshCartBadge(); setupCatalog(); renderBookingCart(); setupContact(); setupPaymentFormat(); setupBooking(); setupQuickBook(); setupMenu() });
