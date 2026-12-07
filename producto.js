const PRODUCT_API = "https://dummyjson.com/products/";
const CART_KEY = "segundaChispaCarrito";
function currentUser() {
  try { return (JSON.parse(localStorage.getItem("usuarios")) || []).find(u => u.correo === localStorage.getItem("usuarioActivo")) || null; } catch { return null; }
}
function money(value) { return new Intl.NumberFormat("es-MX", {style:"currency",currency:"MXN"}).format(value); }
function safe(value) { return String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function cart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
function saveCart(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)); updateBadge(); }
function updateBadge() { const n=cart().reduce((s,i)=>s+i.quantity,0); document.querySelectorAll("#cartCount").forEach(e=>e.textContent=n); }
function addToCart(p) {
  const items=cart(), found=items.find(i=>i.id===p.id);
  if(found) found.quantity += 1;
  else items.push({id:p.id,title:p.title,price:p.price,image:p.thumbnail || p.images?.[0] || "",quantity:1});
  saveCart(items); alert("Producto agregado al carrito.");
}
async function loadDetail() {
  const container=document.getElementById("detalleProducto");
  const id=new URLSearchParams(location.search).get("id");
  if(!id || !/^\d+$/.test(id)){container.textContent="No se especificó un producto válido.";return;}
  try {
    const response=await fetch(PRODUCT_API+id);
    if(!response.ok) throw new Error();
    const p=await response.json();
    document.title=`${p.title} | Segunda Chispa`;
    container.className="product-detail panel";
    container.innerHTML=`<div class="detail-image"><img src="${p.thumbnail || p.images?.[0] || ""}" alt="${safe(p.title)}"></div>
      <div class="detail-content"><span class="product-category">${safe(p.category)}</span><p class="eyebrow">DETALLE DEL PRODUCTO</p><h1>${safe(p.title)}</h1>
      <p class="detail-description">${safe(p.description)}</p><div class="detail-meta"><span>Marca: <strong>${safe(p.brand || "No especificada")}</strong></span><span>Disponibilidad: <strong>${p.stock > 0 ? "Disponible" : "Consultar"}</strong></span><span>Calificación: <strong>${p.rating ?? "N/D"} / 5</strong></span></div>
      <div class="detail-buy"><strong class="price detail-price">${money(p.price)}</strong><button id="addDetail" class="btn btn-primary" ${p.stock <= 0 ? "disabled" : ""}>Agregar al carrito</button></div>
      <a class="text-link" href="carrito.html">Ir al carrito →</a></div>`;
    document.getElementById("addDetail").addEventListener("click",()=>addToCart(p));
  } catch { container.textContent="No se pudo cargar la información del producto. Regresa al catálogo e inténtalo de nuevo."; }
}
document.addEventListener("DOMContentLoaded",()=>{
  const user=currentUser();
  if(!user){location.replace("login.html");return;}
  if(user.rol!=="Cliente"){location.replace(user.rol==="Soporte"?"perfil.html":"catalogo-productos.html");return;}
  document.querySelectorAll("[data-logout]").forEach(b=>b.addEventListener("click",()=>{localStorage.removeItem("usuarioActivo");location.href="login.html";}));
  updateBadge(); loadDetail();
});
