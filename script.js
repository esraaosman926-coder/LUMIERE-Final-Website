
const DESIGNS = [
    {
        id: "living-room-1",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Modern Elegance",
        image: "12.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Modern living room"
    },
    {
        id: "living-room-2",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Minimalist Comfort",
        image: "13.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Minimalist living room"
    },
    {
        id: "living-room-3",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Luxury Living",
        image: "14.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury living room"
    },
    {
        id: "living-room-4",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Neutral Harmony",
        image: "15.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Neutral living room"
    },
    {
        id: "living-room-5",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Contemporary Style",
        image: "16.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Contemporary living room"
    },
    {
        id: "living-room-6",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Classic Beauty",
        image: "17.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Classic living room"
    },
    {
        id: "living-room-7",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Cozy Retreat",
        image: "18.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Cozy living room"
    },
    {
        id: "living-room-8",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Scandinavian Touch",
        image: "19.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Scandinavian living room"
    },
    {
        id: "living-room-9",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Beige Serenity",
        image: "20.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury beige living room"
    },
    {
        id: "living-room-10",
        category: "living-room",
        categoryLabel: "Living Rooms",
        title: "Timeless Interior",
        image: "21.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Elegant living room"
    },

    {
        id: "bedroom-1",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Modern Serenity",
        image: "22.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Modern bedroom"
    },
    {
        id: "bedroom-2",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Minimalist Dreams",
        image: "23.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Minimalist bedroom"
    },
    {
        id: "bedroom-3",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Luxury Escape",
        image: "24.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury bedroom"
    },
    {
        id: "bedroom-4",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Soft Neutrals",
        image: "25.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Neutral bedroom"
    },
    {
        id: "bedroom-5",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Classic Elegance",
        image: "26.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Classic bedroom"
    },
    {
        id: "bedroom-6",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Contemporary Rest",
        image: "27.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Contemporary bedroom"
    },
    {
        id: "bedroom-7",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Cozy Comfort",
        image: "28.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Cozy bedroom"
    },
    {
        id: "bedroom-8",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Beige Harmony",
        image: "29.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Beige bedroom"
    },
    {
        id: "bedroom-9",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Elegant Retreat",
        image: "30.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Elegant bedroom"
    },
    {
        id: "bedroom-10",
        category: "bedroom",
        categoryLabel: "Bedrooms",
        title: "Timeless Dreams",
        image: "31.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Modern luxury bedroom"
    },

    {
        id: "kitchen-1",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Modern Kitchen",
        image: "1.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Modern kitchen"
    },
    {
        id: "kitchen-2",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Minimalist Kitchen",
        image: "2.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Minimalist kitchen"
    },
    {
        id: "kitchen-3",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Luxury Kitchen",
        image: "3.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury kitchen"
    },
    {
        id: "kitchen-4",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Pure White",
        image: "4.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "White kitchen"
    },
    {
        id: "kitchen-5",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Contemporary Kitchen",
        image: "5.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Contemporary kitchen"
    },
    {
        id: "kitchen-6",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Natural Wood",
        image: "11.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Wooden kitchen"
    },
    {
        id: "kitchen-7",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Open Kitchen",
        image: "7.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Open kitchen"
    },
    {
        id: "kitchen-8",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Beige Elegance",
        image: "8.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Beige kitchen"
    },
    {
        id: "kitchen-9",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Marble Luxury",
        image: "9.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Marble kitchen"
    },
    {
        id: "kitchen-10",
        category: "kitchen",
        categoryLabel: "Kitchens",
        title: "Classic Kitchen",
        image: "10.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Classic kitchen"
    },

    {
        id: "dining-room-1",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Modern Dining",
        image: "WhatsApp Image 2026-11-07 at 1.33.50 AM (1).jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Modern dining room"
    },
    {
        id: "dining-room-2",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Minimalist Dining",
        image: "WhatsApp Image 2026-11-07 at 1.33.50 AM (2).jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Minimalist dining room"
    },
    {
        id: "dining-room-3",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Luxury Gathering",
        image: "WhatsApp Image 2026-11-07 at 1.33.50 AM.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury dining room"
    },
    {
        id: "dining-room-4",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Classic Charm",
        image: "WhatsApp Image 2026-11-07 at 1.33.51 AM (1).jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Classic dining room"
    },
    {
        id: "dining-room-5",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Contemporary Dining",
        image: "WhatsApp Image 2026-11-07 at 1.33.51 AM (2).jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Contemporary dining room"
    },
    {
        id: "dining-room-6",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Natural Warmth",
        image: "WhatsApp Image 2026-11-07 at 1.33.51 AM (3).jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Wooden dining room"
    },
    {
        id: "dining-room-7",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Elegant Moments",
        image: "WhatsApp Image 2026-11-07 at 1.33.51 AM (4).jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Elegant dining room"
    },
    {
        id: "dining-room-8",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Beige Harmony",
        image: "WhatsApp Image 2026-11-07 at 1.33.51 AM.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Beige dining room"
    },
    {
        id: "dining-room-9",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Marble Elegance",
        image: "WhatsApp Image 2026-11-07 at 1.33.52 AM (1).jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Marble dining room"
    },
    {
        id: "dining-room-10",
        category: "dining-room",
        categoryLabel: "Dining Rooms",
        title: "Timeless Dining",
        image: "WhatsApp Image 2026-11-07 at 1.33.52 AM.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury contemporary dining room"
    },

    {
        id: "home-office-1",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Modern Workspace",
        image: "ظظ/1.jpeg",
        price: 500,
        rating: "★★★★",
        alt: "Modern home office"
    },
    {
        id: "home-office-2",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Minimalist Office",
        image: "ظظ/2.jpeg",
        price: 300,
        rating: "★★★",
        alt: "Minimalist home office"
    },
    {
        id: "home-office-3",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Executive Elegance",
        image: "ظظ/3.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury home office"
    },
    {
        id: "home-office-4",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Compact Workspace",
        image: "ظظ/4.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Small home office"
    },
    {
        id: "home-office-5",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Contemporary Office",
        image: "ظظ/5.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Contemporary home office"
    },
    {
        id: "home-office-6",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Natural Wood Office",
        image: "ظظ/6.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Wooden home office"
    },
    {
        id: "home-office-7",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Bright Ideas",
        image: "ظظ/7.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Bright home office"
    },
    {
        id: "home-office-8",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Beige Workspace",
        image: "ظظ/8.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Beige home office"
    },
    {
        id: "home-office-9",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Elegant Focus",
        image: "ظظ/WhatsApp Image 2026-11-07 at 2.07.43 AM.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Elegant home office"
    },
    {
        id: "home-office-10",
        category: "home-office",
        categoryLabel: "Home Offices",
        title: "Classic Workspace",
        image: "ظظ/10.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Classic home office"
    },

    {
        id: "bathroom-1",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Modern Serenity",
        image: "ظظ/11.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Modern bathroom"
    },
    {
        id: "bathroom-2",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Minimalist Retreat",
        image: "ظظ/12.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Minimalist bathroom"
    },
    {
        id: "bathroom-3",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Luxury Escape",
        image: "ظظ/13.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Luxury bathroom"
    },
    {
        id: "bathroom-4",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Beige Harmony",
        image: "ظظ/14.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Beige bathroom"
    },
    {
        id: "bathroom-5",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Marble Elegance",
        image: "ظظ/15.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Marble bathroom"
    },
    {
        id: "bathroom-6",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Natural Warmth",
        image: "ظظ/16.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Natural wooden bathroom"
    },
    {
        id: "bathroom-7",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Contemporary Calm",
        image: "ظظ/17.jpeg",
        price: 200,
        rating: "★★★★★",
        alt: "Contemporary bathroom"
    },
    {
        id: "bathroom-8",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Elegant Simplicity",
        image: "ظظ/18.jpeg",
        price: 300,
        rating: "★★★★★",
        alt: "Elegant bathroom"
    },
    {
        id: "bathroom-9",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Private Spa",
        image: "ظظ/19.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Modern spa bathroom"
    },
    {
        id: "bathroom-10",
        category: "bathroom",
        categoryLabel: "Bathrooms",
        title: "Timeless Luxury",
        image: "ظظ/WhatsApp Image 2026-11-07 at 2.20.52 AM.jpeg",
        price: 500,
        rating: "★★★★★",
        alt: "Classic luxury bathroom"
    }
];


