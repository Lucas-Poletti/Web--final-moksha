// =====================================================================
//  MOKSHA LIBRETAS — tienda
//  Todo lo que se edita seguido está arriba de todo: promo, categorías
//  y productos. El resto del archivo es el funcionamiento de la página.
// =====================================================================

const WHATSAPP_NUMBER = "541137831185";
const CONTACT_EMAIL = "mokshalibretas@gmail.com";

// ---------- PAGO POR TRANSFERENCIA ----------
// Datos que ve la persona al terminar la compra y que le llegan por mail. COMPLETAR con los datos reales.
const PAYMENT = {
    alias: "maiitaliano.bna",
    cbu: "0110047130004708801601",
    titular: "ITALIANO MAILEN AGOSTINA",
    banco: "Banco Nación · CA $ 00640470880160",
    plazoHoras: 48
};

// Dirección del "script de Google" que guarda los pedidos y manda los mails automáticos.
// Mientras esté vacía, la página funciona en MODO PRUEBA: muestra todo pero no manda mails ni guarda nada.
// Cómo conseguirla: ver el archivo "google-apps-script.gs".
const ORDER_ENDPOINT = "https://script.google.com/macros/s/AKfycbxoqMRpLA8eEhhv41PYJM3iDLNxEG0eDFYaaUPbyAGoiN9k5jQ1ZRWLMIIzt_-DlGmx2Q/exec";

// Formas de entrega (sin precios: el costo se coordina después)
const DELIVERY_OPTIONS = [
    { id: "retiro", label: "Retiro en persona", detail: "Coordinamos día y lugar por mail o WhatsApp." },
    { id: "envio", label: "Envío a domicilio", detail: "El costo del envío se coordina según tu zona." }
];

// Texto de la barrita de arriba de todo. Podés poner varias frases: van rotando.
const PROMO_BAR = [
    "✨ Interior a elección sin costo extra: lisas, rayadas, cuadriculadas o punteadas",
    "📅 Todas las libretas incluyen almanaque 2026 y 2027",
    "💬 Hacé tu pedido por WhatsApp en un minuto"
];

// Diapositivas de la portada. La primera es una PROMO DE EJEMPLO: cambiá el texto por la promo real.
const HERO_SLIDES = [
    {
        eyebrow: "🎁 Promo (texto de ejemplo)",
        title: "Volvé a clases <em>organizada</em>",
        text: "Acá va la promo del mes: por ejemplo, un descuento llevando 2 agendas o envío gratis en tu zona. Cambiá este texto en script.js.",
        button: { label: "Ver agendas", href: "#cat-agendas" },
        images: ["img/modelo-16-7.png", "img/modelo-1.png", "img/modelo-16-5.png"],
        sticker: "Promo 💕"
    },
    {
        eyebrow: "✨ Libretas personalizadas",
        title: "Tu libreta,<br><em>a tu manera</em>",
        text: "Elegí fondos, tipografías y el interior que quieras: hojas lisas, rayadas, cuadriculadas o punteadas, sin costo extra.",
        button: { label: "Ver libretas", href: "#cat-libretas" },
        images: ["img/modelo-3.png", "img/modelo-10.png", "img/modelo-1.png"],
        sticker: "Hecha a medida 💕"
    }
];

// Categorías. "image" es la foto de la tarjeta de la categoría (después la reemplazan por fotos editadas).
const CATEGORIES = [
    { id: "agendas", name: "Agendas", icon: "📅", image: "img/modelo-16-7.png",
      description: "Agendas diarias, semanales y para docentes. Todas con almanaque 2026 y 2027." },
    { id: "libretas", name: "Libretas", icon: "📓", image: "img/modelo-16-6.png",
      description: "Libretas personalizadas y temáticas: lectura, viajes, recetas, facultad y más." },
    { id: "infantil", name: "Infantil", icon: "🧸", image: "img/modelo-8.png",
      description: "Para los más chicos: recetarios y libros para colorear." },
    { id: "imprimibles", name: "Imprimibles", icon: "🖨️", image: "img/modelo-2.png",
      description: "Archivos para descargar e imprimir en casa." },
    { id: "psico-uba", name: "Cuadernillos Psico UBA", short: "Psico UBA", icon: "🎓", image: "img/modelo-12.png",
      description: "Cuadernillos y material de estudio para la carrera de Psicología (UBA)." }
];

// Lo que trae cada libreta / agenda (se muestra en la página de cada producto).
const COMMON_FEATURES = [
    "50 hojas listas para tus ideas",
    "Almanaque 2026 y 2027 incluido",
    "Interior a elección: liso, rayado, cuadriculado o punteado (sin costo extra)",
    "Tapa dura y hojas resistentes",
    "Portada personalizada con tu nombre, colores y diseño"
];

