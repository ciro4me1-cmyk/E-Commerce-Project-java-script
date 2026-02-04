// --- Common Global Logic ---

document.addEventListener("DOMContentLoaded", function () {
    initNavbar();
    updateAuthState();
    updateCartCount();
});

// 1. Navbar Toggle
function initNavbar() {
    const toggleButton = document.querySelector(".toggle-button");
    const navbar = document.querySelector(".navbar");
    if (toggleButton && navbar) {
        toggleButton.addEventListener("click", function () {
            navbar.classList.toggle("active");
        });
    }
}

// 2. Auth State (Login/Logout/Welcome)
function updateAuthState() {
    const welcomeUser = document.querySelector("#welcomeUser");
    const authBtn = document.querySelector("#authBtn");
    const logIn = document.querySelector(".login-btn");
    const signInBtn = document.querySelector(".sign-in-btn");
    const userImage = document.querySelector(".userImage");
    const onlineUser = JSON.parse(localStorage.getItem("onlineUser"));

    if (onlineUser) {
        if (welcomeUser) welcomeUser.textContent = `${onlineUser.username}`;
        if (authBtn) {
            authBtn.textContent = "Logout";
            authBtn.style.display = "block";
            authBtn.onclick = function () {
                localStorage.removeItem("onlineUser");
                window.location.reload();
            };
        }
        if (logIn) logIn.style.display = "none";
        if (userImage) userImage.style.display = "block";
        if (signInBtn) signInBtn.style.display = "none";
    } else {
        if (welcomeUser) welcomeUser.textContent = "";
        if (authBtn) authBtn.style.display = "none";
        if (logIn) logIn.style.display = "block";
        if (userImage) userImage.style.display = "none";
        if (signInBtn) signInBtn.style.display = "block";
    }
}

// 3. Global Cart Count Update
function updateCartCount() {
    const cartCount = document.querySelector('#cartCount');
    if (cartCount) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cartCount.textContent = cart.length;
    }
}

// 4. Global Add to Cart (Shared function)
function addToCart(item) {
    const onlineUser = JSON.parse(localStorage.getItem("onlineUser"));
    if (!onlineUser) {
        Swal.fire({
            icon: 'warning',
            title: 'Fadlan saxiix!',
            text: 'Fadlan marka hore is diiwaan geli si aad wax ugu darto gaarigaaga!',
            confirmButtonText: 'Hagaag'
        }).then(() => {
            // Relative path check
            const path = window.location.pathname;
            if (path.includes('/html/')) {
                window.location.href = "login.html";
            } else {
                window.location.href = "html/login.html";
            }
        });
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existingItem = cart.find(p => p.id === item.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    Swal.fire({
        icon: 'success',
        title: 'Guul!',
        text: 'Alaabta waa lagu daray gaariga.',
        showConfirmButton: false,
        timer: 1000
    });
}