const $ = (selector, root = document) => {
    return root.querySelector(selector);
};

const $$ = (selector, root = document) => {
    return [...root.querySelectorAll(selector)];
};


const readStore = (key) => {
    try {
        return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
        return [];
    }
};


const writeStore = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};


let favorites = readStore("lumiereFavorites");
let compare = readStore("lumiereCompare");


const money = (value) => {
    return `$${Number(value).toLocaleString("en-US")}`;
};


const escapeHTML = (value) => {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
};


const getDesign = (id) => {
    return DESIGNS.find(item => item.id === id);
};


function toast(message) {
    const el = $("[data-toast]");

    if (!el) {
        return;
    }

    el.textContent = message;
    el.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {
        el.classList.remove("show");
    }, 2600);
}


function syncCounts() {
    $$("[data-collection-count]").forEach(el => {
        el.textContent = favorites.length + compare.length;
    });

    $$("[data-favorites-count]").forEach(el => {
        el.textContent = favorites.length;
    });

    $$("[data-compare-count]").forEach(el => {
        el.textContent = compare.length;
    });
}


function saveCollections() {
    writeStore("lumiereFavorites", favorites);
    writeStore("lumiereCompare", compare);

    syncCounts();
}


function cardMarkup(item) {
    const isFavorite = favorites.includes(item.id);
    const isCompared = compare.includes(item.id);

    return `
        <article class="design-card">

            <button
                class="image-open"
                type="button"
                data-open-design="${item.id}"
                aria-label="View ${escapeHTML(item.title)} details"
            >
                <img
                    src="${escapeHTML(item.image)}"
                    alt="${escapeHTML(item.alt)}"
                    loading="lazy"
                >

                <span class="category-chip">
                    ${escapeHTML(item.categoryLabel)}
                </span>
            </button>

            <div class="design-card-body">

                <div class="card-meta">
                    <span class="stars">
                        ${escapeHTML(item.rating)}
                    </span>

                    <span>
                        ${money(item.price)}
                    </span>
                </div>

                <h3>
                    ${escapeHTML(item.title)}
                </h3>

                <p>
                    ${escapeHTML(item.categoryLabel)}
                </p>

                <div class="card-actions">

                    <button
                        type="button"
                        class="icon-action ${isFavorite ? "selected" : ""}"
                        data-favorite="${item.id}"
                        aria-pressed="${isFavorite}"
                    >
                        ${isFavorite ? "♥ Saved" : "♡ Favorite"}
                    </button>

                    <button
                        type="button"
                        class="icon-action ${isCompared ? "selected" : ""}"
                        data-compare="${item.id}"
                        aria-pressed="${isCompared}"
                    >
                        ${isCompared ? "✓ Added" : "＋ Compare"}
                    </button>

                    <button
                        type="button"
                        class="details-action"
                        data-open-design="${item.id}"
                    >
                        Details
                    </button>

                </div>

            </div>

        </article>
    `;
}


