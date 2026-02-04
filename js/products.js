const localProducts = [
  {
    id: "local-1",
    title: "Cotton Men T-shirt",
    price: 25.00,
    image: "../image/Brand Quality 100% Cotton Men T-shirt V-neck Fashion Design Slim Fit Soild T-shirts Male Tops Tees Short Sleeve T Shirt For Men v1 - F038-O-ArmyGreen _ CN Size S 50-55kg.jpg",
    category: "Clothing"
  },
  {
    id: "local-2",
    title: "Floral Print Dress",
    price: 45.00,
    image: "../image/Orcajump - Oversized Floral Print Long Sleeves Linen Cotton Dress - Stylish and Casual.jpg",
    category: "Clothing"
  },
  {
    id: "local-3",
    title: "Men Sneakers",
    price: 65.00,
    image: "../image/Brand Fashion Outdoors Men Sneakers Waterproof Leather Men's shoes Breathable Men Vulcanized Shoes Casual Shoes Zapatos Hombre - Blue _ 12.jpg",
    category: "Shoes"
  },
  {
    id: "local-4",
    title: "Vintage Italian Shoes",
    price: 85.00,
    image: "../image/Chaussure Italienne Vintage - Marron _ 48.jpg",
    category: "Shoes"
  },
  {
    id: "local-5",
    title: "Retro Denim Shirt",
    price: 35.00,
    image: "../image/Retro vintage denim shirt - Blue Gray _ M.jpg",
    category: "Clothing"
  },
  {
    id: "local-6",
    title: "Adidas Samba OG",
    price: 90.00,
    image: "../image/adidas Originals Samba OG.jpg",
    category: "Shoes"
  }
];

const togleButton = document.querySelector(".toggle-button")
const navbar = document.querySelector(".navbar")

if (togleButton) {
  togleButton.addEventListener("click", function () {
    navbar.classList.toggle("active")
  })
}

document.addEventListener("DOMContentLoaded", function () {
  productCart();
  countItemInTheCart();
})

const itemProducts = document.querySelector(".item-products")
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const searchInput = document.querySelector("#searchInput");

let allProducts = [];

async function productCart() {
  try {
    const response = await fetch("https://fakestoreapi.in/api/products")
    const data = await response.json();
    // Merge local products with API products
    allProducts = [...localProducts, ...data.products];
    displayProduct(allProducts);
    populateCategories(allProducts);
  } catch (error) {
    console.error('Error:', error);
    // Even if API fails, show local products
    allProducts = localProducts;
    displayProduct(allProducts);
    populateCategories(allProducts);
  }
}

function populateCategories(products) {
  if (!categoryFilter) return;
  const categories = [...new Set(products.map(p => p.category))];
  categoryFilter.innerHTML = '<option value="">All Categories</option>';
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function filterProducts() {
  let filtered = [...allProducts];

  if (categoryFilter && categoryFilter.value) {
    filtered = filtered.filter(product => product.category === categoryFilter.value);
  }

  if (priceFilter && priceFilter.value) {
    const [min, max] = priceFilter.value.split('-').map(Number);
    filtered = filtered.filter(product => product.price >= min && product.price <= max);
  }

  if (searchInput && searchInput.value) {
    const searchTerm = searchInput.value.toLowerCase();
    filtered = filtered.filter(product => product.title.toLowerCase().includes(searchTerm));
  }

  displayProduct(filtered);
}

if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
if (priceFilter) priceFilter.addEventListener('change', filterProducts);
if (searchInput) searchInput.addEventListener('input', filterProducts);

function displayProduct(products) {
  if (!itemProducts) return;

  const newItem = products.map(({ image, title, price, id }) => {
    return `
        <div class="item">
        <img src="${image}" alt="${title}">
        <h3>${title.substring(0, 30)}...</h3>
        <p>$${price}</p>
        <button class="add-to-cart-btn" data-id="${id}">Add to Cart</button>
        </div>
        `
  }).join('')

  itemProducts.innerHTML = newItem;

  itemProducts.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      const { id } = button.dataset;
      const onlineUser = JSON.parse(localStorage.getItem("onlineUser"));

      if (!onlineUser) {
        e.preventDefault();
        Swal.fire({
          icon: 'warning',
          title: 'Marka hore gal!',
          text: 'Fadlan saxiix ama gal marka hore si aad alaabta ugu darto gaarigaaga!',
          confirmButtonText: 'Hagaag',
        }).then(() => {
          window.location.href = "login.html";
        });
        return;
      }

      let product = allProducts.find((p) => p.id == id);
      addToCart(product);
    });
  });
}

function addToCart(item) {
  let carts = JSON.parse(localStorage.getItem("cart")) || [];
  let existingToCart = carts.find((cartItem) => cartItem.id === item.id)
  if (existingToCart) {
    existingToCart.quantity += 1;
  } else {
    carts.push({ ...item, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(carts));
  countItemInTheCart();

  Swal.fire({
    icon: 'success',
    title: 'Waa lagu daray!',
    showConfirmButton: false,
    timer: 1500
  });
}

function countItemInTheCart() {
  let cartCount = document.querySelector('#cartCount');
  if (cartCount) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartCount.textContent = cart.length;
  }
}

// User Profile Handling
const welcomeUser = document.querySelector("#welcomeUser")
const authBtn = document.querySelector("#authBtn")
const logIn = document.querySelector(".login-btn")
const signInBtn = document.querySelector(".sign-in-btn")
const userImage = document.querySelector(".userImage")

const onlineUser = JSON.parse(localStorage.getItem("onlineUser"))

if (onlineUser) {
  if (welcomeUser) welcomeUser.textContent = `${onlineUser.username}`
  if (authBtn) {
    authBtn.textContent = "Logout"
    authBtn.addEventListener("click", () => {
      localStorage.removeItem("onlineUser")
      window.location.reload()
    })
  }
  if (logIn) logIn.style.display = "none"
  if (userImage) userImage.style.display = "block"
  if (signInBtn) signInBtn.style.display = "none"

} else {
  if (welcomeUser) welcomeUser.textContent = ""
  if (authBtn) {
    authBtn.style.display = "none"
    authBtn.addEventListener("click", () => {
      window.location.href = "login.html"
    })
  }
}
