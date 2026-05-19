const API_BASE_URL = "http://localhost:5000/api";

const fallbackFoods = [
  {
    id: 1,
    name: "Amok",
    price: 9.5,
    description: "Steamed coconut fish curry with kroeung spices and banana leaf aroma.",
    image_url: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
    category: "Curry"
  },
  {
    id: 2,
    name: "Bai Sach Chrouk",
    price: 7.25,
    description: "Charcoal-grilled pork with broken rice, pickles, and broth.",
    image_url: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    category: "Rice"
  },
  {
    id: 3,
    name: "Kuy Teav",
    price: 8,
    description: "Comforting Cambodian noodle soup with herbs, beef broth, and crispy garlic.",
    image_url: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80",
    category: "Soup"
  },
  {
    id: 4,
    name: "Nom Banh Chok",
    price: 7.75,
    description: "Rice noodles with green fish gravy, fresh vegetables, and fragrant herbs.",
    image_url: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=80",
    category: "Noodles"
  },
  {
    id: 5,
    name: "Lok Lak",
    price: 11,
    description: "Peppery stir-fried beef with tomatoes, onions, and lime dipping sauce.",
    image_url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    category: "Grill"
  },
  {
    id: 6,
    name: "Khmer Curry",
    price: 10.5,
    description: "Mild red curry with chicken, sweet potatoes, coconut milk, and bread.",
    image_url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
    category: "Curry"
  }
];

const reviews = [
  { name: "Sokha", quote: "The amok is rich, fragrant, and beautifully presented. It feels like home.", rating: 5 },
  { name: "Lina", quote: "Warm service, elegant decor, and the best lok lak I have had in years.", rating: 5 },
  { name: "Dara", quote: "A wonderful place to introduce friends to Khmer cuisine. Highly recommended.", rating: 4 }
];

document.addEventListener("DOMContentLoaded", async () => {
  injectLayout();
  initializeDarkMode();
  bindGlobalEvents();

  switch (document.body.dataset.page) {
    case "home":
      await renderHomePage();
      break;
    case "menu":
      await renderMenuPage();
      break;
    case "food-detail":
      await renderFoodDetailPage();
      break;
    case "cart":
      renderCartPage();
      break;
    case "checkout":
      renderCheckoutPage();
      break;
    case "login":
      bindAuthForms();
      break;
    case "admin":
      await renderAdminPage();
      break;
    case "contact":
      bindContactForm();
      break;
    default:
      break;
  }
});

function injectLayout() {
  const navbar = `
    <nav class="navbar navbar-expand-lg sticky-top site-navbar">
      <div class="container">
        <a class="navbar-brand" href="index.html"><span class="brand-mark">Khmer</span> Taste</a>
        <button class="navbar-toggler text-white border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
            <li class="nav-item"><a class="nav-link" href="menu.html">Menu</a></li>
            <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
            <li class="nav-item"><a class="nav-link" href="login.html">Login</a></li>
            <li class="nav-item"><a class="nav-link" href="cart.html">Cart <span class="badge text-bg-warning" id="navCartCount">0</span></a></li>
            <li class="nav-item"><a class="nav-link" href="admin.html">Admin</a></li>
          </ul>
        </div>
      </div>
    </nav>
    <button class="btn btn-brand floating-toggle" id="darkModeToggle" type="button">Dark Mode</button>
    <div class="toast-container position-fixed top-0 end-0 p-3" id="toastContainer"></div>
  `;

  const footer = `
    <footer class="footer py-5 mt-5">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <h4 class="navbar-brand mb-3"><span class="brand-mark">Khmer</span> Taste</h4>
            <p class="footer-note">Traditional Cambodian flavors, modern restaurant comfort, and online ordering in one beautiful experience.</p>
          </div>
          <div class="col-lg-4">
            <h5>Quick Links</h5>
            <div class="d-flex flex-column gap-2">
              <a class="footer-link" href="menu.html">Menu</a>
              <a class="footer-link" href="checkout.html">Checkout</a>
              <a class="footer-link" href="contact.html">Contact</a>
            </div>
          </div>
          <div class="col-lg-4">
            <h5>Opening Hours</h5>
            <p class="footer-note mb-1">Daily: 10:00 AM - 10:00 PM</p>
            <p class="footer-note mb-0">Call: +855 964 929 076</p>
          </div>
        </div>
      </div>
    </footer>
  `;

  document.getElementById("navbar-container").innerHTML = navbar;
  document.getElementById("footer-container").innerHTML = footer;
  updateCartCount();
}

