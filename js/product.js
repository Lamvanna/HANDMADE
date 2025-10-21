// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

// Filter toggle for mobile
function toggleFilters() {
    const filters = document.querySelector('aside');
    filters.classList.toggle('hidden');
}

// Add to cart functionality
function addToCart(productId) {
    // Add to cart logic here
    alert('Đã thêm sản phẩm vào giỏ hàng!');
}

// Add to wishlist functionality
function addToWishlist(productId) {
    // Add to wishlist logic here
    const heartIcon = event.target;
    heartIcon.classList.toggle('text-red-500');
    heartIcon.classList.toggle('text-gray-400');
}