// PRODUCTOS
//  id:       nombre corto para el link (sin espacios ni tildes)
//  category: id de la categoría de arriba
//  size:     medidas que se muestran
//  images:   todas las fotos (la primera es la principal)
//  options:  (opcional) variantes con precio distinto
const products = [
    // ---------- AGENDAS ----------
    { id: "agenda-docente", category: "agendas", name: "Agenda Docente", size: "15 x 21 cm", price: 10000,
      images: ["img/modelo-1.png", "img/modelo-1-2.png"], badge: "Más Vendido",
      short: "Organización total para el aula: planificador, asistencia y seguimiento de alumnos.",
      description: "Pensada para docentes: datos personales y del establecimiento, horarios, planificador mensual y semanal, registro de asistencia y seguimiento de alumnos. Todo en un solo lugar para que el año escolar sea más simple." },
    { id: "agenda-diaria-semanal", category: "agendas", name: "Agenda Diaria Semanal", size: "A5 · 14,8 x 21 cm", price: 8000,
      images: ["img/modelo-16-3.png", "img/modelo-16-7.png"], badge: "",
      short: "Semana a la vista con espacio para cada día, agenda de contactos y calendario mensual.",
      description: "Cada semana en dos páginas con lugar para notas, más agenda de contactos (A-B-C) y calendario mensual para tener todo el año a mano." },
    { id: "agenda-diaria-horarios", category: "agendas", name: "Agenda Diaria con Horarios", size: "A5 · 14,8 x 21 cm", price: 10000,
      images: ["img/modelo-16-4.png", "img/modelo-16-7.png"], badge: "",
      short: "Un día por página con horarios para organizar turnos, clases o reuniones.",
      description: "Cada día con su grilla de horarios, ideal para turnos, clases o reuniones. Incluye agenda de contactos y calendario mensual." },
    { id: "agenda-horarios-semana", category: "agendas", name: "Agenda Diaria con Horarios y Semana a la vista", size: "A5 · 14,8 x 21 cm", price: 10000,
      images: ["img/modelo-16-5.png", "img/modelo-16-7.png"], badge: "Nuevo",
      short: "Lo mejor de las dos: días con horarios y vista semanal.",
      description: "Combina la vista diaria con horarios y la vista semanal, para planificar en grande y en detalle. Incluye contactos, calendario mensual y fases lunares." },
    { id: "planner-semanal", category: "agendas", name: "Planner Semanal", size: "21 x 15 cm", price: 6000,
      images: ["img/modelo-3.png"], badge: "",
      short: "Sin fechas fijas para que lo uses cuando quieras. Prioridades y metas semanales.",
      description: "Planner sin fechas: empezalo cuando quieras. Espacio para prioridades, metas de la semana, pendientes y notas." },
    { id: "organizador-clientes", category: "agendas", name: "Organizador de clientes", size: "15 x 21 cm", price: 8000,
      images: ["img/modelo-9.png"], badge: "",
      short: "Perfecto para emprendedores: control de pedidos, pagos y datos de contacto.",
      description: "Para emprendedoras y emprendedores: fichas de clientes, registro de pedidos, pagos y entregas, todo ordenado." },
    { id: "calendario-anual", category: "agendas", name: "Calendario Anual", size: "21 x 15 cm", price: 2500,
      images: ["img/modelo-2.png"], badge: "Popular",
      short: "Vista clara de todo tu año en un formato práctico y decorativo para tu escritorio.",
      description: "Todo el año a la vista, mes por mes, en un formato práctico para el escritorio." },

    // ---------- LIBRETAS ----------
    { id: "libreta-personalizada", category: "libretas", name: "Libreta personalizada", size: "A4, A5 o A6", price: 5000,
      images: ["img/modelo-16-6.png", "img/modelo-16-2.png"], badge: "",
      short: "Elegí tamaño, cantidad de hojas y el tipo de hoja que más te guste.",
      description: "La libreta clásica de Moksha, con tu diseño en la tapa. Elegí el tamaño, la cantidad de hojas y el interior: liso, rayado, cuadriculado o punteado (¡o combinados!).",
      options: [
        { label: "A5 · 24 hojas", price: 3800 }, { label: "A5 · 48 hojas", price: 5000 }, { label: "A5 · 96 hojas", price: 6500 },
        { label: "A6 · 24 hojas", price: 2000 }, { label: "A6 · 48 hojas", price: 3500 },
        { label: "A4 · 48 hojas", price: 7000 }, { label: "A4 · 96 hojas", price: 10000 }
      ] },
    { id: "diario-lectura", category: "libretas", name: "Diario de lectura", size: "15 x 21 cm", price: 6000,
      images: ["img/modelo-4.png"], badge: "",
      short: "Registrá tus libros favoritos, puntuaciones y reseñas de cada aventura literaria.",
      description: "Para lectoras y lectores: fichas de cada libro, puntuación, frases favoritas, reseñas y desafíos de lectura." },
    { id: "lectura-bolsillo", category: "libretas", name: "Lectura bolsillo", size: "10,5 x 15 cm", price: 4000,
      images: ["img/modelo-5.png"], badge: "",
      short: "Versión compacta para llevar tus notas de lectura siempre con vos.",
      description: "La versión chiquita del diario de lectura, para llevar en la mochila o la cartera." },
    { id: "bitacora-viajes", category: "libretas", name: "Bitácora de viajes", size: "15 x 21 cm", price: 10000,
      images: ["img/modelo-6.png"], badge: "",
      short: "Espacio para itinerarios, mapas, recuerdos y anécdotas de tus destinos soñados.",
      description: "Planificá el viaje y guardá los recuerdos: itinerarios, presupuesto, lugares para visitar y páginas para anécdotas." },
    { id: "recetas", category: "libretas", name: "Recetas", size: "15 x 21 cm", price: 6000,
      images: ["img/modelo-7.png"], badge: "",
      short: "Tu propio libro de cocina, organizado por entradas, platos principales y postres.",
      description: "Tu recetario propio, con secciones para entradas, platos principales y postres, y lugar para ingredientes y pasos." },
    { id: "diario-embarazo", category: "libretas", name: "Diario de embarazo", size: "21 x 15 cm", price: 9000,
      images: ["img/modelo-10.png"], badge: "Premium",
      short: "Semana a semana para atesorar cada momento y emoción de esta etapa única.",
      description: "Un recuerdo para toda la vida: semana a semana, ecografías, emociones y primeras compras." },
    { id: "primeros-anos", category: "libretas", name: "Primeros años", size: "21 x 15 cm", price: 9000,
      images: ["img/modelo-11.png"], badge: "",
      short: "Álbum de recuerdos desde el nacimiento hasta los primeros pasos y palabras.",
      description: "Para registrar los primeros años del bebé: nacimiento, primeros pasos, primeras palabras y fotos." },
    { id: "universitaria-completa", category: "libretas", name: "Universitaria Completa", size: "21 x 15 cm", price: 9000,
      images: ["img/modelo-12.png"], badge: "",
      short: "Control de finales, parciales, horarios y mucho espacio para apuntes.",
      description: "Todo para la facultad: materias, horarios, parciales, finales y mucho espacio para apuntes." },
    { id: "universitaria-economica", category: "libretas", name: "Universitaria Económica", size: "21 x 15 cm", price: 4400,
      images: ["img/modelo-13.png"], badge: "",
      short: "Lo esencial para cursar: calendario de exámenes y hojas rayadas de calidad.",
      description: "La versión esencial para cursar: calendario de exámenes y hojas para apuntes." },
    { id: "futbolera", category: "libretas", name: "Futbolera", size: "15 x 21 cm", price: 6000,
      images: ["img/modelo-14.png"], badge: "",
      short: "Para fanáticos: fixture, seguimiento de tu equipo y espacio para tus partidos.",
      description: "Para fanáticos del fútbol: fixture, seguimiento de tu equipo y estadísticas de tus propios partidos." },

    // ---------- INFANTIL ----------
    { id: "recetas-kids", category: "infantil", name: "Recetas Kids", size: "15 x 10 cm", price: 3500,
      images: ["img/modelo-8.png"], badge: "",
      short: "Divertido y visual, para que los más chicos anoten sus primeras recetas.",
      description: "Un recetario divertido y visual para que los chicos anoten y dibujen sus primeras recetas." },
    { id: "para-colorear", category: "infantil", name: "Para colorear", size: "Consultar", price: 2500,
      images: ["img/modelo-15.png", "img/modelo-15-2.png"], badge: "Nuevo",
      short: "Hojas gruesas para que los colores y fibras no traspasen el papel.",
      description: "Dibujos para colorear en hojas gruesas, para que las fibras y marcadores no traspasen." }

    // ---------- IMPRIMIBLES y PSICO UBA ----------
    // Todavía no tienen productos: la categoría muestra "Próximamente".
    // Para agregar uno, copiá cualquier producto de arriba y cambiá category: "imprimibles" o "psico-uba".
];

// Preguntas frecuentes (completen con la info real)
const FAQS = [
    { q: "¿Puedo elegir el interior de la libreta?", a: "Sí. Elegís hojas lisas, rayadas, cuadriculadas o punteadas, y las podés combinar como quieras, sin costo extra." },
    { q: "¿Cuánto tarda mi pedido?", a: "Completar con el tiempo de producción real (por ejemplo: entre X y Y días hábiles)." },
    { q: "¿Hacen envíos?", a: "Completar con las zonas de envío, los costos y si hay retiro en persona." },
    { q: "¿Cómo pago?", a: "Completar con los medios de pago (transferencia, Mercado Pago, efectivo, etc.)." },
    { q: "¿Puedo pedir un diseño 100% personalizado?", a: "¡Sí! Escribinos por WhatsApp con tu idea y la armamos juntas." }
];

// =====================================================================
//  A PARTIR DE ACÁ: funcionamiento (no hace falta tocar)
// =====================================================================

const CART_KEY = "mokshaCartV3";
const THEME_KEY = "mokshaTheme";
const VIEW_KEY = "mokshaGridView";
let cart = [];

const money = n => "$" + n.toLocaleString("es-AR");
const byId = id => products.find(p => p.id === id);
const catById = id => CATEGORIES.find(c => c.id === id);
const productsIn = catId => products.filter(p => p.category === catId);
const minPrice = p => p.options ? Math.min(...p.options.map(o => o.price)) : p.price;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// ==================== TEMA ====================
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    const meta = document.getElementById("metaThemeColor");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#15111c" : "#fdfbff");
}
function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
}

// ==================== INICIO ====================
document.addEventListener("DOMContentLoaded", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    renderPromoBar();
    renderNav();
    loadCart();
    renderCart();
    updateCartCount();
    initLightbox();
    document.getElementById("footerYear").textContent = new Date().getFullYear();
    window.addEventListener("hashchange", route);
    route();
});

// ==================== BARRA DE PROMO ====================
function renderPromoBar() {
    const bar = document.getElementById("promoBar");
    if (!PROMO_BAR.length) { bar.style.display = "none"; return; }
    let i = 0;
    bar.innerHTML = `<span>${PROMO_BAR[0]}</span>`;
    if (PROMO_BAR.length > 1) {
        setInterval(() => {
            i = (i + 1) % PROMO_BAR.length;
            const span = bar.querySelector("span");
            span.classList.add("fade");
            setTimeout(() => { span.textContent = PROMO_BAR[i]; span.classList.remove("fade"); }, 300);
        }, 4500);
    }
}

