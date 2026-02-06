// auth.js - Shared authentication functions

// Check if user is logged in
function checkLoginStatus() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Get current username
function getCurrentUser() {
    return localStorage.getItem('username') || 'Guest';
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('rememberMe');
    window.location.href = 'login.html';
}

// Update navigation based on login status
function updateNavigation() {
    const userIcon = document.getElementById('icon-user');
    const userLink = document.querySelector('a[href="login.html"]');
    
    if (checkLoginStatus()) {
        const username = getCurrentUser();
        if (userIcon) {
            userIcon.title = `Logged in as ${username}`;
            userIcon.style.color = '#4CAF50'; // Green when logged in
        }
        if (userLink) {
            userLink.innerHTML = `<i class="fa-solid fa-user-check fa-2xl" id="icon-user" title="Logged in as ${username}"></i>`;
            userLink.onclick = function(e) {
                e.preventDefault();
                if (confirm(`Logged in as ${username}\nDo you want to logout?`)) {
                    logout();
                }
            };
        }
        
        // Add logout button to navbar if not already present
        if (!document.getElementById('logout-btn')) {
            const navbar = document.querySelector('.navbar-nav');
            if (navbar) {
                const logoutItem = document.createElement('li');
                logoutItem.className = 'nav-item';
                logoutItem.innerHTML = `
                    <a class="nav-link" href="#" onclick="logout()">
                        <button class="button-74" role="button" style="background-color: #ff4444; color: white;">
                            Logout
                        </button>
                    </a>
                `;
                logoutItem.id = 'logout-btn';
                navbar.appendChild(logoutItem);
            }
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
});