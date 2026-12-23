"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const page = document.body.dataset.page;
const params = new URLSearchParams(window.location.search);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function money(value) {
    return new Intl.NumberFormat("ru-RU").format(value) + " ₸";
}

const categories = {
    tshirts: "Футболки",
    hoodies: "Худи",
    jackets: "Куртки",
    trousers: "Брюки",
    jeans: "Джинсы",
    shoes: "Обувь",
    accessories: "Аксессуары"
};

const clothingSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const shoeSizes = ["39", "40", "41", "42", "43", "44", "45"];

function createProduct(
    id,
    name,
    category,
    price,
    color,
    sizes,
    popularity,
    isNew,
    collection,
    description
) {
    return {
        id,
        name,
        category,
        price,
        color,
        sizes,
        popularity,
        isNew,
        collection,
        description,
        image: `images/products/${String(id).padStart(2, "0")}.jpg`
    };
}

const products = [

    createProduct(
        1, "Essential Black Tee", "tshirts", 14990,
        "Чёрный", clothingSizes, 99, false, "essentials",
        "Базовая чёрная футболка с лаконичным силуэтом. Подходит для повседневных образов и многослойных сочетаний."
    ),

    createProduct(
        2, "Pure White Tee", "tshirts", 12990,
        "Белый", clothingSizes, 91, true, "essentials",
        "Белая футболка с классическим круглым вырезом. Универсальная основа мужского гардероба."
    ),

    createProduct(
        3, "Concrete Grey Tee", "tshirts", 15990,
        "Серый", ["S", "M", "L", "XL"], 77, false, "essentials",
        "Серая футболка спокойного оттенка для минималистичных городских образов."
    ),

    createProduct(
        4, "Striped Studio Tee", "tshirts", 17990,
        "Полосатый", ["XS", "S", "M", "L", "XL"], 72, false, "essentials",
        "Футболка с контрастной полоской и расслабленным силуэтом."
    ),

    createProduct(
        5, "Shadow Hoodie", "hoodies", 34990,
        "Чёрный", clothingSizes, 98, false, "midnight",
        "Чёрное худи с капюшоном. Свободный силуэт для многослойного городского образа."
    ),

    createProduct(
        6, "Ash Grey Hoodie", "hoodies", 32990,
        "Серый", ["S", "M", "L", "XL", "XXL"], 88, false, "essentials",
        "Серое худи с объёмным капюшоном и минималистичным оформлением."
    ),

    createProduct(
        7, "Ivory Hoodie", "hoodies", 35990,
        "Белый", clothingSizes, 82, true, "essentials",
        "Светлое худи для монохромных сочетаний и повседневного гардероба."
    ),

    createProduct(
        8, "Forest Hoodie", "hoodies", 37990,
        "Зелёный", ["M", "L", "XL", "XXL"], 73, false, "essentials",
        "Худи глубокого зелёного оттенка с расслабленной посадкой."
    ),

    createProduct(
        9, "Nocturne Leather Jacket", "jackets", 89990,
        "Чёрный", ["S", "M", "L", "XL", "XXL"], 100, false, "midnight",
        "Чёрная кожаная куртка с выразительным силуэтом. Центральная вещь коллекции Midnight Form."
    ),

    createProduct(
        10, "Vintage Denim Jacket", "jackets", 54990,
        "Синий", ["S", "M", "L", "XL"], 86, false, "essentials",
        "Джинсовая куртка классического синего оттенка для повседневных сочетаний."
    ),

    createProduct(
        11, "Black Puffer Jacket", "jackets", 79990,
        "Чёрный", ["M", "L", "XL", "XXL"], 94, true, "midnight",
        "Объёмный чёрный пуховик с современным силуэтом для холодного сезона."
    ),

    createProduct(
        12, "Terra Jacket", "jackets", 64990,
        "Коричневый", ["S", "M", "L", "XL"], 78, false, "essentials",
        "Мужская куртка в тёплом коричневом оттенке с лаконичной отделкой."
    ),

    createProduct(
        13, "Black Tailored Trousers", "trousers", 39990,
        "Чёрный", clothingSizes, 96, false, "midnight",
        "Чёрные брюки с чистыми линиями для сочетания с футболками, рубашками и куртками."
    ),

    createProduct(
        14, "Sand Trousers", "trousers", 36990,
        "Бежевый", ["S", "M", "L", "XL", "XXL"], 81, false, "essentials",
        "Бежевые брюки для светлых повседневных образов."
    ),

    createProduct(
        15, "Olive Cargo Pants", "trousers", 42990,
        "Зелёный", ["S", "M", "L", "XL"], 83, false, "essentials",
        "Брюки карго с характерными накладными карманами и свободным силуэтом."
    ),

    createProduct(
        16, "Classic Blue Denim", "jeans", 39990,
        "Синий", clothingSizes, 89, false, "essentials",
        "Синие джинсы с универсальной посадкой и классической фактурой денима."
    ),

    createProduct(
        17, "Midnight Black Denim", "jeans", 42990,
        "Чёрный", ["S", "M", "L", "XL", "XXL"], 93, true, "midnight",
        "Чёрные джинсы для тёмных монохромных образов."
    ),

    createProduct(
        18, "Distressed Denim", "jeans", 44990,
        "Деним", ["S", "M", "L", "XL"], 75, false, "essentials",
        "Джинсы с эффектом потёртости и рваными деталями в уличном стиле."
    ),

    createProduct(
        19, "Cloud White Sneakers", "shoes", 49990,
        "Белый", shoeSizes, 90, false, "essentials",
        "Белые кроссовки для сочетания с джинсами, брюками и базовыми футболками."
    ),

    createProduct(
        20, "Black Leather Boots", "shoes", 69990,
        "Чёрный", ["40", "41", "42", "43", "44", "45"], 95, false, "midnight",
        "Чёрные кожаные ботинки с выразительным силуэтом."
    ),

    createProduct(
        21, "Urban Black Sneakers", "shoes", 54990,
        "Чёрный", shoeSizes, 87, false, "midnight",
        "Чёрные кроссовки в стиле современной городской моды."
    ),

    createProduct(
        22, "Signature Cap", "accessories", 12990,
        "Чёрный", [], 80, false, "essentials",
        "Чёрная бейсболка с универсальной регулируемой посадкой."
    ),

    createProduct(
        23, "Obsidian Sunglasses", "accessories", 19990,
        "Чёрный", [], 84, false, "midnight",
        "Солнцезащитные очки в чёрной оправе для завершения образа."
    ),

    createProduct(
        24, "Silver Chain", "accessories", 24990,
        "Серебристый", [], 79, false, "midnight",
        "Серебристая цепочка с минималистичным дизайном."
    )

];