// ==================== MENÚ / NAVEGACIÓN ====================
function renderNav() {
    const count = id => productsIn(id).length;
    document.getElementById("navMenu").innerHTML =
        `<li><a href="#inicio" data-nav="home">Inicio</a></li>` +
        CATEGORIES.map(c => `<li><a href="#cat-${c.id}" data-nav="${c.id}">${c.short || c.name}</a></li>`).join("");
    document.getElementById("drawerCats").innerHTML = CATEGORIES.map(c => `
        <li><a href="#cat-${c.id}" onclick="closeDrawer()">
            <span>${c.icon} ${c.name}</span><span class="drawer-count">${count(c.id) || "Pronto"}</span>
        </a></li>`).join("");
    document.getElementById("footerCats").innerHTML = CATEGORIES.map(c => `<li><a href="#cat-${c.id}">${c.name}</a></li>`).join("");
}

function openDrawer(focusSearch) {
    document.getElementById("drawer").classList.add("open");
    document.getElementById("drawer").setAttribute("aria-hidden", "false");
    document.getElementById("drawerOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
    if (focusSearch) setTimeout(() => document.getElementById("searchInput").focus(), 250);
}
function closeDrawer() {
    document.getElementById("drawer").classList.remove("open");
    document.getElementById("drawer").setAttribute("aria-hidden", "true");
    document.getElementById("drawerOverlay").classList.remove("open");
    document.body.style.overflow = "";
}
function submitSearch(e) {
    e.preventDefault();
    const q = document.getElementById("searchInput").value.trim();
    closeDrawer();
    searchQuery = q;
    if (location.hash === "#buscar") route(); else location.hash = "#buscar";
}

// ==================== RUTAS (cada "página") ====================
let searchQuery = "";
function route() {
    // Links internos: #inicio, #categorias, #cat-agendas, #producto-agenda-docente, #buscar, #nosotros, #contacto, #preguntas
    const h = location.hash.replace(/^#/, "");
    let page = h, param = "";
    if (h.startsWith("cat-")) { page = "categoria"; param = h.slice(4); }
    else if (h.startsWith("producto-")) { page = "producto"; param = h.slice(9); }
    else if (h === "inicio") page = "";
    if (page === "buscar") param = searchQuery;
    const app = document.getElementById("app");
    let active = "home";
    gallery = { id: null, index: 0 };
    clearInterval(heroTimer);

    if (page === "" ) { app.innerHTML = viewHome(); initHeroSlider(); }
    else if (page === "categorias") { app.innerHTML = viewAllCategories(); active = "categorias"; }
    else if (page === "categoria" && catById(param)) { app.innerHTML = viewCategory(param); active = param; }
    else if (page === "producto" && byId(param)) { app.innerHTML = viewProduct(param); active = byId(param).category; initGallery(param); }
    else if (page === "buscar") { app.innerHTML = viewSearch(param); active = ""; }
    else if (page === "nosotros") { app.innerHTML = viewAbout(); active = ""; }
    else if (page === "contacto") { app.innerHTML = viewContact(); active = ""; }
    else if (page === "preguntas") { app.innerHTML = viewFaq(); active = ""; }
    else if (page === "finalizar") { app.innerHTML = cart.length ? viewCheckout() : viewEmptyCheckout(); active = ""; }
    else if (page === "pedido-confirmado" && lastOrder) { app.innerHTML = viewOrderDone(lastOrder); active = ""; }
    else { app.innerHTML = viewNotFound(); active = ""; }

    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === active));
    const t = { "": "Inicio", categoria: catById(param)?.name, producto: byId(param)?.name, buscar: "Buscar", nosotros: "Nosotros", contacto: "Contacto", preguntas: "Preguntas frecuentes", categorias: "Categorías", finalizar: "Finalizar compra", "pedido-confirmado": "Pedido confirmado" }[page];
    document.title = `${t || "Moksha"} | Moksha Libretas`;
    window.scrollTo(0, 0);
}

function breadcrumb(items) {
    return `<nav class="breadcrumb" aria-label="Estás en">` + items.map((it, i) =>
        i === items.length - 1 ? `<span aria-current="page">${esc(it.label)}</span>` : `<a href="${it.href}">${esc(it.label)}</a><span class="sep">›</span>`
    ).join("") + `</nav>`;
}

// ---------- Tarjeta de producto (se usa en todas las grillas) ----------
function productCard(p) {
    const price = p.options ? `Desde ${money(minPrice(p))}` : (p.price > 0 ? money(p.price) : "Consultar");
    const extra = p.images.length > 1 ? `<span class="card-photos">📷 ${p.images.length} fotos</span>` : "";
    return `
        <article class="shop-card">
            <a href="#producto-${p.id}" class="shop-card-img">
                ${p.badge ? `<span class="product-badge">${esc(p.badge)}</span>` : ""}
                <img src="${p.images[0]}" alt="${esc(p.name)}" class="main-img" loading="lazy">
                ${p.images[1] ? `<img src="${p.images[1]}" alt="" class="hover-img" loading="lazy">` : ""}
                ${extra}
            </a>
            <div class="shop-card-body">
                <span class="shop-card-size">${esc(p.size)}</span>
                <h3><a href="#producto-${p.id}">${esc(p.name)}</a></h3>
                <p class="shop-card-desc">${esc(p.short)}</p>
                <div class="shop-card-bottom">
                    <span class="shop-card-price">${price}</span>
                    <a href="#producto-${p.id}" class="shop-card-link">Ver detalle →</a>
                </div>
            </div>
        </article>`;
}

function productGrid(list) {
    let view = "grid";
    try { view = localStorage.getItem(VIEW_KEY) || "grid"; } catch (e) {}
    return `<div class="shop-grid ${view === "list" ? "is-list" : ""}" id="shopGrid">${list.map(productCard).join("")}</div>`;
}