function initializeDarkMode() {
  const darkModeToggle = document.getElementById("darkModeToggle");
  const darkModeEnabled = localStorage.getItem("khmerTasteDarkMode") === "true";

  if (darkModeEnabled) {
    document.body.classList.add("dark-mode");
    darkModeToggle.textContent = "Light Mode";
  }

  darkModeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const enabled = document.body.classList.contains("dark-mode");
    localStorage.setItem("khmerTasteDarkMode", enabled);
    darkModeToggle.textContent = enabled ? "Light Mode" : "Dark Mode";
  });
}

function bindGlobalEvents() {
  document.body.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    const deleteButton = event.target.closest("[data-remove-cart]");
    const editButton = event.target.closest("[data-edit-food]");
    const removeFoodButton = event.target.closest("[data-delete-food]");

    if (addButton) {
      const foodId = Number(addButton.dataset.addToCart);
      addToCart(foodId);
    }

    if (deleteButton) {
      removeFromCart(Number(deleteButton.dataset.removeCart));
    }

    if (editButton) {
      populateFoodForm(Number(editButton.dataset.editFood));
    }

    if (removeFoodButton) {
      deleteFood(Number(removeFoodButton.dataset.deleteFood));
    }
  });
}

async function getFoods() {
  try {
    const response = await fetch(`${API_BASE_URL}/foods`);
    if (!response.ok) {
      throw new Error("Food API unavailable");
    }
    const data = await response.json();
    const foods = data.data || fallbackFoods;
    localStorage.setItem("khmerTasteFoods", JSON.stringify(foods));
    return foods;
  } catch (error) {
    localStorage.setItem("khmerTasteFoods", JSON.stringify(fallbackFoods));
    return fallbackFoods;
  }
}

async function renderHomePage() {
  const foods = await getFoods();
  const featuredContainer = document.getElementById("featured-foods");
  const reviewsContainer = document.getElementById("reviews-container");

  featuredContainer.innerHTML = foods.slice(0, 3).map((food, index) => foodCardTemplate(food, index)).join("");
  reviewsContainer.innerHTML = reviews.map((review, index) => `
    <div class="col-md-4">
      <article class="review-card fade-in-up" style="animation-delay:${index * 0.12}s">
        <p class="mb-3">"${review.quote}"</p>
        <strong>${review.name}</strong>
        <div class="text-warning mt-2">${"★".repeat(review.rating)}</div>
      </article>
    </div>
  `).join("");
}

async function renderMenuPage() {
  const foods = await getFoods();
  const menuGrid = document.getElementById("menu-grid");
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");

  const render = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const filteredFoods = foods.filter((food) => {
      const matchesSearch = food.name.toLowerCase().includes(searchTerm) || food.description.toLowerCase().includes(searchTerm);
      const matchesCategory = category === "all" || food.category === category;
      return matchesSearch && matchesCategory;
    });

    menuGrid.innerHTML = filteredFoods.map((food, index) => foodCardTemplate(food, index)).join("");

    if (!filteredFoods.length) {
      menuGrid.innerHTML = `<div class="col-12"><div class="info-card text-center">No foods matched your search.</div></div>`;
    }
  };

  searchInput.addEventListener("input", render);
  categoryFilter.addEventListener("change", render);
  render();
}

async function renderFoodDetailPage() {
  const foods = await getFoods();
  const params = new URLSearchParams(window.location.search);
  const foodId = Number(params.get("id")) || 1;
  const food = foods.find((item) => item.id === foodId) || foods[0];
  const container = document.getElementById("food-detail-container");

  container.innerHTML = `
    <div class="row g-5 align-items-center">
      <div class="col-lg-6">
        <img src="${food.image_url}" alt="${food.name}" class="img-fluid rounded-4 shadow-lg">
      </div>
      <div class="col-lg-6">
        <span class="badge badge-category px-3 py-2 mb-3">${food.category}</span>
        <h1 class="section-title">${food.name}</h1>
        <p class="food-price fs-3">$${Number(food.price).toFixed(2)}</p>
        <p>${food.description}</p>
        <div class="d-flex flex-wrap gap-3">
          <button class="btn btn-brand" data-add-to-cart="${food.id}">Add to Cart</button>
          <a href="menu.html" class="btn btn-outline-brand">Back to Menu</a>
        </div>
      </div>
    </div>
  `;
}

