/* =========================================================
   YIRA CULTURE · Lógica de la página
   - Registro (nombre + agencia o tour operador)
   - Catálogo de destinos con descripción y lugares
   - Venta: grupo 10–50, excursión, 5–10 excursiones, fecha por excursión
   - Fechas compradas en rojo e historial de compras
   - Historial compartido en una base de datos en línea (js/config.js)
   - Cuenta de administradora (Mariangeles) con el historial de todas las agencias
   - Recibo de cada compra en PDF para descargar
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  /* ---------- Almacenamiento (con respaldo en memoria) ---------- */
  const K_USUARIO = "yira.usuario.v1";
  const K_COMPRAS = "yira.compras.v1";         // copia local de todas las compras conocidas
  const K_REGISTROS = "yira.registros.v1";     // copia local de los registros conocidos
  const K_PENDIENTES = "yira.pendientes.v1";   // datos que aún no llegaron al servidor
  const memoria = {};
  const guardado = {
    leer(clave, porDefecto) {
      try {
        const v = window.localStorage.getItem(clave);
        return v ? JSON.parse(v) : porDefecto;
      } catch (e) {
        return clave in memoria ? memoria[clave] : porDefecto;
      }
    },
    escribir(clave, valor) {
      memoria[clave] = valor;
      try { window.localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* sin almacenamiento */ }
    },
    borrar(clave) {
      delete memoria[clave];
      try { window.localStorage.removeItem(clave); } catch (e) { /* nada */ }
    }
  };

  /* ---------- Servidor (base de datos en línea) ---------- */
  const CONFIG = window.YIRA_CONFIG || {};
  const SERVIDOR = String(CONFIG.servidor || "").trim();
  const ADMIN_USUARIO = "mariangeles";
  const ADMIN_CLAVE_SHA256 = "beb17c2d328878e6383218244cf9b3bd4416d577e0008f6804b6252ce5cc9a57";

  // El historial completo vive en un solo objeto en línea: { compras: [], registros: [] }
  const servidor = {
    activo: SERVIDOR !== "",
    async leer() {
      const r = await fetch(SERVIDOR, { cache: "no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      const d = (j && j.data) || {};
      return {
        compras: Array.isArray(d.compras) ? d.compras : [],
        registros: Array.isArray(d.registros) ? d.registros : []
      };
    },
    async escribir(datos) {
      const r = await fetch(SERVIDOR, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "yira-culture-historial", data: datos })
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
    }
  };

  let estadoConexion = servidor.activo ? "cargando" : "local";
  let compras = guardado.leer(K_COMPRAS, []);
  let registros = guardado.leer(K_REGISTROS, []);
  let ultimaLectura = 0;
  let syncEnCurso = null;

  const claveDe = (x) => (x && (x.codigo || x.id)) || "";

  // Une listas sin repetir (por código o por id)
  function unir(...listas) {
    const mapa = new Map();
    listas.flat().forEach((x) => { if (claveDe(x)) mapa.set(claveDe(x), x); });
    return Array.from(mapa.values());
  }

  const leerPendientes = () => guardado.leer(K_PENDIENTES, []);
  function pendientesDe(ruta) { return leerPendientes().filter((p) => p.ruta === ruta).map((p) => p.dato); }
  function agregarPendiente(ruta, dato) { const p = leerPendientes(); p.push({ ruta, dato }); guardado.escribir(K_PENDIENTES, p); }
  function quitarPendientes(claves) { guardado.escribir(K_PENDIENTES, leerPendientes().filter((p) => !claves.has(claveDe(p.dato)))); }

  // Lee el historial en línea y envía lo que esté pendiente en este dispositivo.
  // "revisar" permite comprobar los datos recién leídos antes de escribir (por ejemplo, fechas ya compradas).
  async function sincronizarAhora(forzar, revisar) {
    if (!servidor.activo) {
      compras = unir(guardado.leer(K_COMPRAS, []));
      registros = unir(guardado.leer(K_REGISTROS, []));
      estadoConexion = "local";
      pintarEstado();
      return;
    }
    if (!forzar && estadoConexion === "en-linea" && Date.now() - ultimaLectura < 60000 && !leerPendientes().length) return;
    try {
      const remoto = await servidor.leer();
      ultimaLectura = Date.now();
      const pend = leerPendientes();
      let faltan = pend.filter((p) => remoto[p.ruta] && !remoto[p.ruta].some((x) => claveDe(x) === claveDe(p.dato)));
      if (revisar) faltan = revisar(remoto, faltan) || faltan;
      if (faltan.length) {
        faltan.forEach((p) => remoto[p.ruta].push(p.dato));
        await servidor.escribir(remoto);
      }
      quitarPendientes(new Set(pend.map((p) => claveDe(p.dato))));
      compras = unir(remoto.compras);
      registros = unir(remoto.registros);
      guardado.escribir(K_COMPRAS, compras);
      guardado.escribir(K_REGISTROS, registros);
      estadoConexion = "en-linea";
    } catch (e) {
      compras = unir(guardado.leer(K_COMPRAS, []), pendientesDe("compras"));
      registros = unir(guardado.leer(K_REGISTROS, []), pendientesDe("registros"));
      estadoConexion = "sin-conexion";
    }
    pintarEstado();
  }

  async function sincronizar(forzar, revisar) {
    if (syncEnCurso) {
      await syncEnCurso;
      if (!forzar) return;
    }
    syncEnCurso = sincronizarAhora(forzar, revisar).finally(() => { syncEnCurso = null; });
    return syncEnCurso;
  }

  // Guarda un dato en el historial en línea; si no hay conexión, queda pendiente y se envía después
  async function guardarEnServidor(ruta, dato, revisar) {
    if (!servidor.activo) return true;
    agregarPendiente(ruta, dato);
    await sincronizar(true, revisar);
    return estadoConexion === "en-linea" && !pendientesDe(ruta).some((x) => claveDe(x) === claveDe(dato));
  }

  function pintarEstado() {
    const el = $("#estadoServidor");
    if (!el) return;
    const textos = {
      "en-linea": "● Historial en línea: las compras se comparten con todas las agencias.",
      "sin-conexion": "● Sin conexión con el servidor: las compras se guardan aquí y se enviarán al volver la conexión.",
      "cargando": "● Conectando con el servidor…",
      "local": ""
    };
    el.textContent = textos[estadoConexion] || "";
    el.className = "estado-servidor " + estadoConexion;
    el.hidden = !el.textContent;
  }

  /* ---------- Utilidades ---------- */
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const MESES_CORTO = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const usd = (n) => "US$" + Number(n).toLocaleString("en-US");
  const dos = (n) => String(n).padStart(2, "0");
  const iso = (a, m, d) => `${a}-${dos(m + 1)}-${dos(d)}`;
  const desdeIso = (s) => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
  const fechaLarga = (s) => { const f = desdeIso(s); return `${DIAS[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}`; };
  const fechaCorta = (s) => { const f = desdeIso(s); return `${f.getDate()} ${MESES_CORTO[f.getMonth()]} ${f.getFullYear()}`; };
  const destinoPorId = (id) => YIRA_DESTINOS.find((d) => d.id === id);

  function hoySinHora() { const h = new Date(); return new Date(h.getFullYear(), h.getMonth(), h.getDate()); }

  function avisar(texto) {
    const t = $("#toast");
    t.textContent = texto;
    t.classList.add("visible");
    clearTimeout(avisar._t);
    avisar._t = setTimeout(() => t.classList.remove("visible"), 3200);
  }

  function fotoSegura(img) {
    img.addEventListener("error", () => { if (img.parentElement) img.parentElement.classList.add("sin-foto"); }, { once: true });
  }

  /* ---------- Modales ---------- */
  let ultimoFoco = null;
  function abrirModal(id) {
    const m = document.getElementById(id);
    ultimoFoco = document.activeElement;
    m.hidden = false;
    document.body.classList.add("bloqueado");
    m.scrollTop = 0;
    const enfocable = m.querySelector("input, select, button:not(.cerrar)") || m.querySelector("[data-cerrar]");
    if (enfocable) setTimeout(() => enfocable.focus({ preventScroll: true }), 30);
  }
  function cerrarModal(id) {
    const m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    if (!$$(".modal").some((x) => !x.hidden)) document.body.classList.remove("bloqueado");
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cerrar]");
    if (btn) { cerrarModal(btn.closest(".modal").id); return; }
    if (e.target.classList && e.target.classList.contains("modal")) cerrarModal(e.target.id);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const abiertos = $$(".modal").filter((m) => !m.hidden);
    if (abiertos.length) cerrarModal(abiertos[abiertos.length - 1].id);
  });

  /* ---------- Usuario y registro ---------- */
  let usuario = guardado.leer(K_USUARIO, null);

  const esAdmin = () => !!(usuario && usuario.admin);

  function entrarALaApp() {
    const portada = $("#portada");
    $("#app").hidden = false;
    pintarUsuario();
    pintarHistorial();
    portada.classList.add("salida");
    setTimeout(() => { portada.hidden = true; }, 700);
    window.scrollTo(0, 0);
    sincronizar(false).then(() => {
      pintarHistorial();
      if (pedido) sincronizarPedido(false);
    });
  }

  function pintarUsuario() {
    if (!usuario) return;
    const texto = esAdmin() ? `${usuario.nombre} · Administradora` : `${usuario.nombre} · ${usuario.empresa}`;
    $("#usuarioNombre").textContent = texto;
    $("#usuarioNombre").title = esAdmin() ? "Cuenta de administradora" : `${usuario.nombre} — ${usuario.tipo}: ${usuario.empresa}`;
  }

  $("#btnEntrar").addEventListener("click", () => {
    if (usuario) {
      entrarALaApp();
      avisar(`Bienvenido de nuevo, ${usuario.nombre.split(" ")[0]}`);
    } else {
      abrirModal("modalRegistro");
    }
  });

  $$('input[name="regTipo"]').forEach((r) => r.addEventListener("change", () => {
    const tipo = $('input[name="regTipo"]:checked').value;
    $("#regEmpresaLabel").textContent = tipo === "Tour operador" ? "Nombre del tour operador" : "Nombre de la agencia";
  }));

  $("#formRegistro").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("#regNombre").value.trim().replace(/\s+/g, " ");
    const empresa = $("#regEmpresa").value.trim().replace(/\s+/g, " ");
    const tipo = $('input[name="regTipo"]:checked').value;
    const err = $("#errorRegistro");
    if (nombre.length < 2) { err.textContent = "Escribe tu nombre."; err.hidden = false; $("#regNombre").focus(); return; }
    if (empresa.length < 2) { err.textContent = tipo === "Tour operador" ? "Escribe el nombre del tour operador." : "Escribe el nombre de la agencia."; err.hidden = false; $("#regEmpresa").focus(); return; }
    err.hidden = true;
    usuario = { nombre, tipo, empresa, registrado: new Date().toISOString() };
    guardado.escribir(K_USUARIO, usuario);
    const registro = { id: "R-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nombre, tipo, empresa, fecha: usuario.registrado };
    registros = unir(registros, [registro]);
    guardado.escribir(K_REGISTROS, registros);
    guardarEnServidor("registros", registro);
    cerrarModal("modalRegistro");
    entrarALaApp();
    avisar(`¡Bienvenido, ${nombre.split(" ")[0]}!`);
  });

  /* ---------- Acceso de administrador ---------- */
  function verFormulario(admin) {
    $("#formRegistro").hidden = admin;
    $("#formAdmin").hidden = !admin;
    $("#registroTitulo").textContent = admin ? "Acceso de administrador" : "Regístrate para entrar";
    $(".registro-sub").textContent = admin ? "Solo para la administración de Yira Culture" : "Acceso para agencias de viajes y tour operadores";
    $("#errorAdmin").hidden = true;
    $("#errorRegistro").hidden = true;
    setTimeout(() => (admin ? $("#admUsuario") : $("#regNombre")).focus(), 30);
  }
  $("#btnVerAdmin").addEventListener("click", () => verFormulario(true));
  $("#btnVerRegistro").addEventListener("click", () => verFormulario(false));

  async function sha256(texto) {
    const datos = new TextEncoder().encode(texto);
    const hash = await crypto.subtle.digest("SHA-256", datos);
    return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  $("#formAdmin").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#errorAdmin");
    const nombreUsuario = $("#admUsuario").value.trim().toLowerCase();
    const clave = $("#admClave").value;
    let correcto = false;
    try { correcto = nombreUsuario === ADMIN_USUARIO && (await sha256(clave)) === ADMIN_CLAVE_SHA256; } catch (er) { correcto = false; }
    if (!correcto) {
      err.textContent = "Usuario o contraseña incorrectos.";
      err.hidden = false;
      $("#admClave").value = "";
      $("#admClave").focus();
      return;
    }
    err.hidden = true;
    usuario = { admin: true, nombre: "Mariangeles", tipo: "Administradora", empresa: "Yira Culture", registrado: new Date().toISOString() };
    guardado.escribir(K_USUARIO, usuario);
    $("#formAdmin").reset();
    cerrarModal("modalRegistro");
    entrarALaApp();
    avisar("¡Bienvenida, Mariangeles!");
    setTimeout(() => document.getElementById("historial").scrollIntoView({ behavior: "smooth" }), 900);
  });

  $("#btnSalir").addEventListener("click", () => {
    guardado.borrar(K_USUARIO);
    usuario = null;
    reiniciarPedido();
    verFormulario(false);
    $("#formRegistro").reset();
    $("#regEmpresaLabel").textContent = "Nombre de la agencia";
    const portada = $("#portada");
    portada.hidden = false;
    requestAnimationFrame(() => portada.classList.remove("salida"));
    $("#app").hidden = true;
    window.scrollTo(0, 0);
  });

  /* ---------- Catálogo de destinos ---------- */
  function pintarDestinos() {
    const grid = $("#gridDestinos");
    grid.innerHTML = YIRA_DESTINOS.map((d, i) => `
      <button type="button" class="destino" data-destino="${d.id}" aria-label="Ver tour ${esc(d.nombre)}">
        <div class="destino-foto">
          <img src="${d.portada}" alt="" loading="lazy">
          <span class="destino-precio">${usd(d.precio)} <small>por persona</small></span>
        </div>
        <div class="destino-cuerpo">
          <span class="destino-num">Ruta ${dos(i + 1)}</span>
          <h3>${esc(d.nombre)}</h3>
          <p class="destino-lema">${esc(d.lema)}</p>
          <span class="destino-ver">Ver tour y lugares →</span>
        </div>
      </button>`).join("");
    $$("img", grid).forEach(fotoSegura);
    grid.addEventListener("click", (e) => {
      const b = e.target.closest("[data-destino]");
      if (b) abrirDetalle(b.dataset.destino);
    });
  }

  function abrirDetalle(id) {
    const d = destinoPorId(id);
    if (!d) return;
    const caja = $("#detalleContenido");
    caja.innerHTML = `
      <button class="cerrar" type="button" data-cerrar aria-label="Cerrar">×</button>
      <div class="detalle-hero">
        <img src="${d.portada}" alt="${esc(d.nombre)}">
        <div class="detalle-hero-texto">
          <p class="script">${esc(d.lema)}</p>
          <h2 id="detalleTitulo">${esc(d.nombre)}</h2>
        </div>
      </div>
      <div class="detalle-cuerpo">
        <div class="chips">
          <span class="chip"><strong>${usd(d.precio)}</strong> por persona</span>
          <span class="chip">${d.lugares.length} lugares</span>
          <span class="chip">Grupos de 10 a 50 personas</span>
        </div>
        <h3 class="detalle-sub">Descripción del tour</h3>
        <p class="detalle-desc">${esc(d.descripcion)}</p>

        <h3 class="detalle-sub">Lugares que visitarás</h3>
        <div class="lugares">
          ${d.lugares.map((l) => `
            <article class="lugar">
              <div class="foto"><img src="${l.foto}" alt="${esc(l.nombre)}" loading="lazy"></div>
              <div class="lugar-texto"><h4>${esc(l.nombre)}</h4><p>${esc(l.texto)}</p></div>
            </article>`).join("")}
        </div>

        <div class="detalle-cta">
          <p>${esc(d.nombre)}<small>${usd(d.precio)} por persona</small></p>
          <button type="button" class="btn" data-reservar="${d.id}">Reservar esta excursión</button>
        </div>
      </div>`;
    $$("img", caja).forEach(fotoSegura);
    abrirModal("modalDetalle");
  }

  $("#detalleContenido").addEventListener("click", (e) => {
    const b = e.target.closest("[data-reservar]");
    if (!b) return;
    cerrarModal("modalDetalle");
    $("#selExcursion").value = b.dataset.reservar;
    sincronizarPedido();
    document.getElementById("venta").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#selPersonas").focus({ preventScroll: true }), 600);
  });

  /* ---------- Compras guardadas ---------- */
  function fechasVendidas(idExcursion) {
    const s = new Set();
    compras.forEach((c) => { if (c && c.excursion === idExcursion && Array.isArray(c.fechas)) c.fechas.forEach((f) => s.add(f)); });
    return s;
  }

  /* ---------- Formulario de venta ---------- */
  function llenarSelects() {
    const sp = $("#selPersonas");
    for (let n = 10; n <= 50; n++) sp.add(new Option(`${n} personas`, n));
    const se = $("#selExcursion");
    YIRA_DESTINOS.forEach((d) => se.add(new Option(`${d.nombre} — ${usd(d.precio)} por persona`, d.id)));
    const sc = $("#selCantidad");
    for (let n = 5; n <= 10; n++) sc.add(new Option(`${n} excursiones`, n));
  }

  let pedido = null; // { excursion, personas, cantidad, fechas: [] }

  function reiniciarPedido() {
    pedido = null;
    $("#panelFechas").hidden = true;
    $("#errorVenta").hidden = true;
  }

  $("#formVenta").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#errorVenta");
    if (!$("#selExcursion").value) {
      err.textContent = "Selecciona una excursión cultural.";
      err.hidden = false;
      $("#selExcursion").focus();
      return;
    }
    err.hidden = true;
    pedido = null;
    sincronizarPedido(true);
    $("#panelFechas").hidden = false;
    $("#panelFechas").scrollIntoView({ behavior: "smooth", block: "start" });
    sincronizar(false).then(() => sincronizarPedido(false));
  });

  // Mantiene el pedido al día si cambian los datos después de pulsar "Entrar"
  function sincronizarPedido(forzar) {
    if (!pedido && !forzar) return;
    const excursion = $("#selExcursion").value;
    const personas = Number($("#selPersonas").value);
    const cantidad = Number($("#selCantidad").value);
    if (!excursion) { reiniciarPedido(); return; }
    let fechas = pedido ? pedido.fechas.slice() : [];
    if (pedido && pedido.excursion !== excursion) fechas = [];
    const vendidas = fechasVendidas(excursion);
    fechas = fechas.map((f) => (f && !vendidas.has(f) ? f : null));
    fechas.length = cantidad;
    for (let i = 0; i < cantidad; i++) if (fechas[i] === undefined) fechas[i] = null;
    pedido = { excursion, personas, cantidad, fechas };
    pintarTablaFechas();
  }
  ["#selExcursion", "#selPersonas", "#selCantidad"].forEach((s) => $(s).addEventListener("change", () => {
    $("#errorVenta").hidden = true;
    sincronizarPedido(false);
  }));

  function pintarTablaFechas() {
    const d = destinoPorId(pedido.excursion);
    $("#tbodyFechas").innerHTML = pedido.fechas.map((f, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${esc(d.nombre)}</td>
        <td>${f ? `<span class="fecha-ok">${esc(fechaCorta(f))}</span>` : `<span class="fecha-vacia">Sin fecha</span>`}</td>
        <td><button type="button" class="btn-fecha ${f ? "listo" : ""}" data-fila="${i}">${f ? "Cambiar" : "Establecer fecha"}</button></td>
      </tr>`).join("");
    pintarResumen();
  }

  $("#tbodyFechas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-fila]");
    if (b) abrirCalendario(Number(b.dataset.fila));
  });

  function pintarResumen() {
    const d = destinoPorId(pedido.excursion);
    const total = d.precio * pedido.personas * pedido.cantidad;
    const listas = pedido.fechas.filter(Boolean).length;
    $("#resumen").innerHTML = `
      <dl>
        <dt>Excursión</dt><dd>${esc(d.nombre)}</dd>
        <dt>Precio por persona</dt><dd>${usd(d.precio)}</dd>
        <dt>Personas por grupo</dt><dd>${pedido.personas}</dd>
        <dt>Cantidad de excursiones</dt><dd>${pedido.cantidad}</dd>
        <dt>Fechas establecidas</dt><dd>${listas} de ${pedido.cantidad}</dd>
        <dt class="total">Total</dt><dd class="total">${usd(total)}</dd>
        <dd class="formula">${usd(d.precio)} × ${pedido.personas} personas × ${pedido.cantidad} excursiones</dd>
      </dl>`;
    const btn = $("#btnComprar");
    btn.disabled = listas !== pedido.cantidad;
    const faltan = pedido.cantidad - listas;
    btn.textContent = btn.disabled ? `Comprar (${faltan === 1 ? "falta 1 fecha" : `faltan ${faltan} fechas`})` : `Comprar · ${usd(total)}`;
  }

  /* ---------- Calendario ---------- */
  let cal = { fila: 0, meses: [], mes: 0 };

  function mesesDisponibles() {
    const hoy = hoySinHora();
    const lista = [];
    for (let i = 0; i < 12; i++) {
      const f = new Date(hoy.getFullYear(), hoy.getMonth() + i, 1);
      if (!YIRA_TEMPORADAS.includes(f.getMonth())) continue;
      const ultimo = new Date(f.getFullYear(), f.getMonth() + 1, 0);
      if (ultimo <= hoy) continue;
      lista.push({ anio: f.getFullYear(), mes: f.getMonth() });
    }
    return lista;
  }

  function abrirCalendario(fila) {
    const d = destinoPorId(pedido.excursion);
    cal.fila = fila;
    cal.meses = mesesDisponibles();
    const actual = pedido.fechas[fila];
    cal.mes = 0;
    if (actual) {
      const f = desdeIso(actual);
      const idx = cal.meses.findIndex((m) => m.anio === f.getFullYear() && m.mes === f.getMonth());
      if (idx >= 0) cal.mes = idx;
    }
    $("#calTitulo").textContent = `Excursión ${fila + 1} · ${d.nombre}`;
    pintarMeses();
    pintarDias();
    abrirModal("modalCalendario");
  }

  function pintarMeses() {
    $("#calMeses").innerHTML = cal.meses.map((m, i) => `
      <button type="button" role="tab" class="mes ${i === cal.mes ? "activo" : ""}" aria-selected="${i === cal.mes}" data-mes="${i}">
        ${MESES_CORTO[m.mes]}<small>${m.anio}</small>
      </button>`).join("");
  }
  $("#calMeses").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mes]");
    if (!b) return;
    cal.mes = Number(b.dataset.mes);
    pintarMeses();
    pintarDias();
  });

  function pintarDias() {
    const { anio, mes } = cal.meses[cal.mes];
    const hoy = hoySinHora();
    const vendidas = fechasVendidas(pedido.excursion);
    const enPedido = new Set(pedido.fechas.filter((f, i) => f && i !== cal.fila));
    const actual = pedido.fechas[cal.fila];
    const primero = new Date(anio, mes, 1);
    const huecos = (primero.getDay() + 6) % 7; // semana empieza en lunes
    const total = new Date(anio, mes + 1, 0).getDate();
    let html = "";
    for (let i = 0; i < huecos; i++) html += `<span class="dia vacio"></span>`;
    for (let dia = 1; dia <= total; dia++) {
      const clave = iso(anio, mes, dia);
      const fecha = new Date(anio, mes, dia);
      let clase = "", estado = "Disponible", bloqueado = false;
      if (fecha <= hoy) { clase = "pasado"; estado = "No disponible"; bloqueado = true; }
      else if (vendidas.has(clave)) { clase = "vendido"; estado = "Fecha comprada"; bloqueado = true; }
      else if (clave === actual) { clase = "actual"; estado = "Seleccionada"; }
      else if (enPedido.has(clave)) { clase = "otra"; estado = "Ya elegida en este pedido"; bloqueado = true; }
      html += `<button type="button" class="dia ${clase}" data-fecha="${clave}" ${bloqueado ? "disabled" : ""} aria-label="${dia} de ${MESES[mes]}: ${estado}" title="${estado}">${dia}</button>`;
    }
    $("#calDias").innerHTML = html;
  }

  $("#calDias").addEventListener("click", (e) => {
    const b = e.target.closest("[data-fecha]");
    if (!b || b.disabled) return;
    pedido.fechas[cal.fila] = b.dataset.fecha;
    cerrarModal("modalCalendario");
    pintarTablaFechas();
    avisar(`Excursión ${cal.fila + 1}: ${fechaLarga(b.dataset.fecha)}`);
    // Abre automáticamente la siguiente excursión sin fecha
    const siguiente = pedido.fechas.findIndex((f) => !f);
    if (siguiente >= 0) {
      const btn = $(`[data-fila="${siguiente}"]`);
      if (btn) btn.focus({ preventScroll: false });
    } else {
      $("#btnComprar").focus({ preventScroll: false });
    }
  });

  /* ---------- Compra ---------- */
  $("#btnComprar").addEventListener("click", () => {
    if (!pedido || pedido.fechas.some((f) => !f)) return;
    const d = destinoPorId(pedido.excursion);
    const total = d.precio * pedido.personas * pedido.cantidad;
    const fechas = pedido.fechas.slice().sort();
    $("#confContenido").innerHTML = `
      <button class="cerrar" type="button" data-cerrar aria-label="Cerrar">×</button>
      <p class="script">Confirmar</p>
      <h3 id="confTitulo">Revisa tu compra</h3>
      <div class="boleto">
        ${filaBoleto("Comprador", `${usuario.nombre}`)}
        ${filaBoleto(usuario.tipo, usuario.empresa)}
        ${filaBoleto("Excursión", d.nombre)}
        ${filaBoleto("Personas por grupo", pedido.personas)}
        ${filaBoleto("Cantidad de excursiones", pedido.cantidad)}
        <div class="fechas-chips">${fechas.map((f) => `<span class="fecha-chip pendiente">${esc(fechaCorta(f))}</span>`).join("")}</div>
        <div class="boleto-fila boleto-total"><span>Total</span><span>${usd(total)}</span></div>
      </div>
      <div class="acciones-modal">
        <button type="button" class="btn btn-secundario" data-cerrar>Volver</button>
        <button type="button" class="btn" id="btnConfirmar">Confirmar compra</button>
      </div>`;
    abrirModal("modalConfirmacion");
  });

  function filaBoleto(a, b) { return `<div class="boleto-fila"><span>${esc(a)}</span><span>${esc(b)}</span></div>`; }

  let ultimaCompra = null;
  $("#confContenido").addEventListener("click", (e) => {
    if (e.target.id === "btnConfirmar") confirmarCompra(e.target);
    if (e.target.id === "btnReciboConf" && ultimaCompra) descargarRecibo(ultimaCompra, e.target);
    if (e.target.id === "btnVerHistorial") {
      cerrarModal("modalConfirmacion");
      document.getElementById("historial").scrollIntoView({ behavior: "smooth" });
    }
  });

  async function confirmarCompra(boton) {
    if (!pedido) return;
    if (boton) { boton.disabled = true; boton.textContent = "Guardando…"; }
    const d = destinoPorId(pedido.excursion);
    const vendidas = fechasVendidas(pedido.excursion);
    const choque = pedido.fechas.find((f) => vendidas.has(f));
    if (choque) {
      cerrarModal("modalConfirmacion");
      avisar(`La fecha ${fechaCorta(choque)} ya fue comprada. Elige otra.`);
      sincronizarPedido(false);
      return;
    }
    const ahora = new Date();
    const compra = {
      codigo: "YC-" + ahora.getTime().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 4).toUpperCase(),
      creada: ahora.toISOString(),
      usuario: { nombre: usuario.nombre, tipo: usuario.tipo, empresa: usuario.empresa },
      excursion: d.id,
      nombreExcursion: d.nombre,
      precio: d.precio,
      personas: pedido.personas,
      cantidad: pedido.cantidad,
      fechas: pedido.fechas.slice().sort(),
      total: d.precio * pedido.personas * pedido.cantidad
    };
    // Antes de guardar se revisa el historial en línea por si otra agencia compró la misma fecha
    let choqueRemoto = null;
    const enLinea = await guardarEnServidor("compras", compra, (remoto, faltan) => {
      const ocupadas = new Set();
      remoto.compras.forEach((c) => { if (c && c.excursion === compra.excursion && Array.isArray(c.fechas)) c.fechas.forEach((f) => ocupadas.add(f)); });
      choqueRemoto = compra.fechas.find((f) => ocupadas.has(f)) || null;
      if (!choqueRemoto) return faltan;
      quitarPendientes(new Set([compra.codigo]));
      return faltan.filter((p) => claveDe(p.dato) !== compra.codigo);
    });
    if (choqueRemoto) {
      cerrarModal("modalConfirmacion");
      avisar(`Otra agencia acaba de comprar el ${fechaCorta(choqueRemoto)}. Elige otra fecha.`);
      sincronizarPedido(false);
      return;
    }
    compras = unir(compras, [compra]);
    guardado.escribir(K_COMPRAS, compras);
    ultimaCompra = compra;

    $("#confContenido").innerHTML = `
      <button class="cerrar" type="button" data-cerrar aria-label="Cerrar">×</button>
      <div class="sello" aria-hidden="true">✓</div>
      <h3 id="confTitulo">¡Compra confirmada!</h3>
      <p>Código de compra <span class="codigo">${compra.codigo}</span></p>
      <div class="boleto">
        ${filaBoleto("Excursión", compra.nombreExcursion)}
        ${filaBoleto("Personas por grupo", compra.personas)}
        ${filaBoleto("Excursiones", compra.cantidad)}
        <div class="fechas-chips">${compra.fechas.map((f) => `<span class="fecha-chip">${esc(fechaCorta(f))}</span>`).join("")}</div>
        <div class="boleto-fila boleto-total"><span>Total</span><span>${usd(compra.total)}</span></div>
      </div>
      <p class="nota" style="margin-bottom:16px">${enLinea && servidor.activo ? "Compra guardada en el historial. Estas fechas ahora aparecen en rojo para todas las agencias." : servidor.activo ? "Sin conexión: la compra quedó guardada en este dispositivo y se enviará al historial cuando vuelva la conexión." : "Estas fechas ahora aparecen en rojo como compradas."}</p>
      <div class="acciones-modal">
        <button type="button" class="btn" id="btnReciboConf">Descargar recibo</button>
        <button type="button" class="btn btn-secundario" id="btnVerHistorial">Ver historial</button>
      </div>`;

    $("#formVenta").reset();
    reiniciarPedido();
    pintarHistorial();
  }

  /* ---------- Historial ---------- */
  function tarjetaCompra(c) {
    const creada = new Date(c.creada);
    return `
        <article class="compra">
          <div class="compra-cabeza">
            <h3>${esc(c.nombreExcursion)}</h3>
            <span class="compra-meta"><span class="codigo">${esc(c.codigo)}</span> · ${creada.toLocaleDateString("es-DO", { day: "numeric", month: "long", year: "numeric" })}, ${creada.toLocaleTimeString("es-DO", { hour: "numeric", minute: "2-digit" })}</span>
          </div>
          <div class="compra-datos">
            <div><b>${esc(c.usuario.tipo)}</b>${esc(c.usuario.empresa)}</div>
            <div><b>Comprador</b>${esc(c.usuario.nombre)}</div>
            <div><b>Personas por grupo</b>${esc(c.personas)}</div>
            <div><b>Excursiones</b>${esc(c.cantidad)} × ${usd(c.precio)} por persona</div>
          </div>
          <div class="fechas-chips">${(c.fechas || []).map((f) => `<span class="fecha-chip" title="${esc(fechaLarga(f))}">${esc(fechaCorta(f))}</span>`).join("")}</div>
          <div class="compra-pie">
            <button type="button" class="btn-fecha btn-recibo" data-recibo="${esc(c.codigo)}">Descargar recibo</button>
            <p class="compra-total">Total ${usd(c.total)}</p>
          </div>
        </article>`;
  }

  const comprasValidas = () => compras.filter((c) => c && c.codigo && c.usuario && Array.isArray(c.fechas))
    .sort((a, b) => String(b.creada).localeCompare(String(a.creada)));

  function pintarHistorial() {
    const lista = $("#listaHistorial");
    const admin = esAdmin();
    $("#panelAdmin").hidden = !admin;
    $("#historialTitulo").textContent = admin ? "Historial general" : "Historial de compras";
    if (!usuario) { lista.innerHTML = ""; return; }
    if (admin) { pintarPanelAdmin(); return; }
    const mias = comprasValidas()
      .filter((c) => c.usuario.nombre === usuario.nombre && c.usuario.empresa === usuario.empresa);
    $("#historialSub").textContent = servidor.activo ? `Compras de ${usuario.empresa}.` : `Compras de ${usuario.empresa} guardadas en este dispositivo.`;
    $("#historialAcciones").hidden = mias.length === 0;
    if (!mias.length) {
      lista.innerHTML = `
        <div class="vacio-historial">
          <p class="script">Aún no hay compras</p>
          <p>Cuando compres excursiones aparecerán aquí, con sus fechas marcadas en rojo.</p>
        </div>`;
      return;
    }
    lista.innerHTML = mias.map(tarjetaCompra).join("");
  }

  /* ---------- Panel de la administradora ---------- */
  function comprasFiltradas() {
    const exc = $("#filtroExcursion").value;
    const txt = $("#filtroTexto").value.trim().toLowerCase();
    return comprasValidas().filter((c) => {
      if (exc && c.excursion !== exc) return false;
      if (!txt) return true;
      return [c.codigo, c.usuario.nombre, c.usuario.empresa, c.usuario.tipo, c.nombreExcursion].join(" ").toLowerCase().includes(txt);
    });
  }

  function pintarPanelAdmin() {
    const todas = comprasValidas();
    const lista = comprasFiltradas();
    const empresas = new Set(todas.map((c) => c.usuario.empresa.toLowerCase()));
    const vendido = todas.reduce((s, c) => s + Number(c.total || 0), 0);
    const grupos = todas.reduce((s, c) => s + Number(c.cantidad || 0), 0);
    const viajeros = todas.reduce((s, c) => s + Number(c.cantidad || 0) * Number(c.personas || 0), 0);
    $("#adminCifras").innerHTML = `
      <div class="cifra"><b>${todas.length}</b><span>Compras</span></div>
      <div class="cifra"><b>${empresas.size}</b><span>Agencias y tour operadores con compras</span></div>
      <div class="cifra"><b>${grupos}</b><span>Excursiones vendidas</span></div>
      <div class="cifra"><b>${viajeros}</b><span>Personas en total</span></div>
      <div class="cifra cifra-total"><b>${usd(vendido)}</b><span>Total vendido</span></div>`;
    const regs = registros.filter((r) => r && r.nombre).sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
    $("#numRegistros").textContent = regs.length;
    $("#tbodyRegistros").innerHTML = regs.length ? regs.map((r) => `
      <tr><td>${esc(r.nombre)}</td><td>${esc(r.tipo)}</td><td>${esc(r.empresa)}</td><td>${esc(new Date(r.fecha).toLocaleDateString("es-DO", { day: "numeric", month: "short", year: "numeric" }))}</td></tr>`).join("")
      : `<tr><td colspan="4" class="fecha-vacia">Todavía no hay registros.</td></tr>`;
    $("#historialSub").textContent = servidor.activo
      ? "Todas las compras de todas las agencias y tour operadores."
      : "Compras guardadas en este dispositivo (falta conectar el servidor en js/config.js).";
    $("#historialAcciones").hidden = todas.length === 0;
    $("#listaHistorial").innerHTML = lista.length ? lista.map(tarjetaCompra).join("") : `
        <div class="vacio-historial">
          <p class="script">${todas.length ? "Sin resultados" : "Aún no hay compras"}</p>
          <p>${todas.length ? "Ninguna compra coincide con el filtro." : "Cuando las agencias compren excursiones aparecerán aquí."}</p>
        </div>`;
  }

  function llenarFiltroAdmin() {
    const sel = $("#filtroExcursion");
    YIRA_DESTINOS.forEach((d) => sel.add(new Option(d.nombre, d.id)));
    sel.addEventListener("change", pintarPanelAdmin);
    $("#filtroTexto").addEventListener("input", pintarPanelAdmin);
    $("#btnActualizar").addEventListener("click", async (e) => {
      const b = e.currentTarget;
      b.disabled = true; b.textContent = "Actualizando…";
      await sincronizar(true);
      pintarHistorial();
      b.disabled = false; b.textContent = "Actualizar";
      avisar(estadoConexion === "sin-conexion" ? "No se pudo conectar con el servidor" : "Historial actualizado");
    });
    $("#btnDescargar").addEventListener("click", descargarCSV);
  }

  function descargarCSV() {
    const filas = [["Código", "Fecha de compra", "Comprador", "Tipo", "Agencia / tour operador", "Excursión", "Personas por grupo", "Cantidad de excursiones", "Fechas", "Precio por persona (US$)", "Total (US$)"]];
    comprasFiltradas().forEach((c) => filas.push([
      c.codigo, new Date(c.creada).toLocaleString("es-DO"), c.usuario.nombre, c.usuario.tipo, c.usuario.empresa,
      c.nombreExcursion, c.personas, c.cantidad, c.fechas.map(fechaCorta).join(" | "), c.precio, c.total
    ]));
    const csv = "\ufeff" + filas.map((f) => f.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `historial-yira-culture-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  $("#btnImprimir").addEventListener("click", () => window.print());

  $("#listaHistorial").addEventListener("click", (e) => {
    const b = e.target.closest("[data-recibo]");
    if (!b) return;
    const c = compras.find((x) => x && x.codigo === b.dataset.recibo);
    if (c) descargarRecibo(c, b);
  });

  /* ---------- Recibo en PDF ---------- */
  let jspdfCargando = null;
  function cargarJsPDF() {
    if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
    if (!jspdfCargando) {
      jspdfCargando = new Promise((ok, mal) => {
        const s = document.createElement("script");
        s.src = "js/vendor/jspdf.umd.min.js";
        s.onload = () => (window.jspdf && window.jspdf.jsPDF ? ok(window.jspdf.jsPDF) : mal(new Error("jsPDF")));
        s.onerror = () => { jspdfCargando = null; mal(new Error("jsPDF")); };
        document.head.appendChild(s);
      });
    }
    return jspdfCargando;
  }

  let logoRecibo = null;
  async function cargarLogoRecibo() {
    if (logoRecibo) return logoRecibo;
    try {
      const blob = await fetch("img/logo.jpg").then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); });
      logoRecibo = await new Promise((ok, mal) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.onerror = mal; fr.readAsDataURL(blob); });
    } catch (e) { logoRecibo = null; }
    return logoRecibo;
  }

  async function descargarRecibo(compra, boton) {
    const texto = boton ? boton.textContent : "";
    if (boton) { boton.disabled = true; boton.textContent = "Creando recibo…"; }
    try {
      const JsPDF = await cargarJsPDF();
      const logo = await cargarLogoRecibo();
      const doc = new JsPDF({ unit: "pt", format: "letter" });
      dibujarRecibo(doc, compra, logo);
      doc.save(`Recibo-Yira-Culture-${compra.codigo}.pdf`);
      avisar("Recibo descargado");
    } catch (e) {
      avisar("No se pudo crear el recibo. Revisa la conexión e inténtalo de nuevo.");
    } finally {
      if (boton) { boton.disabled = false; boton.textContent = texto; }
    }
  }

  function dibujarRecibo(doc, c, logo) {
    const W = 612, H = 792;
    const PAPEL = [242, 232, 222], TARJETA = [248, 242, 234], TINTA = [74, 51, 48], ROSA = [126, 79, 76];
    const ORO = [169, 134, 83], LINEA = [212, 191, 169], SUAVE = [110, 84, 80];
    const relleno = (c) => doc.setFillColor(c[0], c[1], c[2]);
    const trazo = (c) => doc.setDrawColor(c[0], c[1], c[2]);
    const tinta = (c) => doc.setTextColor(c[0], c[1], c[2]);
    const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    const creada = new Date(c.creada);

    // Fondo y marco vintage
    relleno(PAPEL); doc.rect(0, 0, W, H, "F");
    trazo(LINEA); doc.setLineWidth(1.2); doc.rect(22, 22, W - 44, H - 44, "S");
    doc.setLineWidth(0.6); doc.rect(30, 30, W - 60, H - 60, "S");
    trazo(ROSA); doc.setLineWidth(2.2);
    [[22, 22, 1, 1], [W - 22, 22, -1, 1], [22, H - 22, 1, -1], [W - 22, H - 22, -1, -1]].forEach(([x, y, sx, sy]) => {
      doc.line(x, y, x + sx * 34, y); doc.line(x, y, x, y + sy * 34);
    });

    // Encabezado
    let y = 46;
    if (logo) { const lw = 118, lh = lw * 409 / 425; doc.addImage(logo, "JPEG", (W - lw) / 2, y, lw, lh); y += lh + 26; }
    else { doc.setFont("times", "italic"); doc.setFontSize(30); tinta(ROSA); doc.text("Yira Culture", W / 2, y + 36, { align: "center" }); y += 70; }
    doc.setFont("times", "bold"); doc.setFontSize(21); tinta(ROSA);
    doc.text("RECIBO DE COMPRA", W / 2, y, { align: "center" });
    y += 20;
    doc.setFont("times", "normal"); doc.setFontSize(11); tinta(SUAVE);
    const cuando = `${creada.toLocaleDateString("es-DO", { day: "numeric", month: "long", year: "numeric" })}, ${creada.toLocaleTimeString("es-DO", { hour: "numeric", minute: "2-digit" })}`;
    doc.text(`Código ${c.codigo}   ·   ${cuando}`, W / 2, y, { align: "center" });
    y += 20;

    // Tarjetas con filas
    const X = 64, AN = W - 128;
    function tarjeta(titulo, alto) {
      relleno(TARJETA); trazo(LINEA); doc.setLineWidth(0.8);
      doc.roundedRect(X, y, AN, alto, 4, 4, "FD");
      doc.setFont("times", "bold"); doc.setFontSize(9.5); tinta(ORO);
      doc.text(titulo, X + 16, y + 20);
      y += 40;
    }
    function fila(etiqueta, valor, ultima) {
      doc.setFont("times", "normal"); doc.setFontSize(12); tinta(SUAVE);
      doc.text(etiqueta, X + 16, y);
      doc.setFont("times", "bold"); tinta(TINTA);
      let tam = 12; const max = AN - 32 - doc.getTextWidth(etiqueta) - 20;
      doc.setFontSize(tam);
      while (doc.getTextWidth(String(valor)) > max && tam > 8) { tam -= 0.5; doc.setFontSize(tam); }
      doc.text(String(valor), X + AN - 16, y, { align: "right" });
      if (!ultima) {
        trazo(LINEA); doc.setLineWidth(0.5); doc.setLineDashPattern([2, 2], 0);
        doc.line(X + 16, y + 7, X + AN - 16, y + 7); doc.setLineDashPattern([], 0);
      }
      y += 23;
    }

    tarjeta("DATOS DEL CLIENTE", 80);
    fila("Comprador", c.usuario.nombre);
    fila(c.usuario.tipo, c.usuario.empresa, true);
    y += 10;

    tarjeta("DETALLE DE LA COMPRA", 126);
    fila("Excursión", c.nombreExcursion);
    fila("Precio por persona", usd(c.precio));
    fila("Personas por grupo", `${c.personas} personas`);
    fila("Cantidad de excursiones", `${c.cantidad} excursiones`, true);
    y += 10;

    const filasFechas = Math.ceil(c.fechas.length / 2);
    tarjeta("FECHAS DE LAS EXCURSIONES", 50 + filasFechas * 19);
    doc.setFont("times", "normal"); doc.setFontSize(11.5); tinta(TINTA);
    c.fechas.forEach((f, i) => {
      const colX = i < filasFechas ? X + 16 : X + AN / 2 + 8;
      const filaY = y + (i % filasFechas) * 19;
      doc.setFont("times", "bold"); tinta(ROSA); doc.text(`${i + 1}.`, colX, filaY);
      doc.setFont("times", "normal"); tinta(TINTA); doc.text(mayus(fechaLarga(f)), colX + 18, filaY);
    });
    y += filasFechas * 19 + 18;

    // Total
    relleno(TARJETA); trazo(ROSA); doc.setLineWidth(1.2); doc.setLineDashPattern([5, 3], 0);
    doc.rect(X, y, AN, 62, "FD"); doc.setLineDashPattern([], 0);
    doc.setFont("times", "bold"); doc.setFontSize(10); tinta(ORO);
    doc.text("TOTAL", X + 18, y + 26);
    doc.setFont("times", "italic"); doc.setFontSize(10.5); tinta(SUAVE);
    doc.text(`${usd(c.precio)} × ${c.personas} personas × ${c.cantidad} excursiones`, X + 18, y + 44);
    doc.setFont("times", "bold"); doc.setFontSize(26); tinta(ROSA);
    doc.text(usd(c.total), X + AN - 18, y + 40, { align: "right" });
    y += 62;

    // Pie
    const pieY = H - 78;
    doc.setFont("times", "italic"); doc.setFontSize(14); tinta(ROSA);
    doc.text("¡Gracias por elegir Yira Culture!", W / 2, pieY, { align: "center" });
    doc.setFont("times", "normal"); doc.setFontSize(10); tinta(SUAVE);
    doc.text("Descubre la historia, vive la cultura", W / 2, pieY + 16, { align: "center" });
    doc.setFontSize(8.5);
    doc.text("Recibo generado por la página web de Yira Culture · Trabajo educativo, sin fines comerciales", W / 2, pieY + 34, { align: "center" });

    doc.setProperties({ title: `Recibo ${c.codigo} · Yira Culture`, subject: "Recibo de compra", creator: "Yira Culture" });
  }

  /* ---------- Navegación activa ---------- */
  function navActiva() {
    const enlaces = $$("[data-nav]");
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) enlaces.forEach((a) => a.classList.toggle("activo", a.dataset.nav === en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["destinos", "venta", "historial"].forEach((id) => obs.observe(document.getElementById(id)));
  }

  /* ---------- Créditos ---------- */
  function pintarCreditos() {
    if (typeof YIRA_CREDITOS === "undefined") return;
    $("#listaCreditos").innerHTML = YIRA_CREDITOS.map((c) =>
      `<li>${esc(c.foto)}: <a href="${esc(c.enlace)}" target="_blank" rel="noopener">${esc(c.fuente)}</a></li>`).join("") +
      `<li>Página hecha como trabajo educativo, sin fines comerciales. Las fotos pertenecen a sus autores.</li>`;
  }

  /* ---------- Inicio ---------- */
  llenarSelects();
  llenarFiltroAdmin();
  pintarDestinos();
  pintarCreditos();
  navActiva();
  pintarEstado();
})();
