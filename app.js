/* =====================================================================
   O'S Barbershop — built on the PowerStudio Barbershop Framework
   All editable content lives in the arrays/config below.
   ===================================================================== */

const CONFIG = {
  businessName: "O'S Barbershop",
  address: ["3 Lockport Way", "Stoney Creek, ON L8E 0B1"],
  mapsQuery: "O'S Barbershop, 3 Lockport Way, Hamilton, ON L8E 0B1",
  phone: "(289) 649-0707",
  ownerEmail: "",                 // no public email yet; contact card hides it when empty
  rating: "4.9",
  reviewCount: 144,
  // Booking delivery — demoMode shows a preview message instead of sending
  demoMode: true,
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
};

const SOCIAL = [
  { name: "Instagram", handle: "@os.barbershop_", url: "https://www.instagram.com/os.barbershop_/" },
  { name: "Facebook", handle: "OS barbershop", url: "https://www.facebook.com/p/OS-barbershop-61554151074510/" },
];

// Hours — index 0 = Sunday. Saturday per Google (Instagram bio says 6 PM — confirm with O's).
const HOURS = [
  { day: "Sunday", time: "Closed" },
  { day: "Monday", time: "10 AM – 7 PM" },
  { day: "Tuesday", time: "10 AM – 7 PM" },
  { day: "Wednesday", time: "10 AM – 7 PM" },
  { day: "Thursday", time: "10 AM – 7 PM" },
  { day: "Friday", time: "10 AM – 7 PM" },
  { day: "Saturday", time: "10 AM – 5 PM" },
];

// Services from O's Google listing. DEMO: prices are placeholders until O's shares their menu.
const SERVICES = [
  { name: "Men's Haircut", price: "$30", desc: "Scissor cut, buzz cut or longer styles, finished with a hot-towel clean-up." },
  { name: "Skin Fade", price: "$35", desc: "Bald or skin fade, blended tight with a crisp line-up." },
  { name: "Haircut & Beard Line-up", price: "$45", desc: "Full haircut plus beard trim and razor line-up." },
  { name: "Skin Fade & Beard Line-up", price: "$50", desc: "Skin fade with beard trim, shaping and sharp edges." },
  { name: "Beard Trim & Line-up", price: "$20", desc: "Shape, trim and razor-sharp edges on the cheeks and neck." },
  { name: "Hot Towel Shave", price: "$30", desc: "Straight razor beard shave with hot towels, start to finish." },
  { name: "Straight Razor Head Shave", price: "$30", desc: "Smooth, clean head shave with a straight razor and hot towel." },
  { name: "Kids' & Senior Cuts", price: "$25", desc: "Patient, comfortable cuts for the youngest and the most experienced." },
];
const SERVICES_NOTE = "Also available: long haircuts, buzz cuts, beard maintenance and waxing. Just ask.";

// Real Google review snippets (from O's Google Business listing)
const REVIEWS = [
  "Great service, great atmosphere, and amazing haircut!!",
  "Real OG place to get your hair cut with 5 star service.",
  "Great staff, friendly and great conversation while getting your ears lowered.",
];

const CUTS = [
  { src: "assets/haircut-4.jpg", tag: "Mid fade" },
  { src: "assets/haircut-7.jpg", tag: "Taper + curls" },
  { src: "assets/haircut-1.jpg", tag: "Skin fade" },
  { src: "assets/haircut-6.jpg", tag: "Kids cut" },
  { src: "assets/haircut-2.jpg", tag: "Textured top" },
  { src: "assets/haircut-3.jpg", tag: "Kids taper" },
  { src: "assets/haircut-5.jpg", tag: "Slick back" },
];