function renderCartPage() {
  const cart = getCart();
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");

  if (!cart.length) {
    cartItems.innerHTML = `<div class="info-card">Your cart is empty. Explore the menu to add delicious Khmer dishes.</div>`;
    cartTotal.textContent = "$0.00";
    cartCount.textContent = "0";
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
      <div>
        <h5 class="mb-1">${item.name}</h5>
        <p class="mb-0 text-white-50">$${Number(item.price).toFixed(2)} x ${item.quantity}</p>
      </div>
      <div class="d-flex align-items-center gap-3">
        <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
        <button class="btn btn-sm btn-outline-light" data-remove-cart="${item.id}">Remove</button>
      </div>
    </div>
  `).join("");

  const summary = calculateCartSummary();
  cartTotal.textContent = `$${summary.total.toFixed(2)}`;
  cartCount.textContent = String(summary.count);
}

function renderCheckoutPage() {
  const checkoutSummary = document.getElementById("checkoutSummary");
  const summary = calculateCartSummary();
  checkoutSummary.innerHTML = `
    <div class="d-flex justify-content-between mb-2">
      <span>Total Items</span>
      <span>${summary.count}</span>
    </div>
    <div class="d-flex justify-content-between mb-2">
      <span>Subtotal</span>
      <span>$${summary.total.toFixed(2)}</span>
    </div>
    <div class="d-flex justify-content-between mb-3">
      <span>Service Fee</span>
      <span>$2.50</span>
    </div>
    <hr>
    <div class="d-flex justify-content-between">
      <strong>Total</strong>
      <strong>$${(summary.total + 2.5).toFixed(2)}</strong>
    </div>
  `;

  document.getElementById("checkoutForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const token = localStorage.getItem("khmerTasteToken");
      const payload = {
        items: getCart().map((item) => ({
          food_id: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total_amount: summary.total + 2.5,
        payment_method: "Mock Payment",
        delivery_address: event.target.querySelector('input[placeholder="Delivery address"]').value
      };

      if (token) {
        await fetch(`${API_BASE_URL}/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
      }

      localStorage.removeItem("khmerTasteCart");
      updateCartCount();
      showToast("Order placed successfully.");
      window.location.href = "index.html";
    } catch (error) {
      showToast("Checkout completed in demo mode.");
    }
  });
}

function bindAuthForms() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const authMessage = document.getElementById("authMessage");

  loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }
      localStorage.setItem("khmerTasteToken", result.token);
      localStorage.setItem("khmerTasteUser", JSON.stringify(result.user));
      authMessage.innerHTML = `<div class="alert alert-success">Logged in successfully.</div>`;
    } catch (error) {
      authMessage.innerHTML = `<div class="alert alert-warning">Demo login mode: backend not connected.</div>`;
    }
  });

  registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Registration failed");
      }
      authMessage.innerHTML = `<div class="alert alert-success">${result.message}</div>`;
      registerForm.reset();
    } catch (error) {
      authMessage.innerHTML = `<div class="alert alert-warning">Demo registration mode: backend not connected.</div>`;
    }
  });
}

async function renderAdminPage() {
  const foods = await getFoods();
  const adminFoodTable = document.getElementById("adminFoodTable");
  document.getElementById("adminFoodCount").textContent = foods.length;
  document.getElementById("adminOrderCount").textContent = "18";
  document.getElementById("adminUserCount").textContent = "42";

  adminFoodTable.innerHTML = foods.map((food) => `
    <tr>
      <td>${food.name}</td>
      <td>${food.category}</td>
      <td>$${Number(food.price).toFixed(2)}</td>
      <td><span class="badge text-bg-success">Active</span></td>
      <td>
        <button class="btn btn-sm btn-outline-light me-2" data-edit-food="${food.id}" data-bs-toggle="modal" data-bs-target="#foodModal">Edit</button>
        <button class="btn btn-sm btn-outline-danger" data-delete-food="${food.id}">Delete</button>
      </td>
    </tr>
  `).join("");

  document.getElementById("foodForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const foodId = document.getElementById("foodId").value;
    const payload = {
      name: document.getElementById("foodName").value,
      price: Number(document.getElementById("foodPrice").value),
      category: document.getElementById("foodCategory").value,
      image_url: document.getElementById("foodImage").value,
      description: document.getElementById("foodDescription").value
    };

    const method = foodId ? "PUT" : "POST";
    const endpoint = foodId ? `${API_BASE_URL}/foods/${foodId}` : `${API_BASE_URL}/foods`;
    const token = localStorage.getItem("khmerTasteToken");

    try {
      await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      showToast("Food saved successfully.");
      window.location.reload();
    } catch (error) {
      showToast("Demo admin mode: save simulated.");
    }
  });
}

