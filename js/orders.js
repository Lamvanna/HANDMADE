// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

// Filter orders by status
function filterOrders() {
    const filter = document.getElementById('orderFilter').value;
    const orders = document.querySelectorAll('.order-item');
    
    orders.forEach(order => {
        const status = order.getAttribute('data-status');
        if (filter === 'all' || status === filter) {
            order.style.display = 'block';
        } else {
            order.style.display = 'none';
        }
    });
}

// Search orders
const searchInput = document.getElementById('searchOrder');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const orders = document.querySelectorAll('.order-item');
        
        orders.forEach(order => {
            const orderCode = order.querySelector('.text-gray-800').textContent.toLowerCase();
            const productName = order.querySelector('h3').textContent.toLowerCase();
            const shopName = order.querySelectorAll('.text-gray-600')[1].textContent.toLowerCase();
            
            if (orderCode.includes(searchTerm) || productName.includes(searchTerm) || shopName.includes(searchTerm)) {
                order.style.display = 'block';
            } else {
                order.style.display = 'none';
            }
        });
    });
}

// View order detail
function viewOrderDetail(orderId) {
    alert(`Xem chi tiết đơn hàng ${orderId}\n\nChức năng này sẽ hiển thị thông tin chi tiết về đơn hàng bao gồm:\n- Thông tin sản phẩm\n- Địa chỉ giao hàng\n- Phương thức thanh toán\n- Lịch sử trạng thái`);
}

// Cancel order
function cancelOrder(orderId) {
    if (confirm(`Bạn có chắc muốn hủy đơn hàng ${orderId}?\n\nĐơn hàng sẽ không thể khôi phục sau khi hủy.`)) {
        // Simulate order cancellation
        alert(`Đơn hàng ${orderId} đã được hủy thành công!\n\nSố tiền sẽ được hoàn lại trong 5-7 ngày làm việc.`);
        
        // Update UI (in real app, this would be done after API call)
        const orderElement = document.querySelector(`[data-status="pending"]`);
        if (orderElement) {
            const statusBadge = orderElement.querySelector('.bg-yellow-100');
            if (statusBadge) {
                statusBadge.className = 'px-3 py-1 bg-red-100 text-red-800 text-sm font-semibold rounded-full';
                statusBadge.textContent = 'Đã hủy';
            }
            orderElement.setAttribute('data-status', 'cancelled');
            orderElement.classList.add('opacity-75');
            
            // Remove cancel button
            const cancelBtn = orderElement.querySelector('.bg-red-600');
            if (cancelBtn) {
                cancelBtn.remove();
            }
        }
    }
}

// Track order
function trackOrder(orderId) {
    alert(`Theo dõi đơn hàng ${orderId}\n\n📦 Đơn hàng đang trên đường giao đến bạn!\n\nĐịa điểm hiện tại: Trung tâm phân loại Hà Nội\nTrạng thái: Đang vận chuyển\nThời gian dự kiến: 22/10/2025\n\nVui lòng theo dõi số điện thoại để nhận thông báo từ shipper.`);
}

// Reorder
function reorder(orderId) {
    if (confirm(`Đặt lại đơn hàng ${orderId}?\n\nSản phẩm sẽ được thêm vào giỏ hàng của bạn.`)) {
        alert(`Sản phẩm đã được thêm vào giỏ hàng!\n\nBạn có thể xem và thanh toán trong giỏ hàng.`);
        
        // In real app, redirect to cart
        // window.location.href = 'cart.html';
    }
}

// Review order
function reviewOrder(orderId) {
    // Create review modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.id = 'reviewModal';
    
    modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-md w-full p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-bold text-gray-800">Đánh giá đơn hàng</h3>
                <button onclick="closeReviewModal()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Đánh giá sản phẩm</label>
                <div class="flex items-center space-x-2 mb-4">
                    <i class="fas fa-star text-3xl text-gray-300 cursor-pointer hover:text-yellow-400" onclick="setRating(1)"></i>
                    <i class="fas fa-star text-3xl text-gray-300 cursor-pointer hover:text-yellow-400" onclick="setRating(2)"></i>
                    <i class="fas fa-star text-3xl text-gray-300 cursor-pointer hover:text-yellow-400" onclick="setRating(3)"></i>
                    <i class="fas fa-star text-3xl text-gray-300 cursor-pointer hover:text-yellow-400" onclick="setRating(4)"></i>
                    <i class="fas fa-star text-3xl text-gray-300 cursor-pointer hover:text-yellow-400" onclick="setRating(5)"></i>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nhận xét của bạn</label>
                <textarea id="reviewText" rows="4" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."></textarea>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Thêm ảnh (tùy chọn)</label>
                <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-orange-500 transition-colors">
                    <i class="fas fa-camera text-gray-400 text-2xl mb-2"></i>
                    <p class="text-sm text-gray-600">Nhấn để tải ảnh lên</p>
                </div>
            </div>
            
            <div class="flex space-x-3">
                <button onclick="closeReviewModal()" class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Hủy
                </button>
                <button onclick="submitReview('${orderId}')" class="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                    Gửi đánh giá
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Close review modal
function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.remove();
    }
}

// Set rating
let currentRating = 0;
function setRating(rating) {
    currentRating = rating;
    const stars = document.querySelectorAll('#reviewModal .fa-star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('text-gray-300');
            star.classList.add('text-yellow-400');
        } else {
            star.classList.remove('text-yellow-400');
            star.classList.add('text-gray-300');
        }
    });
}

// Submit review
function submitReview(orderId) {
    const reviewText = document.getElementById('reviewText').value;
    
    if (currentRating === 0) {
        alert('Vui lòng chọn số sao đánh giá!');
        return;
    }
    
    if (reviewText.trim() === '') {
        alert('Vui lòng nhập nhận xét của bạn!');
        return;
    }
    
    // Simulate review submission
    alert(`Cảm ơn bạn đã đánh giá!\n\nĐánh giá: ${currentRating} sao\nNhận xét: ${reviewText.substring(0, 50)}...\n\nĐánh giá của bạn đã được gửi thành công!`);
    
    closeReviewModal();
    currentRating = 0;
}
