function menu() {
    // Mobile menu elements
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const closeMenu = document.getElementById('closeMenu');

    // Open mobile menu
    if (menuToggle && mobileMenu && mobileOverlay) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            mobileOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close mobile menu function
    function closeMobileMenu() {
        if (mobileMenu && mobileOverlay) {
            mobileMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Close menu on overlay click
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close menu on X button click
    if (closeMenu) {
        closeMenu.addEventListener('click', closeMobileMenu);
    }

    // Close menu on menu item click (for navigation)
    const mobileMenuItems = document.querySelectorAll('.mobile-menu-item');
    mobileMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileMenuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            closeMobileMenu();
        });
    });


}
menu();


// PRODUCTS LIST
let products = [
    {
        name: "Hive75 HE Wired Hall Effect Gaming Keyboard",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007091.png?v=1771246082&width=800",
        discount: 42,
        rating: 4.8,
        price: 3999,
        MRP: 6999
    },
    {
        name: "Ikarus White 55g Wireless Gaming Mouse",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007067.png?v=1771247785&width=1000",
        discount: 65,
        rating: 4.7,
        price: 4499,
        MRP: 12999
    },
    {
        name: "Surge Ultra Wireless PC Gaming Controller",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007110.png?v=1771246396&width=1000",
        discount: 55,
        rating: 5.0,
        price: 3999,
        MRP: 8999
    },
    {
        name: "Beluga V2 Gaming Wired Headphones",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007064.png?v=1771248143&width=1000",
        discount: 44,
        rating: 4.4,
        price: 4500,
        MRP: 8999
    },
    {
        name: "Sonik Gaming Mic",
        img: "https://kreo-tech.com/cdn/shop/files/Frame_1000007107.png?v=1771248303&width=1000",
        discount: 50,
        rating: 5.0,
        price: 3999,
        MRP: 8000
    },
    {
        name: "Swarm White Purple Wireless Gaming Keyboard",
        img: "https://kreo-tech.com/cdn/shop/files/Frame_1000007102.png?v=1771248201&width=1000",
        discount: 50,
        rating: 4.7,
        price: 4999,
        MRP: 10000
    },
    {
        name: "Arma Black 49g Ultralight Wireless Performance Mouse",
        img: "https://kreo-tech.com/cdn/shop/files/Group788_2048x2048.png?v=1771246355",
        discount: 30,
        rating: 4.2,
        price: 4499,
        MRP: 8999
    },
    {
        name: "Obsidian 27-inch Gaming Monitor",
        img: "https://kreo-tech.com/cdn/shop/files/Frame_1000007179_2048x2048.png?v=1771246951",
        discount: 60,
        rating: 4.9,
        price: 15499,
        MRP: 30000
    },
    {
        name: "SurgeXB Wireless PC Gaming Controller",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007109_2048x2048.png?v=1771246778",
        discount: 70,
        rating: 4.5,
        price: 2999,
        MRP: 4999
    },
    {
        name: "Kast Dynamic Microphone",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007040_2048x2048.png?v=1771248988",
        discount: 40,
        rating: 4.7,
        price: 4999,
        MRP: 7500
    },
     {
        name: "Hawk Gaming Mouse - Black",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007071_1_2048x2048.png?v=1771249185",
        discount: 30,
        rating: 4.8,
        price: 999,
        MRP: 2499
    },
     {
        name: "Swarm65 Black Purple Wireless Mechanical Gaming Keyboard",
        img: "https://kreo-tech.com/cdn/shop/files/Frame1000007111_2048x2048.png?v=1771246668",
        discount: 50,
        rating: 4.9,
        price: 3999,
        MRP: 7900
    }
];

let productContainer = document.querySelector('.products-grid');
let data = '';

products.forEach((item, index) => {
    data += `<div class="product-card">
                        <div class="card-badge">Save ${item.discount}%</div>
                        <div class="card-image-wrapper">
                            <img src= ${item.img}
                                alt="KREO" class="card-image">
                            <div class="wishlist-btn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2">
                                    <path
                                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </div>
                            <div class="card-rating">
                                <div class="stars">
                                    <svg class="star" viewBox="0 0 24 24" fill="currentColor">
                                        <path
                                            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                </div>
                                <span class="rating-value">${item.rating}</span>
                            </div>
                        </div>
                        <div class="card-content">
                            <h3 class="card-title">${item.name}</h3>
                            <div class="card-price">
                                <span class="current-price">₹${item.price}</span>
                                <span class="original-price">MRP ₹${item.MRP}</span>
                            </div>
                            <button class="add-to-cart-btn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                                Add to cart
                            </button>
                        </div>
                    </div>`;
})

productContainer.innerHTML = data;


// ADD TO CART
document.querySelectorAll('.add-to-cart-btn').forEach((btn, index) => {
    btn.addEventListener('click', () => {
        let cart = JSON.parse(localStorage.getItem('cart'))||[];
        let exists = cart.find(item => item.name === products[index].name);
        if (exists) {
            alert("Product already added!");
            return;
        }
        cart.push(products[index]);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert("Added to Cart");
    });
});

// ADD TO WISHLIST
document.querySelectorAll('.wishlist-btn').forEach((btn, index) => {
    btn.addEventListener('click', () => {
        let wishlist = JSON.parse(localStorage.getItem('wishlist'))||[];
        let exists = wishlist.find(item => item.name === products[index].name);
        if (exists) {
            alert("Product already added!");
            return;
        }
        wishlist.push(products[index]);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert("Added to Wishlist");
    });
});




