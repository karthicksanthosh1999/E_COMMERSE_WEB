(()=>{"use strict";(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/data/products.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES,
    "PRODUCTS",
    ()=>PRODUCTS,
    "getProduct",
    ()=>getProduct
]);
const CATEGORIES = [
    {
        slug: "sarees",
        label: "Sarees",
        blurb: "Silk, cotton-silk & festive weaves"
    },
    {
        slug: "shirts",
        label: "Shirts",
        blurb: "Oxford, linen, denim & casuals"
    },
    {
        slug: "trunks",
        label: "Trunks",
        blurb: "Soft everyday innerwear"
    }
];
const PRODUCTS = [
    {
        id: "prod_saree_01",
        slug: "kanjivaram-silk-saree-royal-blue-gold",
        title: "Kanjivaram Silk Saree - Royal Blue & Gold",
        category: "sarees",
        description: "Handwoven Kanjivaram silk saree featuring elaborate zari work along the border and pallu.",
        sku: "KS-BLU-GOLD-01",
        price: 12999,
        mrp: 18999,
        color: "Royal Blue",
        details: {
            Fabric: "Pure Silk",
            Weave: "Kanjivaram",
            Occasion: "Wedding",
            "Zari Color": "Gold"
        },
        images: [
            {
                url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlcggRsrSPMchEeP1I--IFvzD0k9ZXJnf6gP8tlWHUcyuCmX0Jd7QAZrNuJ6tvtJk03Y_gqqUabHCNxjCTeE0TH_5typMj87qSrHdgvgFuSO5KMgE4GQb-9lRkET5XI3V6Fm-xlgEqUfYWMPWHWbuwwG47SxlaNGtMNI6GEoAudeE_NGsMw4q-1ksiM4itItc4Cda18Io3XXGu6OC8McqI_Rekv8pNKE7qK6MHo4bo",
                alt: "Royal Blue Kanjivaram Silk Saree Full View"
            },
            {
                url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYaV4OZFQOxl2ihc1JlcYEFfcz7RNrqhDxRq4a3iX30Fezg9wr2QKlEOMeLyz790JpvoPquT4abnYhhNxHrDTknvMHw1gxd6--SVvhoi4c1qems793H2KgV1y0teySFWglL2O2ZY7_I1C_dAOolgaTRxb-D8QRvG6YeOImvhYSUiEt3oFQjsMYRBVacNkmi6hdlC0B0USBzGLlcg_NJHs5j3YxwTrutymp9qcCC1gT",
                alt: "Royal Green Kanjivaram Silk Saree Full View"
            }
        ],
        reviews: [
            {
                author: "Verified buyer",
                rating: 5,
                comment: "Absolutely rich fabric and brilliant shine!"
            }
        ]
    },
    {
        id: "prod_saree_02",
        slug: "chanderi-cotton-silk-printed-saree",
        title: "Chanderi Cotton Silk Printed Saree",
        category: "sarees",
        description: "Lightweight and breathable Chanderi saree decorated with block prints.",
        sku: "CHS-MNT-GRN",
        price: 3499,
        mrp: 4999,
        color: "Mint Green",
        details: {
            Fabric: "Cotton Silk",
            Weave: "Chanderi",
            "Print Type": "Block Print"
        },
        images: [
            {
                url: "https://example.com/images/chanderi-green-1.jpg",
                alt: "Mint Green Chanderi Saree"
            }
        ],
        reviews: [
            {
                author: "Verified buyer",
                rating: 4,
                comment: "Comfortable for daily workwear."
            }
        ]
    },
    {
        id: "prod_saree_03",
        slug: "banarasi-georgette-saree-crimson-red",
        title: "Banarasi Georgette Saree - Crimson Red",
        category: "sarees",
        description: "Flowy georgette Banarasi saree adorned with floral cutwork motifs.",
        sku: "BGS-RED-01",
        price: 8499,
        mrp: 11999,
        color: "Crimson Red",
        details: {
            Fabric: "Georgette Silk",
            Weave: "Banarasi",
            Occasion: "Festive"
        },
        images: [
            {
                url: "https://example.com/images/banarasi-red-1.jpg",
                alt: "Crimson Red Banarasi Georgette Saree"
            }
        ],
        reviews: []
    },
    {
        id: "prod_shirt_01",
        slug: "classic-oxford-cotton-shirt-white",
        title: "Classic Oxford Cotton Shirt - White",
        category: "shirts",
        description: "Tailored fit button-down Oxford shirt crafted from 100% breathable cotton.",
        sku: "OXF-WHT-M",
        price: 1899,
        mrp: 2499,
        color: "White",
        details: {
            Fabric: "100% Cotton",
            Collar: "Button-Down",
            Sleeve: "Full Sleeve",
            Size: "M"
        },
        images: [
            {
                url: "https://example.com/images/oxford-white-1.jpg",
                alt: "Classic White Oxford Shirt Front View"
            }
        ],
        reviews: [
            {
                author: "Verified buyer",
                rating: 5,
                comment: "Fits perfectly. Great fabric weight."
            }
        ]
    },
    {
        id: "prod_shirt_02",
        slug: "slim-fit-pure-linen-shirt-sky-blue",
        title: "Slim-Fit Pure Linen Shirt - Sky Blue",
        category: "shirts",
        description: "Lightweight summer linen shirt with spread collar and washed finish.",
        sku: "LIN-SBLU-L",
        price: 2499,
        mrp: 3299,
        color: "Sky Blue",
        details: {
            Fabric: "100% Linen",
            Fit: "Slim Fit",
            Sleeve: "Full Sleeve",
            Size: "L"
        },
        images: [
            {
                url: "https://example.com/images/linen-blue-1.jpg",
                alt: "Sky Blue Linen Shirt"
            }
        ],
        reviews: []
    },
    {
        id: "prod_shirt_03",
        slug: "casual-printed-cuban-collar-shirt",
        title: "Casual Printed Cuban Collar Shirt",
        category: "shirts",
        description: "Relaxed resort-style short sleeve shirt featuring tropical leaf print.",
        sku: "CUB-PRT-M",
        price: 1299,
        mrp: 1999,
        color: null,
        details: {
            Fabric: "Viscose Rayon",
            Collar: "Cuban",
            Sleeve: "Short Sleeve",
            Size: "M",
            Pattern: "Tropical Leaf"
        },
        images: [
            {
                url: "https://example.com/images/cuban-shirt-1.jpg",
                alt: "Cuban Collar Tropical Shirt"
            }
        ],
        reviews: [
            {
                author: "Verified buyer",
                rating: 4,
                comment: "Awesome shirt for holiday trips!"
            }
        ]
    },
    {
        id: "prod_shirt_04",
        slug: "heavyweight-denim-overshirt-indigo-blue",
        title: "Heavyweight Denim Overshirt - Indigo Blue",
        category: "shirts",
        description: "Durable cotton denim shirt designed for layering over tees.",
        sku: "DNM-IND-XL",
        price: 2999,
        mrp: 3999,
        color: "Indigo Blue",
        details: {
            Fabric: "100% Cotton Denim",
            Style: "Overshirt",
            Pattern: "Solid",
            Size: "XL"
        },
        images: [
            {
                url: "https://example.com/images/denim-shirt-1.jpg",
                alt: "Indigo Denim Overshirt"
            }
        ],
        reviews: []
    },
    {
        id: "prod_trunk_01",
        slug: "micromodal-ultra-soft-trunks-pack-of-2",
        title: "MicroModal Ultra Soft Trunks (Pack of 2)",
        category: "trunks",
        description: "Anti-chafing, moisture-wicking stretch trunks with an ergonomic pouch.",
        sku: "TRK-MOD-BLK-M",
        price: 899,
        mrp: 1299,
        color: "Black / Charcoal",
        details: {
            Fabric: "93% MicroModal, 7% Elastane",
            Waistband: "Microfiber",
            Size: "M"
        },
        images: [
            {
                url: "https://example.com/images/micromodal-trunks-1.jpg",
                alt: "Black MicroModal Trunks Pack"
            }
        ],
        reviews: [
            {
                author: "Verified buyer",
                rating: 5,
                comment: "Insanely soft and doesn't ride up."
            }
        ]
    },
    {
        id: "prod_trunk_02",
        slug: "seamless-performance-sports-trunks",
        title: "Seamless Performance Sports Trunks",
        category: "trunks",
        description: "Breathable athletic trunks engineered with targeted ventilation zones.",
        sku: "SPT-TRK-GRY-L",
        price: 599,
        mrp: 799,
        color: "Heather Grey",
        details: {
            Fabric: "Polyester Elastane Blend",
            Style: "Sports Brief/Trunk",
            Size: "L"
        },
        images: [
            {
                url: "https://example.com/images/sports-trunk-grey.jpg",
                alt: "Heather Grey Sports Trunk"
            }
        ],
        reviews: []
    },
    {
        id: "prod_trunk_03",
        slug: "combed-cotton-printed-trunks",
        title: "Combed Cotton Printed Trunks",
        category: "trunks",
        description: "100% combed cotton everyday trunks with outer elastic band.",
        sku: "COT-TRK-NVY-XL",
        price: 449,
        mrp: 599,
        color: "Navy Blue",
        details: {
            Fabric: "100% Combed Cotton",
            Pattern: "Geometric Print",
            Size: "XL"
        },
        images: [
            {
                url: "https://example.com/images/cotton-trunk-navy.jpg",
                alt: "Navy Printed Cotton Trunk"
            }
        ],
        reviews: [
            {
                author: "Verified buyer",
                rating: 4,
                comment: "Good quality cotton for everyday wear."
            },
            {
                author: "Verified buyer",
                rating: 4,
                comment: "Good quality cotton for everyday wear."
            },
            {
                author: "Verified buyer",
                rating: 4,
                comment: "Good quality cotton for everyday wear."
            },
            {
                author: "Verified buyer",
                rating: 4,
                comment: "Good quality cotton for everyday wear."
            },
            {
                author: "Verified buyer",
                rating: 4,
                comment: "Good quality cotton for everyday wear."
            }
        ]
    }
];
const getProduct = (slug)=>PRODUCTS.find((p)=>p.slug === slug);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/providers/cart-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/products.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
/* ------------------------------------------------------------------ */ /*  Tiny localStorage-backed store (no backend – the cart lives in the  */ /*  customer's browser and survives refreshes).                         */ /* ------------------------------------------------------------------ */ const STORAGE_KEY = "sri-gowri-cart-v1";
const EMPTY = [];
let cache = null;
const listeners = new Set();
function sanitize(value) {
    if (!Array.isArray(value)) return EMPTY;
    return value.filter((v)=>!!v && typeof v.slug === "string" && Number.isInteger(v.qty) && v.qty > 0).map((v)=>({
            slug: v.slug,
            qty: Math.min(v.qty, 99)
        }));
}
function read() {
    if (cache) return cache;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        cache = raw ? sanitize(JSON.parse(raw)) : EMPTY;
    } catch  {
        cache = EMPTY;
    }
    return cache;
}
function write(next) {
    cache = next;
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch  {
    /* storage may be blocked (private mode) – the cart still works in memory */ }
    listeners.forEach((l)=>l());
}
function subscribe(listener) {
    listeners.add(listener);
    const onStorage = (e)=>{
        if (e.key === STORAGE_KEY) {
            cache = null; // another tab changed the cart
            listener();
        }
    };
    window.addEventListener("storage", onStorage);
    return ()=>{
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
    };
}
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function CartProvider({ children }) {
    _s();
    const stored = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, read, {
        "CartProvider.useSyncExternalStore[stored]": ()=>EMPTY
    }["CartProvider.useSyncExternalStore[stored]"]);
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const lines = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CartProvider.useMemo[lines]": ()=>stored.flatMap({
                "CartProvider.useMemo[lines]": (item)=>{
                    const product = (0, __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProduct"])(item.slug);
                    return product ? [
                        {
                            product,
                            qty: item.qty
                        }
                    ] : [];
                }
            }["CartProvider.useMemo[lines]"])
    }["CartProvider.useMemo[lines]"], [
        stored
    ]);
    const count = lines.reduce((n, l)=>n + l.qty, 0);
    const subtotal = lines.reduce((sum, l)=>sum + l.product.price * l.qty, 0);
    const add = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[add]": (product, qty = 1, opts)=>{
            const current = read();
            const existing = current.find({
                "CartProvider.useCallback[add].existing": (i)=>i.slug === product.slug
            }["CartProvider.useCallback[add].existing"]);
            write(existing ? current.map({
                "CartProvider.useCallback[add]": (i)=>i.slug === product.slug ? {
                        ...i,
                        qty: Math.min(i.qty + qty, 99)
                    } : i
            }["CartProvider.useCallback[add]"]) : [
                ...current,
                {
                    slug: product.slug,
                    qty: Math.min(qty, 99)
                }
            ]);
            if (!opts?.silent) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Added to your bag");
        }
    }["CartProvider.useCallback[add]"], []);
    const setQty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[setQty]": (slug, qty)=>{
            const current = read();
            write(qty <= 0 ? current.filter({
                "CartProvider.useCallback[setQty]": (i)=>i.slug !== slug
            }["CartProvider.useCallback[setQty]"]) : current.map({
                "CartProvider.useCallback[setQty]": (i)=>i.slug === slug ? {
                        ...i,
                        qty: Math.min(qty, 99)
                    } : i
            }["CartProvider.useCallback[setQty]"]));
        }
    }["CartProvider.useCallback[setQty]"], []);
    const remove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[remove]": (slug)=>{
            write(read().filter({
                "CartProvider.useCallback[remove]": (i)=>i.slug !== slug
            }["CartProvider.useCallback[remove]"]));
        }
    }["CartProvider.useCallback[remove]"], []);
    const clear = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[clear]": ()=>write(EMPTY)
    }["CartProvider.useCallback[clear]"], []);
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[open]": ()=>setIsOpen(true)
    }["CartProvider.useCallback[open]"], []);
    const close = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[close]": ()=>setIsOpen(false)
    }["CartProvider.useCallback[close]"], []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CartProvider.useMemo[value]": ()=>({
                lines,
                count,
                subtotal,
                isOpen,
                open,
                close,
                add,
                setQty,
                remove,
                clear
            })
    }["CartProvider.useMemo[value]"], [
        lines,
        count,
        subtotal,
        isOpen,
        open,
        close,
        add,
        setQty,
        remove,
        clear
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/providers/cart-provider.tsx",
        lineNumber: 149,
        columnNumber: 10
    }, this);
}
_s(CartProvider, "ozezxO8r4PgR695KSgEzYsdTVtw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = CartProvider;
function useCart() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
    return ctx;
}
_s1(useCart, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);})()

//# sourceMappingURL=_0mwv9y6orgbpz._.js.map