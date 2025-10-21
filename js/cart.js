// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

function updateQuantity(itemId, change) {
    const input = document.getElementById(`qty-${itemId}`);
    const currentValue = parseInt(input.value);
    const newValue = Math.max(1, Math.min(10, currentValue + change));
    input.value = newValue;
    updateTotal();
}

function removeItem(itemId) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        document.getElementById(`item-${itemId}`).remove();
        updateTotal();
    }
}

function updateTotal() {
    // Calculate total logic here
    let subtotal = 0;
    document.querySelectorAll('.cart-item').forEach(item => {
        const price = parseInt(item.dataset.price);
        const qty = parseInt(item.querySelector('input').value);
        subtotal += price * qty;
    });
    
    const shipping = 30000;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = subtotal.toLocaleString('vi-VN');
    document.getElementById('total').textContent = total.toLocaleString('vi-VN');
}

function openCheckout() {
    document.getElementById('checkoutModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function processCheckout() {
    // Validate form
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const termsAccepted = document.querySelector('input[type="checkbox"]').checked;
    
    if (!termsAccepted) {
        alert('Vui lòng đồng ý với điều khoản sử dụng');
        return;
    }
    
    // Process order
    alert(`Đặt hàng thành công! Phương thức thanh toán: ${paymentMethod}`);
    closeCheckout();
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeCheckout();
            }
        });
    }
});
