/* ===== BURAYI DÜZENLEYİN ===== */

// Ekip üyeleri: ad, görev, kısa tanıtım ve bağlantıları değiştirin.
// photo: örn. "assets/ekip/ali.jpg" (boş bırakılırsa baş harfler gösterilir)
// github / linkedin: tam adres yazın (boş bırakılırsa bağlantı gizlenir)
const team = [
  { name: "Hüseyin Budak",  role: "Yazılım Mühendisi", bio: "", photo: "", github: "", linkedin: "" },
  { name: "Berat Cömert",   role: "Yazılım Mühendisi", bio: "", photo: "", github: "", linkedin: "" },
  { name: "İsa Sarıoğlan",  role: "Yazılım Mühendisi", bio: "", photo: "", github: "", linkedin: "" },
  { name: "Hasan Doğan",    role: "Yazılım Mühendisi", bio: "", photo: "", github: "", linkedin: "" },
  { name: "Özkan Özarslan", role: "Yazılım Mühendisi", bio: "", photo: "", github: "", linkedin: "" },
];

// İletişim formunun gideceği adres
const CONTACT_EMAIL = "fiveinio@gmail.com";

/* ===== SİTE KODU ===== */

document.documentElement.classList.add("js");

// Ekip kartları
const teamGrid = document.getElementById("teamGrid");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

team.forEach((person, index) => {
  const card = el("article", "card member reveal");
  card.dataset.member = index;
  card.tabIndex = 0;

  const avatar = el("div", "avatar");
  if (person.photo) {
    const img = el("img");
    img.src = person.photo;
    img.alt = person.name;
    avatar.append(img);
  } else {
    avatar.textContent = person.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toLocaleUpperCase("tr");
  }

  const links = el("div", "member-links");
  [["GitHub", person.github], ["LinkedIn", person.linkedin]].forEach(([label, url]) => {
    if (!url) return;
    const a = el("a", "", label);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    links.append(a);
  });

  card.append(avatar, el("h3", "", person.name), el("p", "role", person.role), el("p", "bio", person.bio), links);
  teamGrid.append(card);
});

// Logodaki kenarlar ile ekip kartlarını eşleştir
const sides = document.querySelectorAll(".side");
const cards = document.querySelectorAll(".member");
const caption = document.getElementById("pentagonCaption");
const defaultCaption = caption.textContent;

function highlight(index) {
  sides.forEach((s) => s.classList.toggle("active", Number(s.dataset.member) === index));
  cards.forEach((c) => c.classList.toggle("active", Number(c.dataset.member) === index));
  const person = team[index];
  caption.textContent = person ? `${person.name} · ${person.role}` : defaultCaption;
}

[...sides, ...cards].forEach((node) => {
  const index = Number(node.dataset.member);
  node.addEventListener("mouseenter", () => highlight(index));
  node.addEventListener("mouseleave", () => highlight(-1));
  node.addEventListener("focus", () => highlight(index));
  node.addEventListener("blur", () => highlight(-1));
});

// Mobil menü
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
}

menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Kaydırınca üst menüye çizgi ekle
const header = document.getElementById("header");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 8), { passive: true });

// Kaydırdıkça görünme efekti
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

// İletişim formu: şimdilik sunucu yok, ziyaretçinin e-posta uygulaması açılır
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");
const mailLink = document.getElementById("mailLink");
mailLink.href = `mailto:${CONTACT_EMAIL}`;
mailLink.textContent = CONTACT_EMAIL;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const fields = [...form.querySelectorAll("input, textarea")];
  fields.forEach((f) => f.setAttribute("aria-invalid", String(!f.value.trim() || !f.checkValidity())));
  const firstInvalid = fields.find((f) => f.getAttribute("aria-invalid") === "true");

  if (firstInvalid) {
    statusText.textContent = "Lütfen tüm alanları geçerli şekilde doldurun.";
    firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const subject = `Web sitesinden mesaj: ${data.get("name")}`;
  const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  statusText.textContent = "E-posta uygulamanız açılıyor. Mesajı oradan gönderin.";
});

document.getElementById("year").textContent = new Date().getFullYear();
