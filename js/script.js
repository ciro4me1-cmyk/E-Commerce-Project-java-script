const localHomeProducts = [
  {
    id: "local-1",
    title: "Cotton Men T-shirt",
    price: 25.00,
    image: "image/Brand Quality 100% Cotton Men T-shirt V-neck Fashion Design Slim Fit Soild T-shirts Male Tops Tees Short Sleeve T Shirt For Men v1 - F038-O-ArmyGreen _ CN Size S 50-55kg.jpg",
    category: "Clothing"
  },
  {
    id: "local-3",
    title: "Men Sneakers",
    price: 65.00,
    image: "image/Brand Fashion Outdoors Men Sneakers Waterproof Leather Men's shoes Breathable Men Vulcanized Shoes Casual Shoes Zapatos Hombre - Blue _ 12.jpg",
    category: "Shoes"
  },
  {
    id: "local-6",
    title: "Adidas Samba OG",
    price: 90.00,
    image: "image/adidas Originals Samba OG.jpg",
    category: "Shoes"
  },
  {
    id: "local-5",
    title: "Retro Denim Shirt",
    price: 35.00,
    image: "image/Retro vintage denim shirt - Blue Gray _ M.jpg",
    category: "Clothing"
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
  FetchProduct();
  countItemInTheCart()
})

const API_URL = "https://fakestoreapi.com";

let productsGrid = document.querySelector("#productsGrid");
let currentProducts = [];

async function FetchProduct() {
  try {
    const response = await fetch(`${API_URL}/products?limit=4`);
    let data = await response.json();
    // Prepend local items to API items
    currentProducts = [...localHomeProducts, ...data];
    console.log(currentProducts)
    renderProducts(currentProducts)
  } catch (error) {
    console.log(error)
    currentProducts = localHomeProducts;
    renderProducts(currentProducts)
  }
}

function renderProducts(products) {
  const newProducts = products
    .map(({ title, image, price, id }) => {
      // Fix image double dot if on home page
      let imgPath = image;
      if (imgPath.startsWith("../")) {
        imgPath = imgPath.replace("../", "");
      }
      return `
    <div class="product-card">
  <img src="${imgPath}" alt="${title}" class="product-image">
  <div class="product-info">
    <h3 class="product-title-card">${title.substring(0, 20)}...</h3>
    <p class="product-price">$${price}</p>
    <button class="add-to-cart-btn" data-id="${id}">Add to Cart</button>
  </div>
</div>
    `
    }).join('')

  if (productsGrid) {
    productsGrid.innerHTML = newProducts

    productsGrid.querySelectorAll(".add-to-cart-btn").forEach(button => {
      button.addEventListener("click", (e) => {
        const { id } = button.dataset;
        const onlineUser = JSON.parse(localStorage.getItem("onlineUser"))

        if (!onlineUser) {
          e.preventDefault()
          Swal.fire({
            icon: 'warning',
            title: 'Fadlan is diiwaan geli',
            text: 'Fadlan marka hore iska diiwaan geli si aad wax ugu darto!',
          }).then(() => {
            const prefix = window.location.pathname.includes('/html/') ? '' : 'html/';
            window.location.href = prefix + "login.html"
          });
          return;
        }

        let product = currentProducts.find(p => p.id == id);
        addToCart(product)
      });
    })
  }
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
  countItemInTheCart()

  Swal.fire({
    icon: 'success',
    title: 'Waa lagu daray gaariga!',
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
  calculateCartItems()
}

function calculateCartItems() {
  let cartTotal = document.querySelector('#cartTotal');
  if (cartTotal) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
  }
}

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
      const prefix = window.location.pathname.includes('/html/') ? '' : 'html/';
      window.location.href = prefix + "login.html"
    })
  }
}

function scrollRightSection(sectionId) {
  const grid = document.getElementById(sectionId)
  if (grid) grid.scrollBy({ left: 300, behavior: "smooth" })
}

function scrollLeftSection(sectionId) {
  const grid = document.getElementById(sectionId)
  if (grid) grid.scrollBy({ left: -300, behavior: "smooth" })
}

const testimonialsData = [
  {
    title: "Macaamiil ku faraxsan",
    text: "Tayada alaabtan waa mid aad u sareysa. Waxaan ahaa macmiil mudo ka badan sanad.",
    image: "image/user (1).png",
    name: "Ahmed Ali",
    description: "Loyal Customer"
  },
  {
    title: "Adeeg deg deg ah",
    text: "Waxaan layaabay sida dhakhsaha leh ee dalabkaygu u yimid. Runtii waa dukaan fiican!",
    image: "image/user (1).png",
    name: "Sahra Yusuf",
    description: "Online Shopper"
  },
  {
    title: "Taageero fiican",
    text: "Adeegga macaamiisha ayaa iga caawiyay inaan doorto cabbirka saxda ah. Aad bay u xirfadaysan yihiin.",
    image: "image/user (1).png",
    name: "Mohamed Hassan",
    description: "Business Owner"
  }
];

const container = document.querySelector('.testimonials-container');

if (container) {
  const prefix = window.location.pathname.includes('/html/') ? '../' : '';
  testimonialsData.forEach((testimonial) => {
    const card = document.createElement('div');
    card.className = 'item testimonial-card';
    card.innerHTML = `
      <main class="test-card-body">
        <div class="quote">
          <i class="fa fa-quote-left"></i>
          <h2>${testimonial.title}</h2>
        </div>
        <p>${testimonial.text}</p>
        <div class="ratings">
          ${'<i class="fa-solid fa-star"></i>'.repeat(5)}
        </div>
      </main>
      <div class="profile">
        <div class="profile-image">
          <img src="${prefix + testimonial.image}" alt="${testimonial.name}">
        </div>
        <div class="profile-desc">
          <span class="name">${testimonial.name}</span>
          <span class="description">${testimonial.description}</span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

$(document).ready(function () {
  if ($(".owl-carousel").length) {
    $(".owl-carousel").owlCarousel({
      items: 2,
      loop: true,
      autoplay: true,
      margin: 20,
      dots: true,
      nav: false,
      responsive: {
        0: { items: 1 },
        768: { items: 2 }
      }
    });

    $('.next-btn').click(function () {
      $('.owl-carousel').trigger('next.owl.carousel');
    });

    $('.prev-btn').click(function () {
      $('.owl-carousel').trigger('prev.owl.carousel');
    });
  }
});
