// Toggle user menu
function toggleUserMenu() {
    const menu = document.getElementById('userMenu');
    menu.classList.toggle('hidden');
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(sectionName + '-section');
    if (selectedSection) {
        selectedSection.classList.remove('hidden');
    }
    
    // Update active menu item
    const menuItems = document.querySelectorAll('aside a');
    menuItems.forEach(item => {
        item.classList.remove('border-orange-600', 'bg-orange-50', 'text-orange-600');
        item.classList.add('text-gray-700');
    });
    event.target.closest('a').classList.add('border-orange-600', 'bg-orange-50', 'text-orange-600');
    event.target.closest('a').classList.remove('text-gray-700');
}

// Close user menu when clicking outside
window.addEventListener('click', function(e) {
    const menu = document.getElementById('userMenu');
    const button = e.target.closest('button');
    if (!button || !button.hasAttribute('onclick') || button.getAttribute('onclick') !== 'toggleUserMenu()') {
        if (menu) {
            menu.classList.add('hidden');
        }
    }
});

// Initialize charts
document.addEventListener('DOMContentLoaded', function() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
                datasets: [{
                    label: 'Doanh thu',
                    data: [65, 78, 85, 95, 102, 115, 125, 138, 145, 158, 168, 180],
                    borderColor: 'rgb(234, 88, 12)',
                    backgroundColor: 'rgba(234, 88, 12, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    // Category Chart
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        new Chart(categoryCtx, {
            type: 'doughnut',
            data: {
                labels: ['Trang sức', 'Tranh vẽ', 'Đồ gốm', 'Quần áo', 'Phụ kiện'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        'rgb(234, 88, 12)',
                        'rgb(59, 130, 246)',
                        'rgb(16, 185, 129)',
                        'rgb(236, 72, 153)',
                        'rgb(251, 191, 36)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
});

// Filter functions
function filterUsers() {
    const status = document.getElementById('userStatusFilter').value;
    const search = document.getElementById('userSearch').value.toLowerCase();
    // Implement filter logic here
    console.log('Filtering users:', status, search);
}

function filterShops() {
    const status = document.getElementById('shopStatusFilter').value;
    const search = document.getElementById('shopSearch').value.toLowerCase();
    // Implement filter logic here
    console.log('Filtering shops:', status, search);
}

function filterProducts() {
    const category = document.getElementById('productCategoryFilter').value;
    const search = document.getElementById('productSearch').value.toLowerCase();
    // Implement filter logic here
    console.log('Filtering products:', category, search);
}

function filterOrders() {
    const status = document.getElementById('orderStatusFilter').value;
    const search = document.getElementById('orderSearch').value.toLowerCase();
    // Implement filter logic here
    console.log('Filtering orders:', status, search);
}

// Export functions
function exportData(type) {
    console.log('Exporting data:', type);
    alert('Chức năng xuất dữ liệu sẽ được triển khai');
}

// Date range picker (would need a library in production)
function updateDateRange() {
    const dateRange = document.getElementById('dateRange')?.value;
    if (dateRange) {
        console.log('Date range updated:', dateRange);
    }
}