function renderProjects() {
    const grid = $("[data-design-grid]");

    if (!grid) {
        return;
    }

    const search = (
        $("[data-gallery-search]")?.value || ""
    ).trim().toLowerCase();

    const category = (
        $("[data-category-filter]")?.value ||
        new URLSearchParams(location.search).get("category") ||
        "all"
    );

    const sort = $("[data-gallery-sort]")?.value || "default";

    let list = DESIGNS.filter(item => {
        return (
            (category === "all" || item.category === category) &&
            `${item.title} ${item.categoryLabel}`
                .toLowerCase()
                .includes(search)
        );
    });

    if (sort === "name") {
        list.sort((a, b) => {
            return a.title.localeCompare(b.title);
        });
    }

    if (sort === "price-low") {
        list.sort((a, b) => {
            return a.price - b.price;
        });
    }

    if (sort === "price-high") {
        list.sort((a, b) => {
            return b.price - a.price;
        });
    }

    grid.innerHTML = list.map(cardMarkup).join("");

    const count = $("[data-results-count]");

    if (count) {
        count.textContent =
            `Showing ${list.length} of ${DESIGNS.length} designs`;
    }

    const empty = $("[data-gallery-empty]");

    if (empty) {
        empty.hidden = list.length !== 0;
    }
}


function toggleFavorite(id) {
    favorites = favorites.includes(id)
        ? favorites.filter(x => x !== id)
        : [...favorites, id];

    saveCollections();
    renderProjects();
    renderCollection();

    toast(
        favorites.includes(id)
            ? "Added to My Collection."
            : "Removed from Favorites."
    );
}


function toggleCompare(id) {
    if (compare.includes(id)) {
        compare = compare.filter(x => x !== id);

    } else if (compare.length >= 3) {
        toast("You can compare up to three designs.");
        return;

    } else {
        compare.push(id);
    }

    saveCollections();
    renderProjects();
    renderCollection();

    toast(
        compare.includes(id)
            ? "Added to Compare."
            : "Removed from Compare."
    );
}