function getProduct(id) {
    return products.find(product => product.id === Number(id));
}

const storageKey = "noir-shop-v1";

function emptyState() {
    return {
        cart: [],
        favorites: [],
        promo: false,
        updated: 0
    };
}

function normalizeState(data) {

    const result = emptyState();

    if (!data || typeof data !== "object") {
        return result;
    }

    if (Array.isArray(data.cart)) {

        data.cart.forEach(item => {

            const product = getProduct(item?.id);

            if (!product) return;

            const validSize = product.sizes.length
                ? product.sizes.includes(item.size)
                : item.size === "Единый";

            if (!validSize) return;

            const quantity = Number(item.qty);

            if (!Number.isInteger(quantity) || quantity < 1) return;

            const existing = result.cart.find(row =>
                row.id === product.id && row.size === item.size
            );

            if (existing) {
                existing.qty = Math.min(99, existing.qty + quantity);
            } else {
                result.cart.push({
                    id: product.id,
                    size: item.size,
                    qty: Math.min(99, quantity)
                });
            }

        });

    }

    if (Array.isArray(data.favorites)) {

        result.favorites = [
            ...new Set(
                data.favorites
                    .map(Number)
                    .filter(id => getProduct(id))
            )
        ];

    }

    result.promo = data.promo === true && result.cart.length > 0;

    result.updated = Number.isFinite(data.updated)
        ? data.updated
        : 0;

    return result;

}

function readStorage() {

    try {
        return normalizeState(
            JSON.parse(localStorage.getItem(storageKey))
        );
    } catch {
        return emptyState();
    }

}

function readTransferredState() {

    if (location.protocol !== "file:") return null;

    const data = params.get("_shop");

    if (!data) return null;

    try {
        return normalizeState(JSON.parse(data));
    } catch {
        return null;
    }

}

let state = readStorage();

const transferredState = readTransferredState();

if (transferredState && transferredState.updated >= state.updated) {
    state = transferredState;
}

function writeStorage() {

    try {
        localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
        console.warn("localStorage недоступен");
    }

}

writeStorage();

function saveState() {

    state.updated = Date.now();

    writeStorage();

    updateCounters();

}

function shopURL(path) {

    const url = new URL(path, location.href);

    if (location.protocol === "file:") {
        url.searchParams.set("_shop", JSON.stringify(state));
    }

    return url.href;

}

document.addEventListener("click", event => {

    const link = event.target.closest("a[href]");

    if (!link || location.protocol !== "file:") return;

    const href = link.getAttribute("href");

    if (!href || href.startsWith("#")) return;

    const url = new URL(href, location.href);

    if (
        url.protocol === "file:" &&
        /\/(index|catalog|cart)\.html$/.test(url.pathname)
    ) {
        link.href = shopURL(url.href);
    }

}, true);

const icons = {

    search: `
        <svg width="23" height="23"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.6"
             stroke-linecap="round"
             aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7.5"/>
            <path d="M16 16L21 21"/>
        </svg>
    `,

    heart: `
        <svg width="23" height="23"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linejoin="round"
             aria-hidden="true">
            <path d="M20.8 4.6
                     a5.5 5.5 0 0 0-7.8 0
                     L12 5.7
                     l-1.1-1.1
                     a5.5 5.5 0 0 0-7.8 7.8
                     L12 21
                     l8.8-8.6
                     a5.5 5.5 0 0 0 0-7.8Z"/>
        </svg>
    `,

    bag: `
        <svg width="23" height="23"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linejoin="round"
             aria-hidden="true">
            <path d="M5 7H19L21 21H3L5 7Z"/>
            <path d="M9 9V6a3 3 0 0 1 6 0V9"/>
        </svg>
    `

};