function populateFoodForm(foodId) {
  const allFoods = JSON.parse(localStorage.getItem("khmerTasteFoods") || "null") || fallbackFoods;
  const food = allFoods.find((item) => item.id === foodId);

  if (!food) {
    return;
  }

  document.getElementById("foodId").value = food.id;
  document.getElementById("foodName").value = food.name;
  document.getElementById("foodPrice").value = food.price;
  document.getElementById("foodCategory").value = food.category;
  document.getElementById("foodImage").value = food.image_url;
  document.getElementById("foodDescription").value = food.description;
}

async function deleteFood(foodId) {
  const token = localStorage.getItem("khmerTasteToken");
  try {
    await fetch(`${API_BASE_URL}/foods/${foodId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    showToast("Food deleted.");
    window.location.reload();
  } catch (error) {
    showToast("Demo admin mode: delete simulated.");
  }
}

function bindContactForm() {
  document.getElementById("contactForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Message sent. We will get back to you soon.");
    event.target.reset();
  });
}

function addToCart(foodId) {
  const existingFoods = JSON.parse(localStorage.getItem("khmerTasteFoods") || "null") || fallbackFoods;
  const food = existingFoods.find((item) => item.id === foodId);
  if (!food) {
    return;
  }

  const cart = getCart();
  const existingItem = cart.find((item) => item.id === foodId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...food, quantity: 1 });
  }

  localStorage.setItem("khmerTasteCart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${food.name} added to cart.`);
}

function getCart() {
  return JSON.parse(localStorage.getItem("khmerTasteCart") || "[]");
}

function removeFromCart(foodId) {
  const cart = getCart().filter((item) => item.id !== foodId);
  localStorage.setItem("khmerTasteCart", JSON.stringify(cart));
  updateCartCount();
  renderCartPage();
}

function calculateCartSummary() {
  return getCart().reduce((summary, item) => {
    summary.count += item.quantity;
    summary.total += item.price * item.quantity;
    return summary;
  }, { count: 0, total: 0 });
}

function updateCartCount() {
  const navCartCount = document.getElementById("navCartCount");
  const summary = calculateCartSummary();
  if (navCartCount) {
    navCartCount.textContent = String(summary.count);
  }
}

function foodCardTemplate(food, index = 0) {
  return `
    <div class="col-md-6 col-xl-4">
      <article class="food-card fade-in-up" style="animation-delay:${index * 0.08}s">
        <img src="${food.image_url}" alt="${food.name}">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div>
              <span class="badge badge-category mb-2">${food.category}</span>
              <h3 class="h4">${food.name}</h3>
            </div>
            <span class="food-price">$${Number(food.price).toFixed(2)}</span>
          </div>
          <p>${food.description}</p>
          <div class="d-flex gap-2 mt-4">
            <a href="food-detail.html?id=${food.id}" class="btn btn-outline-brand flex-fill">Details</a>
            <button class="btn btn-brand flex-fill" data-add-to-cart="${food.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function showToast(message) {
  const toastId = `toast-${Date.now()}`;
  const toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) {
    return;
  }

  toastContainer.insertAdjacentHTML("beforeend", `
    <div id="${toastId}" class="toast align-items-center text-bg-dark border-0" role="alert">
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    </div>
  `);

  const toastElement = document.getElementById(toastId);
  const toastInstance = new bootstrap.Toast(toastElement, { delay: 2200 });
  toastInstance.show();
  toastElement.addEventListener("hidden.bs.toast", () => toastElement.remove());
}
