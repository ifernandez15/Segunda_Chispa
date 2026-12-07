const API_URL = "https://dummyjson.com/products?limit=100";
const CART_KEY = "segundaChispaCarrito";
let productosAPI = [];
const esAdmin = location.pathname.endsWith("catalogo-productos.html");

function getCurrentUser() {
  try {
    const users = JSON.parse(localStorage.getItem("usuarios")) || [];
    return users.find(u => u.correo === localStorage.getItem("usuarioActivo")) || null;
  } catch { return null; }
}
function requireRole() {
  const user = getCurrentUser();
  if (!user) { location.replace("login.html"); return false; }
  if (esAdmin && user.rol !== "Administrador") {
    location.replace(user.rol === "Soporte" ? "perfil.html" : "catalogo.html"); return false;
  }
  if (!esAdmin && user.rol !== "Cliente") {
    location.replace(user.rol === "Soporte" ? "perfil.html" : "catalogo-productos.html"); return false;
  }
  return true;
}
function readCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
function updateCartBadge() {
  const count = readCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("#cartCount").forEach(el => el.textContent = count);
}
function money(value) { return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(value); }
function productCard(product, admin = false) {
  const image = product.thumbnail || (product.images && product.images[0]) || "";
  return `<article class="product-card">
    <a class="product-image" href="${admin ? "#" : `producto.html?id=${product.id}`}" ${admin ? 'aria-disabled="true"' : ""}>
      <img src="${image}" alt="${escapeHTML(product.title)}" loading="lazy" onerror="this.style.display='none'">
      <span class="product-category">${escapeHTML(product.category || "Producto")}</span>
    </a>
    <div class="product-info"><h3>${escapeHTML(product.title)}</h3><p class="product-description">${escapeHTML(product.description || "")}</p>
      <div class="product-bottom"><strong class="price">${money(product.price)}</strong>${admin ? `<span class="stock-label">Stock: ${product.stock ?? "N/D"}</span>` : `<a class="text-link" href="producto.html?id=${product.id}">Ver detalles →</a>`}</div>
    </div>
  </article>`;
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
function renderProducts(list) {
  const grid = document.getElementById("productosGrid");
  const status = document.getElementById("estadoCatalogo");
  document.getElementById("resultCount").textContent = `${list.length} productos`;
  status.hidden = list.length > 0;
  status.textContent = list.length ? "" : "No encontramos productos con esos criterios.";
  grid.innerHTML = list.map(p => productCard(p, esAdmin)).join("");
}
function applyFilters() {
  const query = document.getElementById("busqueda").value.trim().toLowerCase();
  const category = document.getElementById("categoria").value;
  const order = document.getElementById("orden").value;
  let list = productosAPI.filter(p => (!category || p.category === category) &&
    (!query || `${p.title} ${p.description} ${p.brand || ""}`.toLowerCase().includes(query)));
  if (order === "price-asc") list.sort((a,b) => a.price-b.price);
  if (order === "price-desc") list.sort((a,b) => b.price-a.price);
  if (order === "name") list.sort((a,b) => a.title.localeCompare(b.title));
  renderProducts(list);
}
async function loadProducts() {
  const status = document.getElementById("estadoCatalogo");
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("No se pudo consultar el servicio.");
    const data = await response.json();
    productosAPI = data.products || [];
    if (!esAdmin) {
      const categories = [...new Set(productosAPI.map(p => p.category).filter(Boolean))].sort();
      document.getElementById("categoria").innerHTML = '<option value="">Todas las categorías</option>' +
        categories.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
      ["busqueda", "categoria", "orden"].forEach(id => document.getElementById(id).addEventListener(id === "busqueda" ? "input" : "change", applyFilters));
      applyFilters();
    } else renderProducts(productosAPI);
  } catch (error) {
    status.innerHTML = `No fue posible cargar el catálogo. Comprueba tu conexión e inténtalo de nuevo. <button class="btn btn-outline btn-small retry" onclick="location.reload()">Reintentar</button>`;
  }
}
document.addEventListener("DOMContentLoaded", () => {
  if (!requireRole()) return;
  document.querySelectorAll("[data-logout]").forEach(btn => btn.addEventListener("click", () => { localStorage.removeItem("usuarioActivo"); location.href="login.html"; }));
  updateCartBadge();
  loadProducts();
});