function setView(view) {
    try { localStorage.setItem(VIEW_KEY, view); } catch (e) {}
    document.getElementById("shopGrid")?.classList.toggle("is-list", view === "list");
    document.querySelectorAll(".view-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
}

function categoryTiles() {
    return `<div class="cat-tiles">` + CATEGORIES.map(c => {
        const n = productsIn(c.id).length;
        return `
        <a class="cat-tile" href="#cat-${c.id}">
            <div class="cat-tile-img"><img src="${c.image}" alt="" loading="lazy"></div>
            <div class="cat-tile-info">
                <h3>${c.icon} ${c.name}</h3>
                <span>${n ? `${n} modelo${n > 1 ? "s" : ""}` : "Próximamente"}</span>
            </div>
        </a>`;
    }).join("") + `</div>`;
}

// ---------- INICIO ----------
function viewHome() {
    const featured = products.filter(p => p.badge).slice(0, 4);
    return `
    <section class="hero hero-alt hero-slider" id="hero">
        ${HERO_SLIDES.map((s, i) => `
        <div class="hero-slide ${i === 0 ? "active" : ""}">
            <div class="container hero-alt-grid">
                <div class="hero-alt-text">
                    <span class="hero-eyebrow">${s.eyebrow}</span>
                    <h1>${s.title}</h1>
                    <p>${s.text}</p>
                    <div class="hero-buttons">
                        <a href="${s.button.href}" class="btn btn-primary">${s.button.label}</a>
                        <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Pedir por WhatsApp</a>
                    </div>
                </div>
                <div class="hero-alt-visual" aria-hidden="true">
                    <div class="hero-blob"></div>
                    <img src="${s.images[0]}" class="hero-card hero-card-back" alt="">
                    <img src="${s.images[1]}" class="hero-card hero-card-mid" alt="">
                    <img src="${s.images[2]}" class="hero-card hero-card-front" alt="">
                    <span class="hero-sticker">${s.sticker}</span>
                </div>
            </div>
        </div>`).join("")}
        ${HERO_SLIDES.length > 1 ? `
        <button class="hero-arrow hero-arrow-prev" onclick="stepSlide(-1)" aria-label="Diapositiva anterior">‹</button>
        <button class="hero-arrow hero-arrow-next" onclick="stepSlide(1)" aria-label="Diapositiva siguiente">›</button>
        <div class="hero-dots">${HERO_SLIDES.map((_, i) => `<button class="${i === 0 ? "active" : ""}" onclick="goSlide(${i})" aria-label="Ir a la diapositiva ${i + 1}"></button>`).join("")}</div>` : ""}
    </section>

    <!-- Accesos rápidos a las categorías (reemplaza las tarjetas grandes) -->
    <nav class="quick-cats" aria-label="Categorías">
        <div class="container quick-cats-row">
            ${CATEGORIES.map(c => `<a href="#cat-${c.id}" class="quick-cat"><span class="quick-cat-icon">${c.icon}</span>${c.short || c.name}</a>`).join("")}
        </div>
    </nav>

    <section class="shop-section shop-section-alt">
        <div class="container">
            <div class="shop-section-head row">
                <div>
                    <h2 class="shop-title">Los más elegidos</h2>
                    <p class="shop-sub">Los favoritos de nuestras clientas</p>
                </div>
                <a href="#categorias" class="see-all">Ver todo →</a>
            </div>
            <div class="shop-grid">${featured.map(productCard).join("")}</div>
        </div>
    </section>

    <section class="benefits">
        <div class="container">
            <div class="benefits-grid">
                <div class="benefit-card"><div class="benefit-icon">✨</div><h3>Personalización</h3><p>Contanos tu idea y la hacemos realidad. Elegís portada, colores y estructura interna.</p></div>
                <div class="benefit-card"><div class="benefit-icon">📓</div><h3>Calidad Premium</h3><p>Hojas resistentes y tapas duras para que te acompañen a todos lados.</p></div>
                <div class="benefit-card"><div class="benefit-icon">🎁</div><h3>El Regalo Ideal</h3><p>El detalle perfecto para esa persona especial, hecho a medida y con amor.</p></div>
            </div>
        </div>
    </section>`;
}

let heroTimer = null;
function goSlide(i) {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dots button");
    if (!slides.length) return;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    dots.forEach((d, k) => d.classList.toggle("active", k === i));
    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
        const cur = [...document.querySelectorAll(".hero-slide")].findIndex(s => s.classList.contains("active"));
        if (cur < 0) return clearInterval(heroTimer);
        goSlide((cur + 1) % HERO_SLIDES.length);
    }, 6000);
}
function stepSlide(d) {
    const cur = [...document.querySelectorAll(".hero-slide")].findIndex(s => s.classList.contains("active"));
    const n = HERO_SLIDES.length;
    goSlide(((cur + d) % n + n) % n);
}
function initHeroSlider() {
    if (HERO_SLIDES.length < 2) return;
    goSlide(0);
    const hero = document.getElementById("hero");
    // se frena mientras el mouse está encima, para poder leer
    hero.addEventListener("mouseenter", () => clearInterval(heroTimer));
    hero.addEventListener("mouseleave", () => stepSlide(0));
    // deslizar con el dedo en el celular
    let x0 = null;
    hero.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) stepSlide(dx < 0 ? 1 : -1);
        x0 = null;
    });
}

// ---------- TODAS LAS CATEGORÍAS ----------
function viewAllCategories() {
    return `
    <section class="shop-section page-top">
        <div class="container">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: "Categorías" }])}
            <h1 class="page-title">Categorías</h1>
            ${categoryTiles()}
        </div>
    </section>`;
}

// ---------- UNA CATEGORÍA ----------
function viewCategory(catId) {
    const c = catById(catId);
    const list = productsIn(catId);
    const chips = CATEGORIES.map(x => `<a href="#cat-${x.id}" class="chip ${x.id === catId ? "active" : ""}">${x.icon} ${x.name}</a>`).join("");
    let view = "grid";
    try { view = localStorage.getItem(VIEW_KEY) || "grid"; } catch (e) {}
    const body = list.length ? `
            <div class="toolbar">
                <span>${list.length} modelo${list.length > 1 ? "s" : ""}</span>
                <div class="toolbar-right">
                    <select id="sortSelect" onchange="sortCategory('${catId}', this.value)" aria-label="Ordenar">
                        <option value="">Ordenar: destacados</option>
                        <option value="asc">Precio: menor a mayor</option>
                        <option value="desc">Precio: mayor a menor</option>
                        <option value="az">Nombre: A-Z</option>
                    </select>
                    <div class="view-switch" role="group" aria-label="Vista">
                        <button class="view-btn ${view === "grid" ? "active" : ""}" data-view="grid" onclick="setView('grid')" aria-label="Ver en cuadrícula" title="Cuadrícula">▦</button>
                        <button class="view-btn ${view === "list" ? "active" : ""}" data-view="list" onclick="setView('list')" aria-label="Ver en lista" title="Lista">☰</button>
                    </div>
                </div>
            </div>
            ${productGrid(list)}` : `
            <div class="empty-state">
                <div class="empty-icon">${c.icon}</div>
                <h3>Próximamente</h3>
                <p>Estamos preparando los productos de esta categoría. Mientras tanto, consultanos por WhatsApp.</p>
                <a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola! Quería consultar por " + c.name)}">Consultar por WhatsApp</a>
            </div>`;
    return `
    <section class="shop-section page-top">
        <div class="container">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: c.name }])}
            <div class="cat-header">
                <img src="${c.image}" alt="" class="cat-header-img">
                <div>
                    <h1 class="page-title">${c.icon} ${c.name}</h1>
                    <p class="shop-sub">${esc(c.description)}</p>
                </div>
            </div>
            <div class="chips">${chips}</div>
            ${body}
        </div>
    </section>`;
}

function sortCategory(catId, how) {
    let list = productsIn(catId).slice();
    if (how === "asc") list.sort((a, b) => minPrice(a) - minPrice(b));
    if (how === "desc") list.sort((a, b) => minPrice(b) - minPrice(a));
    if (how === "az") list.sort((a, b) => a.name.localeCompare(b.name, "es"));
    document.getElementById("shopGrid").innerHTML = list.map(productCard).join("");
}

// ---------- PÁGINA DE UN PRODUCTO ----------
function viewProduct(id) {
    const p = byId(id);
    const c = catById(p.category);
    const related = productsIn(p.category).filter(x => x.id !== p.id).slice(0, 4);
    const opts = p.options ? `
        <div class="pd-options">
            <label class="pd-label">Tamaño y hojas</label>
            <div class="pd-option-list">
                ${p.options.map((o, i) => `<button type="button" class="pd-option ${o.price === p.price || (i === 0 && !p.options.some(x => x.price === p.price)) ? "selected" : ""}" data-index="${i}" onclick="selectOption(this, ${o.price})">${esc(o.label)}<small>${money(o.price)}</small></button>`).join("")}
            </div>
        </div>` : "";
    const startPrice = p.options ? (p.options.find(o => o.price === p.price) || p.options[0]).price : p.price;
    const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola! Quiero consultar por "${p.name}" que vi en la página.`)}`;
    return `
    <section class="shop-section page-top">
        <div class="container">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: c.name, href: "#cat-" + c.id }, { label: p.name }])}
            <div class="pd-grid">
                <div class="pd-gallery">
                    <div class="pd-main">
                        ${p.badge ? `<span class="product-badge">${esc(p.badge)}</span>` : ""}
                        <img id="pdMainImg" src="${p.images[0]}" alt="${esc(p.name)}" title="Clic para ampliar">
                        ${p.images.length > 1 ? `
                        <button class="product-carousel-btn product-carousel-prev" onclick="galleryStep(-1)" aria-label="Foto anterior">‹</button>
                        <button class="product-carousel-btn product-carousel-next" onclick="galleryStep(1)" aria-label="Foto siguiente">›</button>
                        <span class="pd-counter" id="pdCounter">1 / ${p.images.length}</span>` : ""}
                    </div>
                    ${p.images.length > 1 ? `<div class="pd-thumbs">${p.images.map((src, i) => `<button class="pd-thumb ${i === 0 ? "active" : ""}" onclick="galleryGo(${i})" aria-label="Ver foto ${i + 1}"><img src="${src}" alt=""></button>`).join("")}</div>` : ""}
                </div>

                <div class="pd-info">
                    <span class="pd-cat"><a href="#cat-${c.id}">${c.icon} ${c.name}</a></span>
                    <h1 class="pd-title">${esc(p.name)}</h1>
                    <div class="pd-price" id="pdPrice">${startPrice > 0 ? money(startPrice) : "Consultar"}</div>
                    <p class="pd-short">${esc(p.short)}</p>

                    <dl class="pd-specs">
                        <div><dt>📐 Medidas</dt><dd>${esc(p.size)}</dd></div>
                        <div><dt>📄 Interior</dt><dd>Liso, rayado, cuadriculado o punteado</dd></div>
                    </dl>

                    ${opts}

                    <div class="pd-actions">
                        <div class="qty-box" aria-label="Cantidad">
                            <button type="button" onclick="pdQty(-1)" aria-label="Uno menos">−</button>
                            <span id="pdQty">1</span>
                            <button type="button" onclick="pdQty(1)" aria-label="Uno más">+</button>
                        </div>
                        <button class="btn btn-primary pd-add" onclick="addFromDetail('${p.id}')">Agregar al carrito</button>
                    </div>
                    <a class="btn btn-ghost pd-wa" href="${wa}" target="_blank" rel="noopener noreferrer">💬 Consultar por WhatsApp</a>

                    <details class="pd-block" open>
                        <summary>Descripción</summary>
                        <p>${esc(p.description)}</p>
                    </details>
                    <details class="pd-block" open>
                        <summary>Qué incluye</summary>
                        <ul class="pd-features">${COMMON_FEATURES.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
                    </details>
                    <details class="pd-block">
                        <summary>Envíos y pagos</summary>
                        <p>Hacés el pedido desde el carrito o por WhatsApp y coordinamos juntas el pago y la entrega. <em>(Completar con zonas de envío y medios de pago.)</em></p>
                    </details>
                    <div class="pd-share">
                        Compartir:
                        <a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(p.name + " - " + location.href)}">WhatsApp</a>
                        <button type="button" onclick="copyLink()">Copiar link</button>
                    </div>
                </div>
            </div>

            ${related.length ? `
            <div class="shop-section-head row related-head">
                <h2 class="shop-title">También te puede gustar</h2>
                <a href="#cat-${c.id}" class="see-all">Ver todo ${c.name} →</a>
            </div>
            <div class="shop-grid">${related.map(productCard).join("")}</div>` : ""}
        </div>
    </section>`;
}

