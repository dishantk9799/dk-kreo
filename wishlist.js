let wishlistContainer = document.querySelector('.products-grid');

function renderWishlist() {
    let wishlistData = JSON.parse(localStorage.getItem('wishlist'))||[];

    if (wishlistData.length === 0) {
        wishlistContainer.innerHTML = `<h1 class="no-item">NO PRODUCTS ADDED</h1>`;
        return;
    }

    let data = '';

    wishlistData.forEach((item, index) => {
        data += `
        <div class="product-card">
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
                            <button class="add-to-cart-btn" data-index="${index}">
                                Remove
                            </button>
                        </div>
                    </div>
        `;
    });

    wishlistContainer.innerHTML = data;

    // REMOVE 
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            let index = this.getAttribute('data-index');
            let wishlistData = JSON.parse(localStorage.getItem('wishlist'));
            wishlistData.splice(index, 1);
            localStorage.setItem('wishlist', JSON.stringify(wishlistData));
            renderWishlist();
        });
    });
}

renderWishlist();