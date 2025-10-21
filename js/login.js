// Switch between login and register tabs
function showLogin() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginTab').classList.add('bg-orange-600', 'text-white');
    document.getElementById('loginTab').classList.remove('text-gray-600');
    document.getElementById('registerTab').classList.remove('bg-orange-600', 'text-white');
    document.getElementById('registerTab').classList.add('text-gray-600');
}

function showRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
    document.getElementById('registerTab').classList.add('bg-orange-600', 'text-white');
    document.getElementById('registerTab').classList.remove('text-gray-600');
    document.getElementById('loginTab').classList.remove('bg-orange-600', 'text-white');
    document.getElementById('loginTab').classList.add('text-gray-600');
}

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    
    if (loginTab) {
        loginTab.addEventListener('click', showLogin);
    }
    
    if (registerTab) {
        registerTab.addEventListener('click', showRegister);
    }
});