let gallery = { id: null, index: 0 };
let pdState = { qty: 1, option: null };
function initGallery(id) {
    const p = byId(id);
    gallery = { id, index: 0 };
    const startIdx = p.options ? Math.max(0, p.options.findIndex(o => o.price === p.price)) : null;
    pdState = { qty: 1, option: startIdx };
    const main = document.getElementById("pdMainImg");
    main.addEventListener("click", () => openProductLightbox(p, gallery.index));
    // deslizar con el dedo en el celular
    let x0 = null;
    main.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    main.addEventListener("touchend", e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) galleryStep(dx < 0 ? 1 : -1);
        x0 = null;
    });
}
function galleryGo(i) {
    const p = byId(gallery.id);
    if (!p || !document.getElementById("pdMainImg")) return;
    const n = p.images.length;
    gallery.index = ((i % n) + n) % n;
    document.getElementById("pdMainImg").src = p.images[gallery.index];
    document.querySelectorAll(".pd-thumb").forEach((t, k) => t.classList.toggle("active", k === gallery.index));
    const counter = document.getElementById("pdCounter");
    if (counter) counter.textContent = `${gallery.index + 1} / ${n}`;
}
function galleryStep(d) { galleryGo(gallery.index + d); }
function selectOption(btn, price) {
    document.querySelectorAll(".pd-option").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    pdState.option = parseInt(btn.dataset.index, 10);
    document.getElementById("pdPrice").textContent = money(price);
}
function pdQty(d) {
    pdState.qty = Math.max(1, pdState.qty + d);
    document.getElementById("pdQty").textContent = pdState.qty;
}
function addFromDetail(id) {
    const p = byId(id);
    const opt = p.options && pdState.option !== null ? p.options[pdState.option] : null;
    addToCart(id, pdState.qty, opt);
}
function copyLink() {
    const done = () => showNotification("Link copiado", "success");
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, () => {});
}

// ---------- BÚSQUEDA ----------
function viewSearch(q) {
    const nq = norm(q);
    const found = nq ? products.filter(p => norm(`${p.name} ${p.short} ${catById(p.category).name}`).includes(nq)) : [];
    return `
    <section class="shop-section page-top">
        <div class="container">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: "Buscar" }])}
            <h1 class="page-title">${q ? `Resultados para “${esc(q)}”` : "Buscar"}</h1>
            <form class="inline-search" onsubmit="event.preventDefault(); location.hash=(searchQuery = this.q.value.trim(), location.hash === '#buscar' ? route() : location.hash = '#buscar')">
                <input name="q" type="search" value="${esc(q)}" placeholder="Buscar agendas, libretas..." aria-label="Buscar">
                <button class="btn btn-primary" type="submit">Buscar</button>
            </form>
            ${found.length ? `<p class="shop-sub">${found.length} resultado${found.length > 1 ? "s" : ""}</p>${productGrid(found)}` :
            `<div class="empty-state"><div class="empty-icon">🔍</div><h3>${q ? "No encontramos nada con esa búsqueda" : "¿Qué estás buscando?"}</h3><p>Probá con otra palabra o mirá las categorías.</p></div>${categoryTiles()}`}
        </div>
    </section>`;
}

// ---------- NOSOTROS ----------
function viewAbout() {
    return `
    <section class="shop-section page-top">
        <div class="container narrow">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: "Nosotros" }])}
            <div class="about-box">
                <img src="img/logo-icon.png" alt="" class="about-logo">
                <h1 class="page-title">Nosotros</h1>
                <p><em>(Texto para completar)</em> Acá va la historia de Moksha: quién hace las libretas, cómo empezó el emprendimiento y qué significa el nombre.</p>
                <p>Cada libreta se diseña a medida: elegís la portada, los colores y el interior, y nosotras la armamos para vos.</p>
                <a href="#contacto" class="btn btn-primary">Escribinos</a>
            </div>
        </div>
    </section>`;
}