function createLayout() {

    $("#header").innerHTML = `

        <div class="container header-inner">

            <button class="burger"
                    id="burgerButton"
                    type="button"
                    aria-label="Открыть меню"
                    aria-expanded="false"
                    aria-controls="mobileMenu">
                <span></span>
                <span></span>
            </button>

            <a href="index.html" class="logo">NØIR</a>

            <nav class="navigation" aria-label="Основное меню">

                <a href="index.html"
                   class="${page === "home" ? "active" : ""}">
                    Главная
                </a>

                <a href="catalog.html"
                   class="${page === "catalog" ? "active" : ""}">
                    Каталог
                </a>

                <a href="catalog.html?sort=new">Новинки</a>

                <a href="catalog.html?category=accessories">
                    Аксессуары
                </a>

                <a href="index.html#about">О бренде</a>

            </nav>

            <div class="header-actions">

                <button class="icon-button"
                        type="button"
                        id="openSearch"
                        aria-label="Поиск">
                    ${icons.search}
                </button>

                <a href="catalog.html?favorites=true"
                   class="icon-button"
                   aria-label="Избранное">

                    ${icons.heart}

                    <span id="favoritesCount"
                          class="action-count"
                          hidden>0</span>

                </a>

                <a href="cart.html"
                   class="icon-button"
                   aria-label="Корзина">

                    ${icons.bag}

                    <span id="cartCount"
                          class="action-count">0</span>

                </a>

            </div>

        </div>
    `;

    $("#footer").innerHTML = `

        <div class="container">

            <div class="footer-grid">

                <div>
                    <div class="footer-brand">NØIR</div>
                    <p>Men's Fashion & Streetwear</p>
                    <p>Современная мужская одежда.</p>
                    <p>Казахстан</p>
                </div>

                <div>
                    <h3>Магазин</h3>
                    <a href="catalog.html">Каталог</a>
                    <a href="catalog.html?sort=new">Новинки</a>
                    <a href="catalog.html?sort=popular">Популярное</a>
                    <a href="catalog.html?favorites=true">Избранное</a>
                </div>

                <div>
                    <h3>Одежда</h3>
                    <a href="catalog.html?category=tshirts">Футболки</a>
                    <a href="catalog.html?category=hoodies">Худи</a>
                    <a href="catalog.html?category=jackets">Куртки</a>
                    <a href="catalog.html?category=jeans">Джинсы</a>
                    <a href="catalog.html?category=trousers">Брюки</a>
                </div>

                <div>
                    <h3>Информация</h3>
                    <a href="index.html#about">О бренде</a>
                    <a href="catalog.html?category=shoes">Обувь</a>
                    <a href="catalog.html?category=accessories">Аксессуары</a>
                    <a href="cart.html">Корзина</a>
                </div>

            </div>

            <div class="footer-wordmark" aria-hidden="true">
                NØIR
            </div>

            <div class="footer-bottom">

                <span>© ${new Date().getFullYear()} NØIR</span>

                <span>Учебный проект</span>

                <span>Казахстан / KZT ₸</span>

                <button id="backToTop" type="button">
                    Наверх ↑
                </button>

            </div>

        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", `

        <dialog id="mobileMenu"
                class="mobile-menu"
                aria-label="Меню">

            <button class="close-button"
                    type="button"
                    data-close
                    aria-label="Закрыть меню">×</button>

            <div class="logo">NØIR</div>

            <nav>
                <a href="index.html">Главная</a>
                <a href="catalog.html">Каталог</a>
                <a href="catalog.html?sort=new">Новинки</a>
                <a href="catalog.html?category=accessories">Аксессуары</a>
                <a href="catalog.html?favorites=true">Избранное</a>
                <a href="cart.html">Корзина</a>
                <a href="index.html#about">О бренде</a>
            </nav>

        </dialog>

        <dialog id="searchDialog"
                class="search-dialog"
                aria-label="Поиск товаров">

            <button class="close-button"
                    type="button"
                    data-close
                    aria-label="Закрыть поиск">×</button>

            <h2>Поиск</h2>

            <form id="globalSearchForm" class="search-box">

                <input type="search"
                       id="globalSearch"
                       placeholder="Что вы ищете?"
                       maxlength="100"
                       aria-label="Название товара">

                <button type="submit" aria-label="Найти">↗</button>

            </form>

            <div class="search-results"
                 id="searchResults"
                 aria-live="polite"></div>

        </dialog>

        <dialog id="productDialog"
                class="product-dialog"
                aria-label="Просмотр товара">

            <button class="close-button"
                    type="button"
                    data-close
                    aria-label="Закрыть карточку">×</button>

            <div id="productDetails"></div>

        </dialog>

        <div class="toast-container"
             id="toastContainer"
             aria-live="polite"></div>

    `);

}

createLayout();

function updateCounters() {

    const quantity = state.cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    if ($("#cartCount")) {
        $("#cartCount").textContent = quantity;
    }

    if ($("#favoritesCount")) {

        $("#favoritesCount").textContent = state.favorites.length;

        $("#favoritesCount").hidden = state.favorites.length === 0;

    }

}

function notify(text) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.textContent = text;

    $("#toastContainer").append(toast);

    setTimeout(() => {

        toast.animate(
            [
                { opacity: 1 },
                { opacity: 0, transform: "translateY(10px)" }
            ],
            {
                duration: 300,
                fill: "forwards"
            }
        );

        setTimeout(() => toast.remove(), 300);

    }, 2500);

}

updateCounters();

function openDialog(dialog) {

    if (!dialog.open) {
        dialog.showModal();
    }

    document.body.classList.add("locked");

}

$$("dialog").forEach(dialog => {

    dialog.addEventListener("close", () => {

        if (!$("dialog[open]")) {
            document.body.classList.remove("locked");
        }

        if (dialog.id === "mobileMenu") {
            $("#burgerButton").setAttribute("aria-expanded", "false");
        }

    });

    dialog.addEventListener("click", event => {

        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            dialog.close();
        }

    });

});

$$("[data-close]").forEach(button => {

    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });

});

$("#burgerButton").addEventListener("click", () => {

    openDialog($("#mobileMenu"));

    $("#burgerButton").setAttribute("aria-expanded", "true");

});

$$("#mobileMenu a").forEach(link => {

    link.addEventListener("click", () => {
        $("#mobileMenu").close();
    });

});

$("#backToTop").addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});

const header = $("#header");
const campaign = $(".campaign");
const campaignImage = $(".campaign-image");

let scrolling = false;

function updateScroll() {

    header.classList.toggle("scrolled", window.scrollY > 40);

    if (campaign && campaignImage && !reducedMotion) {

        const rect = campaign.getBoundingClientRect();

        if (rect.bottom > 0 && rect.top < window.innerHeight) {

            const position =
                (window.innerHeight / 2 -
                    rect.top -
                    rect.height / 2) * 0.08;

            const limit = rect.height * 0.06;

            const offset = Math.max(
                -limit,
                Math.min(limit, position)
            );

            campaignImage.style.transform =
                `scale(1.15) translateY(${offset}px)`;

        }

    }

    scrolling = false;

}

window.addEventListener("scroll", () => {

    if (!scrolling) {
        scrolling = true;
        requestAnimationFrame(updateScroll);
    }

}, { passive: true });

updateScroll();

let revealObserver;

if ("IntersectionObserver" in window && !reducedMotion) {

    document.body.classList.add("js-reveal");

    revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px"
    });

}

function observeElements() {

    if (!revealObserver) return;

    $$(".reveal:not(.visible)").forEach(element => {
        revealObserver.observe(element);
    });

}

observeElements();

const video = $("#heroVideo");

if (video) {

    const soundButton = $("#soundButton");
    const playButton = $("#playButton");

    function updateVideoButtons() {

        soundButton.textContent = video.muted
            ? "Звук выкл."
            : "Звук вкл.";

        soundButton.setAttribute(
            "aria-label",
            video.muted ? "Включить звук" : "Выключить звук"
        );

        playButton.textContent = video.paused
            ? "Смотреть"
            : "Пауза";

        playButton.setAttribute(
            "aria-label",
            video.paused ? "Запустить видео" : "Остановить видео"
        );

    }

    if (reducedMotion) {

        video.autoplay = false;
        video.pause();

    } else {

        video.muted = true;

        video.play().catch(() => {
            updateVideoButtons();
        });

    }

    soundButton.addEventListener("click", () => {

        video.muted = !video.muted;

        if (video.paused && !video.muted) {

            video.play().catch(() => {
                notify("Не удалось запустить видео");
            });

        }

        updateVideoButtons();

    });

    playButton.addEventListener("click", () => {

        if (video.paused) {

            video.play().catch(() => {
                notify("Проверьте файл videos/hero.mp4");
            });

        } else {

            video.pause();

        }

    });

    video.addEventListener("play", updateVideoButtons);
    video.addEventListener("pause", updateVideoButtons);
    video.addEventListener("volumechange", updateVideoButtons);

    updateVideoButtons();

}

function productCard(product) {

    const favorite = state.favorites.includes(product.id);

    return `

        <article class="product-card reveal">

            <div class="product-image">

                <button class="product-open"
                        type="button"
                        data-product="${product.id}"
                        aria-label="Открыть ${product.name}">

                    <img src="${product.image}"
                         alt="${product.name}"
                         loading="lazy"
                         decoding="async">

                </button>

                ${product.isNew
                    ? '<span class="product-badge">NEW</span>'
                    : ""
                }

                <button type="button"
                        class="favorite-button ${favorite ? "selected" : ""}"
                        data-favorite="${product.id}"
                        aria-pressed="${favorite}"
                        aria-label="Избранное для ${product.name}">

                    ${icons.heart}

                </button>

                <button class="quick-view"
                        type="button"
                        data-product="${product.id}">

                    Быстрый просмотр

                </button>

            </div>

            <div class="product-info">

                <p class="product-category">
                    ${categories[product.category]}
                </p>

                <button class="product-name"
                        type="button"
                        data-product="${product.id}">

                    ${product.name}

                </button>

                <p class="product-price">
                    ${money(product.price)}
                </p>

            </div>

        </article>

    `;

}

function renderProducts(container, items) {

    if (revealObserver) {

        $$(".reveal", container).forEach(element => {
            revealObserver.unobserve(element);
        });

    }

    container.innerHTML = items.map(productCard).join("");

    observeElements();

}

if (page === "home") {

    const newProducts = products
        .filter(product => product.isNew)
        .slice(0, 4);

    const popularProducts = [...products]
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 4);

    renderProducts($("#newProducts"), newProducts);

    renderProducts($("#popularProducts"), popularProducts);

}

function updateFavoriteButtons() {

    $$("[data-favorite]").forEach(button => {

        const id = Number(button.dataset.favorite);

        const selected = state.favorites.includes(id);

        button.classList.toggle("selected", selected);

        button.setAttribute("aria-pressed", String(selected));

        if (button.classList.contains("modal-favorite")) {

            button.textContent = selected
                ? "Удалить из избранного"
                : "Добавить в избранное";

        }

    });

}

function toggleFavorite(id) {

    if (!getProduct(id)) return;

    const alreadyFavorite = state.favorites.includes(id);

    if (alreadyFavorite) {

        state.favorites = state.favorites.filter(
            favoriteId => favoriteId !== id
        );

    } else {

        state.favorites.push(id);

    }

    saveState();

    updateFavoriteButtons();

    if (page === "catalog" && $("#favoritesOnly").checked) {
        renderCatalog();
    }

    const message = alreadyFavorite
        ? "Товар удалён из избранного"
        : "Товар добавлен в избранное";

    if ($("#productDialog").open) {

        const status = $("#modalStatus");

        if (status) {

            status.className = "form-message success";
            status.textContent = message;

        }

    } else {

        notify(message);

    }

}

function openProduct(id) {

    const product = getProduct(id);

    if (!product) return;

    if ($("#searchDialog").open) {
        $("#searchDialog").close();
    }

    let selectedSize = product.sizes.length
        ? ""
        : "Единый";

    const favorite = state.favorites.includes(product.id);

    $("#productDetails").innerHTML = `

        <div class="modal-grid">

            <img class="modal-photo"
                 src="${product.image}"
                 alt="${product.name}">

            <div class="modal-details">

                <p class="eyebrow">
                    NØIR / ${categories[product.category]}
                </p>

                <h2>${product.name}</h2>

                <p class="modal-price">${money(product.price)}</p>

                <p class="modal-description">
                    ${product.description}
                </p>

                <p>Цвет: ${product.color}</p>

                <h3>
                    ${product.sizes.length
                        ? "Выберите размер"
                        : "Единый размер"
                    }
                </h3>

                <div class="size-list" id="modalSizes">

                    ${product.sizes.map(size => `

                        <button type="button"
                                class="size-button"
                                data-size="${size}"
                                aria-pressed="false">

                            ${size}

                        </button>

                    `).join("")}

                </div>

                <p id="modalStatus"
                   class="form-message"
                   role="status"></p>

                <button type="button"
                        class="btn btn-black full-button"
                        id="addProduct">

                    Добавить в корзину

                </button>

                <button type="button"
                        class="modal-favorite"
                        data-favorite="${product.id}"
                        aria-pressed="${favorite}">

                    ${favorite
                        ? "Удалить из избранного"
                        : "Добавить в избранное"
                    }

                </button>

            </div>

        </div>

    `;

    $$("#modalSizes button").forEach(button => {

        button.addEventListener("click", () => {

            selectedSize = button.dataset.size;

            $$("#modalSizes button").forEach(item => {

                const selected = item === button;

                item.classList.toggle("active", selected);

                item.setAttribute("aria-pressed", String(selected));

            });

            $("#modalStatus").textContent = "";

        });

    });

    $("#addProduct").addEventListener("click", () => {

        if (!selectedSize) {

            $("#modalStatus").className = "form-message invalid";

            $("#modalStatus").textContent =
                "Сначала выберите размер.";

            return;

        }

        if (!addToCart(product.id, selectedSize)) {

            $("#modalStatus").className = "form-message invalid";

            $("#modalStatus").textContent =
                "Достигнуто максимальное количество.";

            return;

        }

        $("#productDialog").close();

        notify("Товар добавлен в корзину");

    });

    openDialog($("#productDialog"));

    $("#productDialog").scrollTop = 0;

}

document.addEventListener("click", event => {

    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {

        toggleFavorite(Number(favoriteButton.dataset.favorite));

        return;

    }

    const productButton = event.target.closest("[data-product]");

    if (productButton) {
        openProduct(Number(productButton.dataset.product));
    }

});

function matchesSearch(product, query) {

    const text = [
        product.name,
        product.color,
        product.description,
        categories[product.category],
        product.collection
    ].join(" ").toLowerCase().replaceAll("ё", "е");

    return query
        .trim()
        .toLowerCase()
        .replaceAll("ё", "е")
        .split(/\s+/)
        .every(word => text.includes(word));

}

function renderSearch() {

    const query = $("#globalSearch").value.trim();

    const results = query
        ? products.filter(product => matchesSearch(product, query))
        : [...products].sort(
            (a, b) => b.popularity - a.popularity
        );

    const container = $("#searchResults");

    if (!results.length) {

        container.innerHTML = "<p>Ничего не найдено.</p>";

        return;

    }

    container.innerHTML = `

        <p class="eyebrow">
            ${query ? "Результаты поиска" : "Популярные товары"}
        </p>

        ${results.slice(0, 6).map(product => `

            <button class="search-item"
                    type="button"
                    data-product="${product.id}">

                <img src="${product.image}"
                     alt="${product.name}">

                <span>${product.name}</span>

                <strong>${money(product.price)}</strong>

            </button>

        `).join("")}

    `;

}

$("#openSearch").addEventListener("click", () => {

    openDialog($("#searchDialog"));

    renderSearch();

    $("#globalSearch").focus();

});

$("#globalSearch").addEventListener("input", renderSearch);

$("#globalSearchForm").addEventListener("submit", event => {

    event.preventDefault();

    const query = encodeURIComponent(
        $("#globalSearch").value.trim()
    );

    location.href = shopURL(`catalog.html?search=${query}`);

});

let selectedSizes = [];

function renderCatalog() {

    if (page !== "catalog") return;

    const query = $("#catalogSearch").value;

    const minValue = $("#minPrice").value;
    const maxValue = $("#maxPrice").value;

    const minPrice = minValue === ""
        ? 0
        : Math.max(0, Number(minValue));

    const maxPrice = maxValue === ""
        ? Infinity
        : Math.max(0, Number(maxValue));

    const selectedCategories = $$(
        "#categoryFilters input:checked"
    ).map(input => input.value);

    const favoritesOnly = $("#favoritesOnly").checked;

    const collection = $("#collectionFilter").value;

    const sort = $("#sortSelect").value;

    let result = products.filter(product => {

        const categoryMatch =
            !selectedCategories.length ||
            selectedCategories.includes(product.category);

        const sizeMatch =
            !selectedSizes.length ||
            selectedSizes.some(size =>
                product.sizes.includes(size)
            );

        const priceMatch =
            product.price >= minPrice &&
            product.price <= maxPrice;

        const favoriteMatch =
            !favoritesOnly ||
            state.favorites.includes(product.id);

        const collectionMatch =
            !collection || product.collection === collection;

        return categoryMatch &&
               sizeMatch &&
               priceMatch &&
               favoriteMatch &&
               collectionMatch &&
               matchesSearch(product, query);

    });

    if (sort === "low") {

        result.sort((a, b) => a.price - b.price);

    } else if (sort === "high") {

        result.sort((a, b) => b.price - a.price);

    } else if (sort === "popular") {

        result.sort((a, b) => b.popularity - a.popularity);

    } else if (sort === "new") {

        result.sort((a, b) =>
            Number(b.isNew) - Number(a.isNew)
        );

    }

    $("#catalogTitle").textContent = favoritesOnly
        ? "Избранное"
        : "Каталог";

    $("#productCount").textContent =
        `Найдено товаров: ${result.length}`;

    $("#showResults").textContent =
        `Показать товары (${result.length})`;

    $("#noProducts").hidden = result.length !== 0;

    renderProducts($("#catalogProducts"), result);

}

function resetFilters() {

    $("#catalogSearch").value = "";
    $("#minPrice").value = "";
    $("#maxPrice").value = "";
    $("#sortSelect").value = "default";
    $("#collectionFilter").value = "";
    $("#favoritesOnly").checked = false;

    selectedSizes = [];

    $$("#categoryFilters input").forEach(input => {
        input.checked = false;
    });

    $$("#sizeFilters button").forEach(button => {

        button.classList.remove("active");

        button.setAttribute("aria-pressed", "false");

    });

    renderCatalog();

}

if (page === "catalog") {

    $("#categoryFilters").innerHTML =
        Object.entries(categories).map(([key, label]) => `

            <label class="check-row">

                <input type="checkbox"
                       value="${key}"
                       ${params.get("category") === key
                           ? "checked"
                           : ""
                       }>

                ${label}

            </label>

        `).join("");

    $("#sizeFilters").innerHTML =
        [...clothingSizes, ...shoeSizes].map(size => `

            <button class="size-button"
                    type="button"
                    data-filter-size="${size}"
                    aria-pressed="false">

                ${size}

            </button>

        `).join("");

    $("#catalogSearch").value = params.get("search") || "";

    $("#favoritesOnly").checked =
        params.get("favorites") === "true";

    const sort = params.get("sort");

    if (["popular", "new", "low", "high"].includes(sort)) {
        $("#sortSelect").value = sort;
    }

    const collection = params.get("collection");

    if (["essentials", "midnight"].includes(collection)) {
        $("#collectionFilter").value = collection;
    }

    $$("#categoryFilters input").forEach(input => {

        input.addEventListener("change", renderCatalog);

    });

    $$("#sizeFilters button").forEach(button => {

        button.addEventListener("click", () => {

            const size = button.dataset.filterSize;

            if (selectedSizes.includes(size)) {

                selectedSizes = selectedSizes.filter(
                    item => item !== size
                );

            } else {

                selectedSizes.push(size);

            }

            const active = selectedSizes.includes(size);

            button.classList.toggle("active", active);

            button.setAttribute("aria-pressed", String(active));

            renderCatalog();

        });

    });

    $("#catalogSearch").addEventListener("input", renderCatalog);

    $("#minPrice").addEventListener("input", renderCatalog);

    $("#maxPrice").addEventListener("input", renderCatalog);

    $("#sortSelect").addEventListener("change", renderCatalog);

    $("#favoritesOnly").addEventListener("change", renderCatalog);

    $("#collectionFilter").addEventListener("change", renderCatalog);

    $("#resetFilters").addEventListener("click", resetFilters);

    $("#clearSearch").addEventListener("click", resetFilters);

    $("#filterToggle").addEventListener("click", () => {

        const open = $("#filters").classList.toggle("open");

        $("#filterToggle").textContent = open
            ? "Фильтры −"
            : "Фильтры +";

        $("#filterToggle").setAttribute(
            "aria-expanded",
            String(open)
        );

    });

    $("#showResults").addEventListener("click", () => {

        $("#filters").classList.remove("open");

        $("#filterToggle").textContent = "Фильтры +";

        $("#filterToggle").setAttribute(
            "aria-expanded",
            "false"
        );

        $(".catalog-toolbar").scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth"
        });

    });

    renderCatalog();

}

function addToCart(id, size) {

    const product = getProduct(id);

    if (!product) return false;

    if (product.sizes.length && !product.sizes.includes(size)) {
        return false;
    }

    if (!product.sizes.length) {
        size = "Единый";
    }

    const item = state.cart.find(row =>
        row.id === id && row.size === size
    );

    if (item) {

        if (item.qty >= 99) return false;

        item.qty++;

    } else {

        state.cart.push({
            id,
            size,
            qty: 1
        });

    }

    saveState();

    if (page === "cart") {
        renderCart();
    }

    return true;

}

const freeDeliveryLimit = 50000;
const deliveryPrice = 2500;

function calculateTotals() {

    const subtotal = state.cart.reduce((sum, item) => {

        const product = getProduct(item.id);

        return sum + product.price * item.qty;

    }, 0);

    const discount = state.promo
        ? Math.round(subtotal * 0.10)
        : 0;

    const delivery =
        subtotal === 0 || subtotal >= freeDeliveryLimit
            ? 0
            : deliveryPrice;

    const total = subtotal - discount + delivery;

    return {
        subtotal,
        discount,
        delivery,
        total
    };

}

function renderCart() {

    if (page !== "cart") return;

    const empty = state.cart.length === 0;

    $("#emptyCart").hidden = !empty;

    $("#cartContent").hidden = empty;

    const quantity = state.cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    $("#cartItemCount").textContent =
        `Количество товаров: ${quantity}`;

    if (empty) {

        $("#cartItems").innerHTML = "";

        return;

    }

    $("#cartItems").innerHTML = state.cart.map((item, index) => {

        const product = getProduct(item.id);

        return `

            <article class="cart-item">

                <img src="${product.image}"
                     alt="${product.name}">

                <div>

                    <h3>${product.name}</h3>

                    <p>Размер: ${item.size}</p>

                    <p>Цвет: ${product.color}</p>

                    <p>${money(product.price)} / шт.</p>

                    <div class="quantity">

                        <button type="button"
                                data-action="minus"
                                data-index="${index}"
                                aria-label="Уменьшить количество">
                            −
                        </button>

                        <span>${item.qty}</span>

                        <button type="button"
                                data-action="plus"
                                data-index="${index}"
                                aria-label="Увеличить количество">
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-item-end">

                    <strong>
                        ${money(product.price * item.qty)}
                    </strong>

                    <button class="remove-item"
                            type="button"
                            data-action="remove"
                            data-index="${index}">
                        Удалить
                    </button>

                </div>

            </article>

        `;

    }).join("");

    const totals = calculateTotals();

    $("#subtotal").textContent = money(totals.subtotal);

    $("#delivery").textContent = totals.delivery
        ? money(totals.delivery)
        : "Бесплатно";

    $("#discount").textContent = "− " + money(totals.discount);

    $("#total").textContent = money(totals.total);

    const remaining = freeDeliveryLimit - totals.subtotal;

    $("#deliveryNote").textContent = remaining > 0
        ? `До бесплатной доставки осталось ${money(remaining)}`
        : "Для вашего заказа доступна бесплатная доставка.";

    $("#deliveryProgress").style.width =
        Math.min(100, totals.subtotal / freeDeliveryLimit * 100)
        + "%";

    if (state.promo) {

        $("#promoMessage").textContent =
            "Промокод NOIR10 применён. Скидка 10%.";

        $("#promoMessage").className = "form-message success";

    } else {

        $("#promoMessage").textContent = "";

    }

}

if (page === "cart") {

    renderCart();

    $("#cartItems").addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const index = Number(button.dataset.index);

        const action = button.dataset.action;

        const item = state.cart[index];

        if (!item) return;

        if (action === "plus") {

            if (item.qty >= 99) {

                notify("Максимальное количество — 99");

                return;

            }

            item.qty++;

        } else if (action === "minus") {

            if (item.qty > 1) {

                item.qty--;

            } else {

                state.cart.splice(index, 1);

                notify("Товар удалён");

            }

        } else if (action === "remove") {

            state.cart.splice(index, 1);

            notify("Товар удалён из корзины");

        }

        if (!state.cart.length) {
            state.promo = false;
        }

        saveState();

        renderCart();

    });

    $("#promoForm").addEventListener("submit", event => {

        event.preventDefault();

        const code = $("#promoInput").value.trim().toUpperCase();

        if (code === "NOIR10") {

            state.promo = true;

            saveState();

            renderCart();

            notify("Скидка 10% применена");

        } else {

            $("#promoMessage").textContent = state.promo
                ? "Неверный код. Скидка NOIR10 сохранена."
                : "Промокод не найден.";

            $("#promoMessage").className = "form-message invalid";

        }

    });

}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(email);
}

function validateField(input) {

    const value = input.value.trim();

    let error = "";

    if (!value) {

        error = "Заполните это поле.";

    } else if (input.id === "customerName") {

        if (!/^[\p{L}][\p{L}\s'’-]{1,79}$/u.test(value)) {
            error = "Введите корректное имя.";
        }

    } else if (input.id === "customerPhone") {

        const digits = value.replace(/\D/g, "");

        if (
            !/^\+?[\d\s()-]+$/.test(value) ||
            !/^[78]\d{10}$/.test(digits)
        ) {
            error = "Введите номер в формате +7 700 123 45 67.";
        }

    } else if (input.id === "customerEmail") {

        if (!isValidEmail(value) || !input.validity.valid) {
            error = "Введите корректный email.";
        }

    } else if (input.id === "customerCity") {

        if (!/^[\p{L}][\p{L}\s.'’-]{1,69}$/u.test(value)) {
            error = "Введите корректное название города.";
        }

    } else if (input.id === "customerAddress") {

        if (value.length < 5 || !/\p{L}/u.test(value)) {
            error = "Укажите полный адрес доставки.";
        }

    }

    input.classList.toggle("invalid", Boolean(error));

    input.setAttribute("aria-invalid", String(Boolean(error)));

    const errorElement = $(".error", input.closest(".field"));

    errorElement.textContent = error;

    return !error;

}

if (page === "cart") {

    const checkoutForm = $("#checkoutForm");

    const checkoutInputs = $$("#checkoutForm input");

    checkoutInputs.forEach(input => {

        input.addEventListener("blur", () => {
            validateField(input);
        });

        input.addEventListener("input", () => {

            if (input.classList.contains("invalid")) {
                validateField(input);
            }

        });

    });

    checkoutForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!state.cart.length) return;

        const validationResults = checkoutInputs.map(
            input => validateField(input)
        );

        const valid = validationResults.every(Boolean);

        if (!valid) {

            const firstError = $("#checkoutForm input.invalid");

            if (firstError) firstError.focus();

            notify("Проверьте заполнение формы");

            return;

        }

        const totals = calculateTotals();

        const number = "NOIR-" + String(Date.now()).slice(-7);

        $("#orderNumber").textContent =
            `Номер заказа: ${number}`;

        $("#orderTotal").textContent =
            `Сумма заказа: ${money(totals.total)}`;

        state.cart = [];

        state.promo = false;

        saveState();

        renderCart();

        checkoutForm.reset();

        $("#promoForm").reset();

        openDialog($("#orderDialog"));

    });

    $("#closeOrder").addEventListener("click", () => {
        $("#orderDialog").close();
    });

}

if ($("#newsletterForm")) {

    $("#newsletterForm").addEventListener("submit", event => {

        event.preventDefault();

        const input = $("#newsletterEmail");

        const email = input.value.trim();

        const message = $("#newsletterMessage");

        if (!isValidEmail(email) || !input.validity.valid) {

            message.textContent =
                "Введите корректный адрес электронной почты.";

            message.className = "form-message invalid";

            input.setAttribute("aria-invalid", "true");

            input.focus();

            return;

        }

        input.setAttribute("aria-invalid", "false");

        message.textContent =
            "Готово! Демонстрационная подписка оформлена.";

        message.className = "form-message success";

        input.value = "";

    });

}

window.addEventListener("pageshow", () => {

    const saved = readStorage();

    if (saved.updated > state.updated) {
        state = saved;
    }

    updateCounters();

    updateFavoriteButtons();

    if (page === "catalog") renderCatalog();

    if (page === "cart") renderCart();

});

window.addEventListener("storage", event => {

    if (event.key !== storageKey) return;

    state = readStorage();

    updateCounters();

    updateFavoriteButtons();

    if (page === "catalog") renderCatalog();

    if (page === "cart") renderCart();

});

const preloader = $("#preloader");

if (preloader) {

    setTimeout(() => {
        preloader.remove();
    }, 2400);

}