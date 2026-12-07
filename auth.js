// Autenticación demostrativa para el proyecto académico (LocalStorage).
function obtenerUsuarios() {
  try { return JSON.parse(localStorage.getItem("usuarios")) || []; }
  catch { return []; }
}
function guardarUsuarios(usuarios) { localStorage.setItem("usuarios", JSON.stringify(usuarios)); }
function usuarioActual() {
  const correo = localStorage.getItem("usuarioActivo");
  return obtenerUsuarios().find(u => u.correo === correo) || null;
}
function destinoPorRol(rol) {
  if (rol === "Soporte") return "perfil.html";
  if (rol === "Administrador") return "catalogo-productos.html";
  return "catalogo.html";
}
function protegerPagina(rolesPermitidos) {
  const usuario = usuarioActual();
  if (!usuario) { window.location.replace("login.html"); return null; }
  if (!rolesPermitidos.includes(usuario.rol)) {
    window.location.replace(destinoPorRol(usuario.rol)); return null;
  }
  return usuario;
}
function cerrarSesion() {
  localStorage.removeItem("usuarioActivo");
  window.location.replace("login.html");
}
document.addEventListener("DOMContentLoaded", () => {
  const registro = document.getElementById("formRegistro");
  if (registro) registro.addEventListener("submit", event => {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const contrasena = document.getElementById("contrasena").value;
    const rol = document.getElementById("rol").value;
    const usuarios = obtenerUsuarios();
    if (usuarios.some(u => u.correo === correo)) { alert("Este correo ya está registrado."); return; }
    usuarios.push({ nombre, correo, contrasena, rol });
    guardarUsuarios(usuarios);
    alert("Registro exitoso. Ahora puedes iniciar sesión.");
    window.location.href = "login.html";
  });

  const login = document.getElementById("formLogin");
  if (login) login.addEventListener("submit", event => {
    event.preventDefault();
    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const contrasena = document.getElementById("contrasena").value;
    const usuario = obtenerUsuarios().find(u => u.correo === correo && u.contrasena === contrasena);
    if (!usuario) { alert("Correo o contraseña incorrectos."); return; }
    localStorage.setItem("usuarioActivo", usuario.correo);
    window.location.href = destinoPorRol(usuario.rol);
  });

  const perfil = document.getElementById("perfilNombre");
  if (perfil) {
    const usuario = protegerPagina(["Soporte"]);
    if (usuario) {
      perfil.textContent = usuario.nombre;
      document.getElementById("perfilCorreo").textContent = usuario.correo;
      document.getElementById("perfilRol").textContent = usuario.rol;
    }
  }
  document.querySelectorAll("#btnCerrarSesion, [data-logout]").forEach(btn => btn.addEventListener("click", cerrarSesion));
});
