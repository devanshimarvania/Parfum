const products = [
    {
        id: 1,
        image: "./assets/images/shop/product-1.png",
        name: "Meadow",
        tagline: "Breezy & Joyful",
        price: "$39.95",
        badge: "ON SALE",
        stock: "SOLD OUT",
        disc: "Captures the essence of a carefree breeze through wildflower fields, evoking pure joy with its light and refreshing notes."
    },
    {
        id: 2,
        image: "./assets/images/shop/product-2.png",
        name: "jardinea",
        tagline: "Strongly floral",
        price: "$49.95",
        badge: "BEST SELLER",
        stock: "AVAILABLE",
        disc: "Captures the essence of a carefree breeze through wildflower fields, evoking pure joy with its light and refreshing notes."
    },
    {
        id: 3,
        image: "./assets/images/shop/product-3.png",
        name: "Lavanda",
        tagline: "Calming",
        price: "$44.95",
        badge: "NEW",
        stock: "AVAILABLE",
        disc: "Captures the essence of a carefree breeze through wildflower fields, evoking pure joy with its light and refreshing notes."
    },
    {
        id: 4,
        image: "./assets/images/shop/product-4.png",
        name: "Neroli",
        tagline: "Deep and sweet",
        price: "$54.95",
        badge: "BEST SELLER",
        stock: "SOLD OUT",
        disc: "Captures the essence of a carefree breeze through wildflower fields, evoking pure joy with its light and refreshing notes."
    },
    {
        id: 5,
        image: "./assets/images/shop/product-5.png",
        name: "Spritz",
        tagline: "fruity & Light",
        price: "$54.95",
        badge: "NEW",
        stock: "AVAILABLE",
        disc: "Captures the essence of a carefree breeze through wildflower fields, evoking pure joy with its light and refreshing notes."
    },
    {
        id: 6,
        image: "./assets/images/shop/product-6.png",
        name: "Powder",
        tagline: "Ultra clean",
        price: "$54.95",
        badge: "ON SALE",
        stock: "AVAILABLE",
        disc: "Captures the essence of a carefree breeze through wildflower fields, evoking pure joy with its light and refreshing notes."
    },
    {
        id: 7,
        image: "./assets/images/shop/product-7.png",
        name: "Citrus",
        tagline: "Tangy",
        price: "$54.95",
        badge: "NEW",
        stock: "SOLD OUT",
        disc: "Captures the essence of a carefree breeze through wildflower fields, evoking pure joy with its light and refreshing notes."
    }
];

// SHOP PAGE
const productContainer = document.getElementById("productContainer");

if (productContainer) {
    productContainer.innerHTML = products.map(product => `
        <div class="col-sm-6 col-lg-3">
            <div class="fragrance-card">
                <div class="product-img position-relative">
                    <span class="sale-badge">
                        ${product.badge}
                    </span>

                    <img src="${product.image}" alt="${product.name}" class="img-fluid">
                </div>

                <div class="product-content text-center">
                    <div class="title">
                        <h5 class="fw-light">
                            ${product.name}
                        </h5>
                    </div>

                    <h6 class="sub-title fw-bold mb-0">
                        ${product.tagline}
                    </h6>

                    <p class="my-3">${product.price}</p>

                    <div class="text-center">
                        <a href="#" class="btn btn-success rounded-pill text-uppercase sub-title fw-semibold d-block mb-0 product-link" data-id="${product.id}">
                            Shop Now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

// PRODUCT CLICK
document.addEventListener("click", function (e) {

    const productLink = e.target.closest(".product-link");

    if (!productLink) return;

    e.preventDefault();

    const productId = productLink.dataset.id;

    window.location.href = `product.html?id=${productId}`;
});

// PRODUCT PAGE
const productTitle = document.getElementById("productTitle");

if (productTitle) {

    const params = new URLSearchParams(window.location.search);

    const productId = Number(params.get("id"));

    const product = products.find(item => item.id === productId);

    if (product) {
        document.getElementById("productImage").src = product.image;
        document.getElementById("productImage").alt = product.name;
        document.getElementById("productTitle").textContent = product.name;
        document.getElementById("productTagline").textContent = product.tagline;
        document.getElementById("productPrice").textContent = product.price;
        document.getElementById("productBadge").textContent = product.badge;
        document.getElementById("productDiscription").textContent = product.disc;
        document.getElementById("productstock").textContent = product.stock;
    }
}