const SHOP = [
  { src: "assets/inside-view-5.jpg", alt: "Barber chairs and stations", cls: "tall" },
  { src: "assets/inside-view-1.jpg", alt: "View of the shop floor", cls: "wide" },
  { src: "assets/inside-view-3.jpg", alt: "Grooming product wall", cls: "tall" },
  { src: "assets/inside-view-2.jpg", alt: "Front desk with fireplace", cls: "" },
  { src: "assets/inside-view-7.jpg", alt: "Pomades on display", cls: "" },
  { src: "assets/inside-view-8.jpg", alt: "Shelves and barber chair", cls: "wide" },
  { src: "assets/inside-view-4.jpg", alt: "Beard oils and pomades", cls: "" },
  { src: "assets/inside-view-6.jpg", alt: "O'S Barbershop entrance", cls: "" },
];

const TIMES = ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];

// ---------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// --- Lightbox (shared by cuts + shop photos) ---
let lbList = [];
let lbIndex = 0;
let lbReturnFocus = null;

function openLightbox(list, i) {
  lbList = list;
  lbIndex = i;
  lbReturnFocus = document.activeElement;
  showLb();
  $("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  $("lbClose").focus();
}
function showLb() {
  const item = lbList[lbIndex];
  $("lbImg").src = item.src;
  $("lbImg").alt = item.alt || item.tag || "Photo";
}
function closeLightbox() {
  $("lightbox").hidden = true;
  document.body.style.overflow = "";
  if (lbReturnFocus) lbReturnFocus.focus();
}
function stepLb(d) {
  lbIndex = (lbIndex + d + lbList.length) % lbList.length;
  showLb();
}
$("lbClose").addEventListener("click", closeLightbox);
$("lbPrev").addEventListener("click", () => stepLb(-1));
$("lbNext").addEventListener("click", () => stepLb(1));
$("lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

// --- Renderers ---
function renderCuts() {
  $("cutsGrid").innerHTML = CUTS.map((c, i) => `
    <button class="cut-tile" data-i="${i}" aria-label="View ${esc(c.tag)} photo">
      <img src="${esc(c.src)}" alt="${esc(c.tag)} by O'S Barbershop" loading="lazy">
      <span class="tag">${esc(c.tag)}</span>
    </button>`).join("") +
    `<a class="cta-tile" href="#booking"><strong>Your cut<br>could be next.</strong><span>Book a chair</span></a>`;
  $("cutsGrid").querySelectorAll(".cut-tile").forEach((b) =>
    b.addEventListener("click", () => openLightbox(CUTS, +b.dataset.i)));
}

function renderShop() {
  $("shopGrid").innerHTML = SHOP.map((s, i) => `
    <button class="shop-tile ${s.cls}" data-i="${i}" aria-label="View photo: ${esc(s.alt)}">
      <img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">
    </button>`).join("");
  $("shopGrid").querySelectorAll(".shop-tile").forEach((b) =>
    b.addEventListener("click", () => openLightbox(SHOP, +b.dataset.i)));
}

function renderServices() {
  $("servicesGrid").innerHTML = SERVICES.map((s) => `
    <div class="service-card">
      <div class="service-top"><h3>${esc(s.name)}</h3><span class="price">${esc(s.price)}</span></div>
      <p>${esc(s.desc)}</p>
    </div>`).join("");
  const sel = $("service");
  SERVICES.forEach((s) => sel.insertAdjacentHTML("beforeend", `<option value="${esc(s.name)}">${esc(s.name)} (${esc(s.price)})</option>`));
  $("servicesNote").textContent = SERVICES_NOTE;
  const tsel = $("time");
  TIMES.forEach((t) => tsel.insertAdjacentHTML("beforeend", `<option value="${esc(t)}">${esc(t)}</option>`));
}

function renderContact() {
  const today = new Date().getDay();
  $("hoursList").innerHTML = HOURS.map((h, i) =>
    `<li class="${i === today ? "today" : ""}"><span>${esc(h.day)}</span><span>${esc(h.time)}</span></li>`).join("");
  $("addressText").innerHTML = CONFIG.address.map(esc).join("<br>");
  $("mapsLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`;
  $("phoneLink").textContent = CONFIG.phone;
  $("phoneLink").href = `tel:${CONFIG.phone.replace(/[^\d+]/g, "")}`;
  if (CONFIG.ownerEmail) {
    $("emailLink").textContent = CONFIG.ownerEmail;
    $("emailLink").href = `mailto:${CONFIG.ownerEmail}`;
  } else {
    $("emailLink").previousElementSibling?.remove();
    $("emailLink").remove();
  }
  $("socialLinks").innerHTML = SOCIAL.map((s) =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} · ${esc(s.handle)}</a>`).join("");
  $("footerSocial").innerHTML = SOCIAL.map((s) =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(" · ");
  $("year").textContent = new Date().getFullYear();
  if (!CONFIG.demoMode) $("demoRibbon").remove();
}

function renderReviews() {
  const stars = "★★★★★";
  document.querySelectorAll("[data-rating]").forEach((el) => {
    el.innerHTML = `<span class="stars" aria-hidden="true">${stars}</span> <strong>${esc(CONFIG.rating)}</strong> · ${CONFIG.reviewCount} Google reviews`;
  });
  $("reviewsGrid").innerHTML = REVIEWS.map((r) => `
    <figure class="review-card">
      <div class="stars" aria-label="5 stars">${stars}</div>
      <blockquote>“${esc(r)}”</blockquote>
      <figcaption>Google review</figcaption>
    </figure>`).join("");
  $("reviewsLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`;
}

// --- Booking form ---
const bookingForm = $("bookingForm");
const bookNote = $("bookNote");
$("date").min = new Date().toISOString().split("T")[0];

async function submitBooking(formData) {
  const firstName = String(formData.get("name") || "there").split(" ")[0];
  const btn = bookingForm.querySelector('button[type="submit"]');

  if (CONFIG.demoMode) {
    toast(`Thanks ${firstName}! On the live site, this request lands straight in O's inbox.`);
    bookNote.textContent = `Demo preview: ${formData.get("service")} on ${formData.get("date")} at ${formData.get("time")}.`;
    bookingForm.reset();
    return;
  }

  if (!CONFIG.web3formsKey || CONFIG.web3formsKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
    const subject = encodeURIComponent(`Booking request — ${formData.get("name") || ""}`);
    const body = encodeURIComponent([...formData.entries()].map(([k, v]) => `${k}: ${v}`).join("\n"));
    window.location.href = `mailto:${CONFIG.ownerEmail}?subject=${subject}&body=${body}`;
    toast("Opening your email app to send your booking request…");
    return;
  }

  const fd = new FormData();
  fd.append("access_key", CONFIG.web3formsKey);
  fd.append("subject", `📅 NEW BOOKING — ${formData.get("name") || "website"}`);
  fd.append("from_name", CONFIG.businessName);
  for (const [k, v] of formData.entries()) fd.append(k.charAt(0).toUpperCase() + k.slice(1), v);

  btn.disabled = true;
  const orig = btn.textContent;
  btn.textContent = "Sending…";
  try {
    if (window.PSFormConsent) PSFormConsent.stamp(fd); // timestamped privacy/marketing consent
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: fd });
    const data = await res.json();
    if (!(res.ok && data.success)) throw new Error(data.message || "Send failed");
    bookingForm.reset();
    toast(`Thanks ${firstName}! Your request is in. We'll confirm shortly.`);
    bookNote.textContent = "Sent ✓ — we'll be in touch soon.";
  } catch (_) {
    toast(`Couldn't send. Please call ${CONFIG.phone}.`);
    bookNote.textContent = `Something went wrong. Please call ${CONFIG.phone}.`;
  } finally {
    btn.disabled = false;
    btn.textContent = orig;
  }
}
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  submitBooking(new FormData(bookingForm));
});

// --- Mobile nav ---
const navToggle = $("navToggle");
const navLinks = $("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}));

// --- Toast ---
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => (t.hidden = true), 300);
  }, 4000);
}

// --- Init ---
renderCuts();
renderServices();
renderShop();
renderContact();
renderReviews();
