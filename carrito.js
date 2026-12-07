const CART_KEY = "segundaChispaCarrito";
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch{return[]}}
function saveCart(items){localStorage.setItem(CART_KEY,JSON.stringify(items));renderCart()}
function money(v){return new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(v)}
function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderCart(){
  const items=getCart(), container=document.getElementById("cartItems"), summary=document.getElementById("cartSummary");
  const count=items.reduce((s,i)=>s+i.quantity,0);
  if(!items.length){
    container.innerHTML='<div class="empty-state panel"><div class="empty-icon">🛒</div><h2>Tu carrito está vacío</h2><p class="muted">Explora el catálogo y agrega los productos que te interesen.</p><a class="btn btn-primary" href="catalogo.html">Ir al catálogo</a></div>';
    summary.innerHTML='<h2>Resumen</h2><p class="muted">Aún no tienes artículos agregados.</p><strong class="total-line">Total: $0.00</strong>';
  } else {
    container.innerHTML=items.map(item=>`<article class="cart-item panel"><img src="${safe(item.image)}" alt="${safe(item.title)}"><div class="cart-item-info"><h3>${safe(item.title)}</h3><strong class="price">${money(item.price)}</strong><button class="remove-link" data-remove="${item.id}">Eliminar</button></div><div class="quantity-control"><button aria-label="Disminuir cantidad" data-change="${item.id}" data-delta="-1">−</button><span>${item.quantity}</span><button aria-label="Aumentar cantidad" data-change="${item.id}" data-delta="1">+</button></div><strong class="line-total">${money(item.price*item.quantity)}</strong></article>`).join("");
    const total=items.reduce((s,i)=>s+i.price*i.quantity,0);
    summary.innerHTML=`<h2>Resumen de compra</h2><div class="summary-row"><span>Artículos</span><strong>${count}</strong></div><div class="summary-row"><span>Subtotal</span><strong>${money(total)}</strong></div><div class="summary-row"><span>Envío</span><strong>Por definir</strong></div><div class="summary-divider"></div><div class="summary-row summary-total"><span>Total estimado</span><strong>${money(total)}</strong></div><button id="checkout" class="btn btn-primary">Continuar compra</button><p class="demo-note">Demostración académica: el proceso de pago no está conectado.</p>`;
  }
  document.querySelectorAll("[data-change]").forEach(b=>b.addEventListener("click",()=>{const id=Number(b.dataset.change),delta=Number(b.dataset.delta);const next=getCart().map(i=>i.id===id?{...i,quantity:i.quantity+delta}:i).filter(i=>i.quantity>0);saveCart(next)}));
  document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>saveCart(getCart().filter(i=>i.id!==Number(b.dataset.remove)))));
  const checkout=document.getElementById("checkout");
  if(checkout) checkout.addEventListener("click",()=>alert("¡Gracias! Esta es una demostración del carrito."));
  document.querySelectorAll("#cartCount").forEach(e=>e.textContent=count);
}
document.addEventListener("DOMContentLoaded",()=>{
  let user=null;try{user=(JSON.parse(localStorage.getItem("usuarios"))||[]).find(u=>u.correo===localStorage.getItem("usuarioActivo"))||null}catch{}
  if(!user){location.replace("login.html");return}
  if(user.rol!=="Cliente"){location.replace(user.rol==="Soporte"?"perfil.html":"catalogo-productos.html");return}
  document.querySelectorAll("[data-logout]").forEach(b=>b.addEventListener("click",()=>{localStorage.removeItem("usuarioActivo");location.href="login.html"}));
  renderCart();
});