function openDesign(id) {
    const item = getDesign(id);

    const modal = $("[data-design-modal]");
    const content = $("[data-modal-content]");

    if (!item || !modal || !content) {
        return;
    }

    content.innerHTML = `
        <div class="modal-design">

            <img
                src="${escapeHTML(item.image)}"
                alt="${escapeHTML(item.alt)}"
            >

            <div class="modal-design-copy">

                <p class="eyebrow">
                    ${escapeHTML(item.categoryLabel)}
                </p>

                <h2 id="modal-title">
                    ${escapeHTML(item.title)}
                </h2>

                <div class="stars">
                    ${escapeHTML(item.rating)}
                </div>

                <p class="modal-price">
                    Starting price:
                    <strong>${money(item.price)}</strong>
                </p>

                <p>
                    This design is part of the LUMIÈRE
                    ${escapeHTML(item.categoryLabel.toLowerCase())}
                    collection. Contact the studio to discuss
                    adapting the concept to your space.
                </p>

                <div class="card-actions">

                    <button
                        class="btn btn-dark"
                        data-modal-favorite="${item.id}"
                    >
                        ${
                            favorites.includes(id)
                                ? "Remove Favorite"
                                : "Add to Favorites"
                        }
                    </button>

                    <button
                        class="btn btn-outline-dark"
                        data-modal-compare="${item.id}"
                    >
                        ${
                            compare.includes(id)
                                ? "Remove from Compare"
                                : "Add to Compare"
                        }
                    </button>

                    <a
                        class="btn btn-outline-dark"
                        href="contact.html?design=${encodeURIComponent(item.title)}"
                    >
                        Request Design
                    </a>

                </div>

            </div>

        </div>
    `;

    modal.hidden = false;

    document.body.classList.add("modal-open");
}


function closeModal() {
    const modal = $("[data-design-modal]");

    if (modal) {
        modal.hidden = true;
    }

    document.body.classList.remove("modal-open");
}


function renderCollection() {
    const favGrid = $("[data-favorites-grid]");

    if (favGrid) {
        favGrid.innerHTML = favorites
            .map(getDesign)
            .filter(Boolean)
            .map(cardMarkup)
            .join("");

        $("[data-favorites-empty]").hidden = favorites.length > 0;
    }

    const compareWrap = $("[data-compare-content]");

    if (compareWrap) {
        const items = compare
            .map(getDesign)
            .filter(Boolean);

        compareWrap.innerHTML = items.length
            ? `
                <table class="compare-table">

                    <thead>
                        <tr>
                            <th>Design</th>

                            ${items.map(item => `
                                <th>${escapeHTML(item.title)}</th>
                            `).join("")}

                        </tr>
                    </thead>

                    <tbody>

                        <tr>
                            <th>Preview</th>

                            ${items.map(item => `
                                <td>
                                    <img
                                        src="${escapeHTML(item.image)}"
                                        alt="${escapeHTML(item.alt)}"
                                    >
                                </td>
                            `).join("")}

                        </tr>

                        <tr>
                            <th>Category</th>

                            ${items.map(item => `
                                <td>${escapeHTML(item.categoryLabel)}</td>
                            `).join("")}

                        </tr>

                        <tr>
                            <th>Starting price</th>

                            ${items.map(item => `
                                <td>${money(item.price)}</td>
                            `).join("")}

                        </tr>

                        <tr>
                            <th>Rating</th>

                            ${items.map(item => `
                                <td class="stars">
                                    ${escapeHTML(item.rating)}
                                </td>
                            `).join("")}

                        </tr>

                        <tr>
                            <th>Action</th>

                            ${items.map(item => `
                                <td>
                                    <button
                                        class="text-link"
                                        data-remove-compare="${item.id}"
                                    >
                                        Remove
                                    </button>
                                </td>
                            `).join("")}

                        </tr>

                    </tbody>

                </table>
            `
            : "";

        $("[data-compare-empty]").hidden = items.length > 0;
    }

    syncCounts();
}


function setupCollectionTabs() {
    $$("[data-collection-tab]").forEach(button => {

        button.addEventListener("click", () => {

            $$("[data-collection-tab]").forEach(tab => {

                const active = tab === button;

                tab.classList.toggle("active", active);

                tab.setAttribute(
                    "aria-selected",
                    String(active)
                );

            });

            $$("[data-collection-panel]").forEach(panel => {

                panel.hidden =
                    panel.dataset.collectionPanel !==
                    button.dataset.collectionTab;

            });

        });

    });
}


