document.addEventListener("DOMContentLoaded", function () {
  renderCart();
  countItemInTheCart();
})

const cartItemsContainer = document.querySelector("#cartItems")
const cartEmpty = document.querySelector(".cart-empty")
const cartTotalLabel = document.querySelector(".cart-total")

function renderCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = "flex";
    if (cartTotalLabel) cartTotalLabel.style.display = "none";
    return;
  }

  if (cartEmpty) cartEmpty.style.display = "none";
  if (cartTotalLabel) cartTotalLabel.style.display = "flex";

  cart.forEach((item) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item container";
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="cart-item-details">
        <h4>${item.title.substring(0, 30)}...</h4>
        <p>$${item.price} × ${item.quantity}</p>
        <div class="cart-item-actions">
          <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
        </div>
      </div> 
    `;
    cartItemsContainer.appendChild(itemDiv);
  });

  // Add listeners for quantity buttons
  cartItemsContainer.querySelectorAll(".quantity-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const { id, action } = btn.dataset;
      updateQuantity(id, action);
    });
  });

  calculateCartItems();
}

function updateQuantity(id, action) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let item = cart.find(p => p.id == id);

  if (!item) return;

  if (action === "increase") {
    item.quantity += 1;
  } else if (action === "decrease") {
    item.quantity -= 1;
    if (item.quantity <= 0) {
      cart = cart.filter(p => p.id != id);
    }
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  countItemInTheCart();
}

function countItemInTheCart() {
  let cartCount = document.querySelector('#cartCount');
  if (cartCount) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartCount.textContent = cart.length;
  }
}

function calculateCartItems() {
  let cartTotalText = document.querySelector('#cartTotal');
  if (cartTotalText) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotalText.textContent = "$" + total.toFixed(2);
  }
}

const checkoutBtn = document.querySelector("#checkoutBtn")
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", (e) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
      e.preventDefault();
      Swal.fire({
        icon: 'info',
        title: 'Gaarigu waa maran yahay',
        text: 'Fadlan ku dar xoogaa alaab ah ka hor inta aanad bixin!',
      });
    }
  });
}