// ---------- PREGUNTAS FRECUENTES ----------
function viewFaq() {
    return `
    <section class="shop-section page-top">
        <div class="container narrow">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: "Preguntas frecuentes" }])}
            <h1 class="page-title">Preguntas frecuentes</h1>
            ${FAQS.map(f => `<details class="pd-block faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}
        </div>
    </section>`;
}

// ---------- CONTACTO ----------
function viewContact() {
    return `
    <section class="contact-section page-top">
        <div class="container">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: "Contacto" }])}
            <div class="light-glass-form">
                <div class="contact-grid">
                    <div class="contact-info">
                        <h3>Hablemos</h3>
                        <p>¿Tenés preguntas sobre nuestros modelos o querés un pedido 100% tuyo? Escribinos y te ayudamos a encontrar el compañero perfecto para tu escritura.</p>
                        <div class="contact-item">
                            <div class="contact-icon">📧</div>
                            <div class="contact-text"><strong>Email</strong><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></div>
                        </div>
                        <div class="instagram-banner">
                            <div class="benefit-icon instagram-icon">📸</div>
                            <h4>¡Sumate a nuestra comunidad!</h4>
                            <p class="instagram-text">Seguinos en Instagram para ver nuevos modelos y novedades.</p>
                            <a href="https://www.instagram.com/mokshalibretas" target="_blank" rel="noopener noreferrer" class="btn-instagram-white">Ir a Instagram</a>
                        </div>
                    </div>
                    <div class="contact-form">
                        <form id="contactForm" onsubmit="handleContact(event)">
                            <div class="form-group" id="contactNameGroup"><label for="contactName">Nombre</label><input type="text" id="contactName" placeholder="Tu nombre" autocomplete="name"><span class="form-error">Por favor ingresá tu nombre</span></div>
                            <div class="form-group" id="contactEmailGroup"><label for="contactEmail">Email</label><input type="email" id="contactEmail" placeholder="tu@email.com" autocomplete="email"><span class="form-error">Por favor ingresá un email válido</span></div>
                            <div class="form-group" id="contactMessageGroup"><label for="contactMessage">Mensaje</label><textarea id="contactMessage" placeholder="¿Cómo podemos ayudarte?"></textarea><span class="form-error">Por favor ingresá tu mensaje</span></div>
                            <button type="submit" class="btn btn-primary" style="width: 100%;">ENVIAR MENSAJE</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>`;
}

function viewNotFound() {
    return `<section class="shop-section page-top"><div class="container"><div class="empty-state"><div class="empty-icon">📓</div><h3>No encontramos esta página</h3><a href="#inicio" class="btn btn-primary">Volver al inicio</a></div></div></section>`;
}

// ==================== LIGHTBOX (foto en grande) ====================
let lightbox = { images: [], index: 0, name: "" };
function openProductLightbox(p, start) {
    lightbox = { images: p.images.slice(), index: start || 0, name: p.name };
    updateLightbox();
    const lb = document.getElementById("productLightbox");
    lb.classList.add("active");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}
function updateLightbox() {
    const { images, index, name } = lightbox;
    const n = images.length;
    lightbox.index = ((index % n) + n) % n;
    document.getElementById("productLightboxImg").src = images[lightbox.index];
    document.getElementById("productLightboxImg").alt = name;
    document.getElementById("productLightboxCaption").textContent = n > 1 ? `${name} · ${lightbox.index + 1} / ${n}` : name;
    document.getElementById("productLightboxPrev").classList.toggle("is-hidden", n <= 1);
    document.getElementById("productLightboxNext").classList.toggle("is-hidden", n <= 1);
}
function closeLightbox() {
    const lb = document.getElementById("productLightbox");
    if (!lb.classList.contains("active")) return false;
    lb.classList.remove("active");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (gallery.id) galleryGo(lightbox.index);
    return true;
}
function initLightbox() {
    document.getElementById("productLightboxBackdrop").addEventListener("click", closeLightbox);
    document.getElementById("productLightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("productLightboxPrev").addEventListener("click", () => { lightbox.index--; updateLightbox(); });
    document.getElementById("productLightboxNext").addEventListener("click", () => { lightbox.index++; updateLightbox(); });
}

// ==================== CARRITO ====================
function loadCart() {
    try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
    cart = cart.filter(it => byId(it.id));
}
function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }

function addToCart(id, qty = 1, option = null) {
    const p = byId(id);
    const key = option ? `${id}|${option.label}` : id;
    const existing = cart.find(it => it.key === key);
    if (existing) existing.quantity += qty;
    else cart.push({ key, id, name: option ? `${p.name} (${option.label})` : p.name, price: option ? option.price : p.price, image: p.images[0], quantity: qty });
    saveCart(); renderCart(); updateCartCount();
    showNotification("Agregaste un producto al carrito", "success");
}
function updateCartQuantity(key, change) {
    const it = cart.find(i => i.key === key);
    if (!it) return;
    it.quantity += change;
    if (it.quantity <= 0) return removeFromCart(key);
    saveCart(); renderCart(); updateCartCount();
}
function removeFromCart(key) {
    cart = cart.filter(i => i.key !== key);
    saveCart(); renderCart(); updateCartCount();
}
function renderCart() {
    const box = document.getElementById("cartItems");
    if (!cart.length) {
        box.innerHTML = `<div class="empty-cart"><div class="empty-cart-icon">📓</div><p>Todavía no agregaste ningún producto.</p>
            <button class="btn btn-primary" onclick="toggleCart(); location.hash='#categorias'" style="margin-top: 20px;">Ver productos</button></div>`;
        document.getElementById("cartTotal").textContent = "$0";
        return;
    }
    let total = 0;
    box.innerHTML = cart.map(it => {
        total += it.price * it.quantity;
        const k = esc(it.key).replace(/'/g, "\\'");
        return `
        <div class="cart-item">
            <img src="${it.image}" alt="" loading="lazy">
            <div class="cart-item-details">
                <div class="cart-item-title">${esc(it.name)}</div>
                <div class="cart-item-price">${money(it.price)}</div>
                <div class="cart-controls">
                    <button class="qty-btn" onclick="updateCartQuantity('${k}', -1)" aria-label="Quitar uno">-</button>
                    <span class="qty-value">${it.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQuantity('${k}', 1)" aria-label="Agregar uno">+</button>
                    <button class="remove-item" onclick="removeFromCart('${k}')" aria-label="Eliminar del carrito">🗑️</button>
                </div>
            </div>
        </div>`;
    }).join("");
    document.getElementById("cartTotal").textContent = money(total);
}
function updateCartCount() {
    document.getElementById("cartCount").textContent = cart.reduce((s, i) => s + i.quantity, 0);
}
function toggleCart() {
    const m = document.getElementById("cartModal");
    m.classList.toggle("active");
    document.body.style.overflow = m.classList.contains("active") ? "hidden" : "";
}
function closeCart() { if (document.getElementById("cartModal").classList.contains("active")) toggleCart(); }

// ==================== PEDIDO POR WHATSAPP ====================
function goToCheckout() {
    if (!cart.length) return showNotification("Tu carrito está vacío", "error");
    closeCart();
    location.hash = "#finalizar";
}

function openCheckout() {
    if (!cart.length) return showNotification("Tu carrito está vacío", "error");
    toggleCart();
    let total = 0;
    document.getElementById("checkoutSummary").innerHTML = cart.map(it => {
        total += it.price * it.quantity;
        return `<div class="summary-row"><span>${esc(it.name)} (x${it.quantity})</span><strong>${money(it.price * it.quantity)}</strong></div>`;
    }).join("") + `<div class="summary-row summary-total"><span>Total estimado</span><span>${money(total)}</span></div>`;
    document.getElementById("checkoutModal").classList.add("active");
    document.body.style.overflow = "hidden";
}
function closeCheckout() {
    document.getElementById("checkoutModal").classList.remove("active");
    document.body.style.overflow = "";
}
function processCheckout(e) {
    e.preventDefault();
    const group = document.getElementById("checkoutNameGroup");
    group.classList.remove("error");
    const name = document.getElementById("checkoutName").value.trim();
    if (!name) return group.classList.add("error");
    let total = 0;
    const lines = cart.map(it => {
        total += it.price * it.quantity;
        const link = location.href.split("#")[0] + "#producto-" + it.id;
        return `• ${it.quantity}x ${it.name} (${money(it.price * it.quantity)})\n   🔗 ${link}`;
    }).join("\n\n");
    const msg = `Hola! Soy ${name}.\n\nMe gustaría encargar:\n\n${lines}\n\n*Total estimado: ${money(total)}*\n\nQuiero saber los pasos a seguir. ¡Gracias!`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    const win = window.open(url, "_blank");
    if (!win) window.location.href = url;
    cart = []; saveCart(); renderCart(); updateCartCount();
    closeCheckout();
    document.getElementById("checkoutForm").reset();
    document.getElementById("successModal").classList.add("active");
}
function closeSuccess() {
    document.getElementById("successModal").classList.remove("active");
    document.body.style.overflow = "";
}

// ==================== CONTACTO ====================
function handleContact(e) {
    e.preventDefault();
    document.querySelectorAll("#contactForm .form-group").forEach(g => g.classList.remove("error"));
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    let ok = true;
    if (!name) { document.getElementById("contactNameGroup").classList.add("error"); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById("contactEmailGroup").classList.add("error"); ok = false; }
    if (!message) { document.getElementById("contactMessageGroup").classList.add("error"); ok = false; }
    if (!ok) return;
    const body = `${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Consulta desde la web - " + name)}&body=${encodeURIComponent(body)}`;
    document.getElementById("contactForm").reset();
    showNotification("Abrimos tu correo para que envíes el mensaje", "success");
}

// ==================== AVISOS Y TECLADO ====================
function showNotification(message, type = "success") {
    const n = document.getElementById("notification");
    document.getElementById("notificationIcon").textContent = type === "success" ? "✓" : "✕";
    document.getElementById("notificationMessage").textContent = message;
    n.className = `notification ${type} show`;
    clearTimeout(showNotification.t);
    showNotification.t = setTimeout(() => n.classList.remove("show"), 2800);
}

document.addEventListener("keydown", e => {
    const lbOpen = document.getElementById("productLightbox").classList.contains("active");
    if (e.key === "Escape") {
        if (closeLightbox()) return;
        closeDrawer(); closeCart(); closeCheckout(); closeSuccess();
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const d = e.key === "ArrowLeft" ? -1 : 1;
        if (lbOpen) { lightbox.index += d; updateLightbox(); }
        else if (gallery.id && location.hash.startsWith("#producto-") && !/input|textarea|select/i.test(e.target.tagName)) galleryStep(d);
    }
});
["cartModal", "checkoutModal", "successModal"].forEach(id => {
    document.getElementById(id).addEventListener("click", e => {
        if (e.target.id !== id) return;
        document.getElementById(id).classList.remove("active");
        document.body.style.overflow = "";
    });
});


// =====================================================================
//  FINALIZAR COMPRA (transferencia / Mercado Pago / WhatsApp)
// =====================================================================
let lastOrder = null;

function cartTotal() { return cart.reduce((t, i) => t + i.price * i.quantity, 0); }

function viewEmptyCheckout() {
    return `<section class="shop-section page-top"><div class="container"><div class="empty-state"><div class="empty-icon">🛒</div><h3>Tu carrito está vacío</h3><p>Agregá algún producto para finalizar la compra.</p><a href="#categorias" class="btn btn-primary">Ver productos</a></div></div></section>`;
}

function viewCheckout() {
    const demo = !ORDER_ENDPOINT ? `<div class="demo-note">🧪 <strong>Modo prueba:</strong> podés completar todo para ver cómo funciona. No se guarda el pedido ni se manda ningún mail hasta que se conecte el script de Google.</div>` : "";
    return `
    <section class="shop-section page-top">
        <div class="container">
            ${breadcrumb([{ label: "Inicio", href: "#inicio" }, { label: "Finalizar compra" }])}
            <h1 class="page-title">Finalizar compra</h1>
            ${demo}
            <div class="co-grid">
                <form class="co-form" id="orderForm" onsubmit="submitOrder(event)" novalidate>
                    <div class="co-step">
                        <h2><span>1</span> Tus datos</h2>
                        <div class="co-row">
                            <div class="form-group" id="fgName"><label for="coName">Nombre y apellido *</label><input id="coName" autocomplete="name"><span class="form-error">Completá tu nombre</span></div>
                            <div class="form-group" id="fgPhone"><label for="coPhone">Teléfono / WhatsApp *</label><input id="coPhone" type="tel" autocomplete="tel" placeholder="11 2345 6789"><span class="form-error">Completá tu teléfono</span></div>
                        </div>
                        <div class="form-group" id="fgEmail"><label for="coEmail">Email *</label><input id="coEmail" type="email" autocomplete="email" placeholder="tu@email.com"><span class="form-error">Necesitamos un email válido: ahí te llegan los datos del pago</span></div>
                    </div>

                    <div class="co-step">
                        <h2><span>2</span> Entrega</h2>
                        <div class="co-options">
                            ${DELIVERY_OPTIONS.map((d, i) => `
                            <label class="co-option">
                                <input type="radio" name="delivery" value="${d.id}" ${i === 0 ? "checked" : ""} onchange="toggleAddress()">
                                <span><strong>${esc(d.label)}</strong><small>${esc(d.detail)}</small></span>
                            </label>`).join("")}
                        </div>
                        <div class="form-group co-address" id="fgAddress" hidden><label for="coAddress">Dirección, localidad y código postal *</label><input id="coAddress" autocomplete="street-address"><span class="form-error">Completá la dirección de envío</span></div>
                    </div>

                    <div class="co-step">
                        <h2><span>3</span> Forma de pago</h2>
                        <div class="co-options">
                            <label class="co-option">
                                <input type="radio" name="payment" value="transferencia" checked>
                                <span><strong>🏦 Transferencia bancaria</strong><small>Confirmás ahora y tenés ${PAYMENT.plazoHoras} horas para transferir. Te mandamos los datos por mail.</small></span>
                            </label>
                            <label class="co-option is-disabled">
                                <input type="radio" name="payment" value="mercadopago" disabled>
                                <span><strong>💳 Mercado Pago</strong><small>Próximamente.</small></span>
                            </label>
                            <label class="co-option">
                                <input type="radio" name="payment" value="whatsapp">
                                <span><strong>💬 Coordinar por WhatsApp</strong><small>Te abrimos el chat con el pedido ya escrito.</small></span>
                            </label>
                        </div>
                    </div>

                    <div class="form-group"><label for="coNotes">Comentarios (opcional)</label><textarea id="coNotes" placeholder="Ej: nombre para la tapa, colores, tipo de hojas..."></textarea></div>

                    <button type="submit" class="btn btn-primary co-submit" id="coSubmit">Confirmar pedido</button>
                    <p class="co-fine">Al confirmar, el pedido queda reservado a tu nombre por ${PAYMENT.plazoHoras} horas.</p>
                </form>

                <aside class="co-summary">
                    <h3>Tu pedido</h3>
                    ${cart.map(it => `
                    <div class="co-item">
                        <img src="${it.image}" alt="">
                        <div><strong>${esc(it.name)}</strong><small>Cantidad: ${it.quantity}</small></div>
                        <span>${money(it.price * it.quantity)}</span>
                    </div>`).join("")}
                    <div class="co-line"><span>Subtotal</span><span>${money(cartTotal())}</span></div>
                    <div class="co-line"><span>Envío</span><span>A coordinar</span></div>
                    <div class="co-line co-total"><span>Total</span><span>${money(cartTotal())}</span></div>
                    <a href="#categorias" class="co-back">← Seguir comprando</a>
                </aside>
            </div>
        </div>
    </section>`;
}

// Saca el cartel rojo apenas la persona corrige el campo
document.addEventListener("input", e => {
    const g = e.target.closest && e.target.closest(".form-group.error");
    if (g) g.classList.remove("error");
});

function toggleAddress() {
    const envio = document.querySelector('input[name="delivery"]:checked').value === "envio";
    document.getElementById("fgAddress").hidden = !envio;
}

function newOrderId() {
    const d = new Date();
    const pad = n => String(n).padStart(2, "0");
    return `MK-${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
}

async function submitOrder(e) {
    e.preventDefault();
    const val = id => document.getElementById(id).value.trim();
    const fields = { name: val("coName"), phone: val("coPhone"), email: val("coEmail"), address: val("coAddress"), notes: val("coNotes") };
    const delivery = document.querySelector('input[name="delivery"]:checked').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    document.querySelectorAll("#orderForm .form-group").forEach(g => g.classList.remove("error"));
    const bad = [];
    if (!fields.name) bad.push("fgName");
    if (!fields.phone) bad.push("fgPhone");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) bad.push("fgEmail");
    if (delivery === "envio" && !fields.address) bad.push("fgAddress");
    if (bad.length) {
        bad.forEach(id => document.getElementById(id).classList.add("error"));
        document.getElementById(bad[0]).scrollIntoView({ behavior: "smooth", block: "center" });
        return;
    }

    if (payment === "whatsapp") return sendWhatsAppOrder(fields, delivery);

    const order = {
        id: newOrderId(),
        createdAt: new Date().toISOString(),
        customer: { name: fields.name, email: fields.email, phone: fields.phone },
        delivery: { type: delivery, label: DELIVERY_OPTIONS.find(d => d.id === delivery).label, address: delivery === "envio" ? fields.address : "" },
        payment: "Transferencia bancaria",
        notes: fields.notes,
        items: cart.map(it => ({ id: it.id, name: it.name, quantity: it.quantity, price: it.price })),
        total: cartTotal(),
        demo: !ORDER_ENDPOINT
    };

    const btn = document.getElementById("coSubmit");
    btn.disabled = true;
    btn.textContent = "Confirmando...";

    if (ORDER_ENDPOINT) {
        try {
            // text/plain para que Google Apps Script lo acepte sin pasos extra
            const res = await fetch(ORDER_ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) });
            const data = await res.json();
            if (!data.ok) throw new Error(data.error || "No se pudo registrar el pedido");
        } catch (err) {
            btn.disabled = false;
            btn.textContent = "Confirmar pedido";
            showNotification(String(err.message || err).includes("stock") ? err.message : "No pudimos registrar el pedido. Probá de nuevo o escribinos por WhatsApp.", "error");
            return;
        }
    }

    lastOrder = order;
    cart = []; saveCart(); renderCart(); updateCartCount();
    location.hash = "#pedido-confirmado";
}

function sendWhatsAppOrder(fields, delivery) {
    const lines = cart.map(it => `• ${it.quantity}x ${it.name} (${money(it.price * it.quantity)})`).join("\n");
    const entrega = DELIVERY_OPTIONS.find(d => d.id === delivery).label + (delivery === "envio" ? `: ${fields.address}` : "");
    const msg = `Hola! Soy ${fields.name}.\n\nQuiero hacer este pedido:\n\n${lines}\n\n*Total: ${money(cartTotal())}*\nEntrega: ${entrega}${fields.notes ? `\nComentarios: ${fields.notes}` : ""}\n\n¡Gracias!`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    const win = window.open(url, "_blank");
    if (!win) window.location.href = url;
    cart = []; saveCart(); renderCart(); updateCartCount();
    document.getElementById("successModal").classList.add("active");
}

function orderDeadline(order) {
    const d = new Date(new Date(order.createdAt).getTime() + PAYMENT.plazoHoras * 3600 * 1000);
    return d.toLocaleString("es-AR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
}

function copyText(text, label) {
    const ok = () => showNotification(`${label} copiado`, "success");
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, () => showNotification("No se pudo copiar, copialo a mano", "error"));
}

function viewOrderDone(o) {
    const firstName = esc(o.customer.name.split(" ")[0]);
    const proofMail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Comprobante pedido " + o.id)}&body=${encodeURIComponent("Hola! Adjunto el comprobante de transferencia del pedido " + o.id + ".\n\n" + o.customer.name)}`;
    const proofWa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola! Te mando el comprobante del pedido " + o.id)}`;
    const items = o.items.map(it => `<div class="summary-row"><span>${esc(it.name)} (x${it.quantity})</span><strong>${money(it.price * it.quantity)}</strong></div>`).join("");
    return `
    <section class="shop-section page-top">
        <div class="container narrow">
            <div class="done-head">
                <div class="success-icon">✓</div>
                <h1 class="page-title">¡Gracias por tu compra, ${firstName}!</h1>
                <p class="shop-sub">Tu pedido <strong>${o.id}</strong> quedó reservado. ${o.demo ? "" : `Te mandamos todos los datos a <strong>${esc(o.customer.email)}</strong>.`}</p>
            </div>
            ${o.demo ? `<div class="demo-note">🧪 <strong>Modo prueba:</strong> este pedido no se guardó y no se mandó ningún mail. Abajo podés ver cómo sería el mail que le llega a la clienta.</div>` : ""}

            <div class="pay-box">
                <h2>Para completar la compra</h2>
                <ol class="pay-steps">
                    <li>Transferí <strong>${money(o.total)}</strong> antes del <strong>${orderDeadline(o)}</strong> (${PAYMENT.plazoHoras} horas).</li>
                    <li>Mandanos el comprobante indicando el número de pedido <strong>${o.id}</strong>.</li>
                    <li>Apenas lo recibimos, empezamos a armar tu pedido 💕</li>
                </ol>
                <div class="pay-data">
                    <div><span>Alias</span><strong>${esc(PAYMENT.alias)}</strong><button type="button" onclick="copyText('${esc(PAYMENT.alias)}', 'Alias')">Copiar</button></div>
                    <div><span>CBU / CVU</span><strong>${esc(PAYMENT.cbu)}</strong><button type="button" onclick="copyText('${esc(PAYMENT.cbu)}', 'CBU')">Copiar</button></div>
                    <div><span>Titular</span><strong>${esc(PAYMENT.titular)}</strong></div>
                    <div><span>Banco</span><strong>${esc(PAYMENT.banco)}</strong></div>
                    <div><span>Monto</span><strong>${money(o.total)}</strong><button type="button" onclick="copyText('${o.total}', 'Monto')">Copiar</button></div>
                </div>
                <div class="pay-actions">
                    <a class="btn btn-primary" href="${proofMail}">📧 Enviar comprobante</a>
                    <a class="btn btn-ghost" href="${proofWa}" target="_blank" rel="noopener noreferrer">💬 Por WhatsApp</a>
                </div>
                <p class="co-fine">Si no recibimos el pago en ${PAYMENT.plazoHoras} horas, el pedido se cancela automáticamente.</p>
            </div>

            <details class="pd-block faq" open>
                <summary>Resumen del pedido</summary>
                <div style="margin-top: 12px">${items}
                <div class="summary-row summary-total"><span>Total</span><span>${money(o.total)}</span></div>
                <p class="co-fine" style="text-align:left">Entrega: ${esc(o.delivery.label)}${o.delivery.address ? " — " + esc(o.delivery.address) : ""}</p></div>
            </details>

            ${o.demo ? `
            <h2 class="shop-title mail-title">Así le llega el mail a la clienta</h2>
            <div class="mail-preview">
                <div class="mail-meta">
                    <div><span>De:</span> Moksha Libretas &lt;${CONTACT_EMAIL}&gt;</div>
                    <div><span>Para:</span> ${esc(o.customer.email)}</div>
                    <div><span>Asunto:</span> ¡Gracias por tu compra! Pedido ${o.id}</div>
                </div>
                <div class="mail-body">${orderEmailHtml(o)}</div>
            </div>` : ""}

            <div style="text-align:center; margin-top: 30px"><a href="#inicio" class="btn btn-ghost">Volver a la tienda</a></div>
        </div>
    </section>`;
}

// Mismo diseño que usa el script de Google para el mail real (google-apps-script.gs)
function orderEmailHtml(o) {
    const rows = o.items.map(it => `<tr><td style="padding:6px 0">${esc(it.name)} x${it.quantity}</td><td style="padding:6px 0;text-align:right">${money(it.price * it.quantity)}</td></tr>`).join("");
    return `
    <div style="font-family:Arial,sans-serif;color:#2d2d2d;max-width:520px;margin:0 auto">
        <div style="background:linear-gradient(90deg,#ff7dab,#ffb45e);color:#fff;padding:18px 22px;border-radius:12px 12px 0 0">
            <div style="font-size:20px;font-weight:bold">¡Gracias por tu compra! 💕</div>
            <div style="opacity:.9">Pedido ${o.id}</div>
        </div>
        <div style="border:1px solid #eee;border-top:none;padding:20px 22px;border-radius:0 0 12px 12px;background:#fff">
            <p>Hola ${esc(o.customer.name.split(" ")[0])}, tu pedido quedó reservado.</p>
            <p>Tenés <b>${PAYMENT.plazoHoras} horas</b> para transferir <b>${money(o.total)}</b> a:</p>
            <table style="width:100%;background:#fff5fa;border-radius:8px;padding:10px;font-size:14px">
                <tr><td>Alias</td><td><b>${esc(PAYMENT.alias)}</b></td></tr>
                <tr><td>CBU / CVU</td><td><b>${esc(PAYMENT.cbu)}</b></td></tr>
                <tr><td>Titular</td><td><b>${esc(PAYMENT.titular)}</b></td></tr>
                <tr><td>Banco</td><td><b>${esc(PAYMENT.banco)}</b></td></tr>
            </table>
            <p>Cuando hagas el pago, <b>respondé este mail con el comprobante</b> (o mandalo por WhatsApp) indicando el número de pedido.</p>
            <table style="width:100%;font-size:14px;border-top:1px solid #eee;margin-top:10px">${rows}
                <tr><td style="padding-top:8px;border-top:1px dashed #ddd"><b>Total</b></td><td style="padding-top:8px;border-top:1px dashed #ddd;text-align:right"><b>${money(o.total)}</b></td></tr>
            </table>
            <p style="color:#777;font-size:13px">Si no recibimos el pago en ${PAYMENT.plazoHoras} horas, el pedido se cancela.</p>
            <p>¡Gracias por elegirnos!<br>Moksha Libretas</p>
        </div>
    </div>`;
}