function setupBudget() {
    const form = $("[data-budget-form]");

    if (!form) {
        return;
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        const data = new FormData(form);

        const packagePrice = Number(data.get("package"));

        const rooms = Math.max(
            1,
            Number(data.get("rooms")) || 1
        );

        const size = Number(data.get("size"));

        const total = Math.round(
            packagePrice * rooms * size
        );

        $("[data-estimate-total]").textContent = money(total);

        $("[data-estimate-description]").textContent = `
            ${rooms} room${rooms > 1 ? "s" : ""}
            · ${size === 1 ? "Small" : size === 1.5 ? "Medium" : "Large"} project
            · ${money(packagePrice)} package base
        `;

    });
}


function setupContact() {
    const form = $("[data-contact-form]");

    if (!form) {
        return;
    }

    const params = new URLSearchParams(location.search);

    const prefill =
        params.get("service") ||
        params.get("design");

    if (prefill) {

        const select = $("[data-service-select]");

        if (
            select &&
            [...select.options].some(option =>
                option.value === prefill ||
                option.text === prefill
            )
        ) {
            select.value = prefill;
        }

        const message = form.elements.message;

        if (message) {
            message.value = `I'm interested in: ${prefill}\n\n`;
        }

    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        const data = new FormData(form);

        const subject =
            `LUMIÈRE Project Inquiry — ${data.get("name")}`;

        const body = [

            `Name: ${data.get("name")}`,

            `Email: ${data.get("email")}`,

            `Phone: ${data.get("phone") || "Not provided"}`,

            `Service: ${data.get("service") || "Not selected"}`,

            `Budget: ${data.get("budget") || "Not specified"}`,

            "",

            "Project details:",

            data.get("message")

        ].join("\n");

        const mailto =
            `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        $("[data-form-status]").textContent =
            "Your email app should open with the inquiry prepared. Review it and choose the recipient before sending.";

        location.href = mailto;

    });
}

function setupMenu() {
    const toggle = $("[data-menu-toggle]");
    const nav = $("[data-main-nav]");

    if (!toggle || !nav) {
        return;
    }

    toggle.addEventListener("click", () => {

        const open = nav.classList.toggle("open");

        toggle.setAttribute(
            "aria-expanded",
            String(open)
        );

    });
}


function setupTheme() {
    const saved = localStorage.getItem("lumiereTheme");

    if (saved === "dark") {
        document.body.classList.add("dark-mode");
    }

    const button = $("[data-theme-toggle]");

    if (!button) {
        return;
    }

    button.textContent =
        document.body.classList.contains("dark-mode")
            ? "☀"
            : "☾";

    button.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const dark =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "lumiereTheme",
            dark ? "dark" : "light"
        );

        button.textContent = dark ? "☀" : "☾";

    });
}


// Handle Click Events
document.addEventListener("click", event => {

    const favorite = event.target.closest("[data-favorite]");

    const compareButton = event.target.closest("[data-compare]");

    const open = event.target.closest("[data-open-design]");

    const modalFavorite =
        event.target.closest("[data-modal-favorite]");

    const modalCompare =
        event.target.closest("[data-modal-compare]");

    const removeCompare =
        event.target.closest("[data-remove-compare]");


    if (favorite) {
        toggleFavorite(favorite.dataset.favorite);
    }

    if (compareButton) {
        toggleCompare(compareButton.dataset.compare);
    }

    if (open) {
        openDesign(open.dataset.openDesign);
    }

    if (modalFavorite) {

        toggleFavorite(modalFavorite.dataset.modalFavorite);

        openDesign(modalFavorite.dataset.modalFavorite);

    }

    if (modalCompare) {

        toggleCompare(modalCompare.dataset.modalCompare);

        openDesign(modalCompare.dataset.modalCompare);

    }

    if (removeCompare) {

        compare = compare.filter(
            id => id !== removeCompare.dataset.removeCompare
        );

        saveCollections();

        renderCollection();

        renderProjects();

    }

    if (
        event.target.closest("[data-modal-close]") ||
        event.target.matches("[data-design-modal]")
    ) {
        closeModal();
    }

});


// Close Modal With Escape Key
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});


// Initialize Website
document.addEventListener("DOMContentLoaded", () => {

    setupMenu();

    setupTheme();

    setupBudget();

    setupContact();

    setupCollectionTabs();


    const search = $("[data-gallery-search]");

    const category = $("[data-category-filter]");

    const sort = $("[data-gallery-sort]");


    const params = new URLSearchParams(location.search);

    if (category && params.has("category")) {
        category.value = params.get("category");
    }


    [search, category, sort]
        .filter(Boolean)
        .forEach(control => {
            control.addEventListener("input", renderProjects);
        });


    renderProjects();

    renderCollection();

    syncCounts();

});
