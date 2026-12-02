/* =========================================================
   YIRA CULTURE · Lógica de la página
   - Registro (nombre + agencia o tour operador)
   - Catálogo de destinos con detalle, lugares e itinerario
   - Venta: grupo 10–50, excursión, 5–10 excursiones, fecha por excursión
   - Fechas compradas en rojo e historial de compras (guardado en el navegador)
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  /* ---------- Almacenamiento (con respaldo en memoria) ---------- */
  const K_USUARIO = "yira.usuario.v1";
  const K_COMPRAS = "yira.compras.v1";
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
    const enfocable = m.querySelector("input, select, button:not(.cerrar), [data-cerrar]");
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

  function entrarALaApp() {
    const portada = $("#portada");
    $("#app").hidden = false;
    pintarUsuario();
    pintarHistorial();
    portada.classList.add("salida");
    setTimeout(() => { portada.hidden = true; }, 700);
    window.scrollTo(0, 0);
  }

  function pintarUsuario() {
    if (!usuario) return;
    $("#usuarioNombre").textContent = `${usuario.nombre} · ${usuario.empresa}`;
    $("#usuarioNombre").title = `${usuario.nombre} — ${usuario.tipo}: ${usuario.empresa}`;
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
    cerrarModal("modalRegistro");
    entrarALaApp();
    avisar(`¡Bienvenido, ${nombre.split(" ")[0]}!`);
  });

  $("#btnSalir").addEventListener("click", () => {
    guardado.borrar(K_USUARIO);
    usuario = null;
    reiniciarPedido();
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
          <span class="destino-ver">Ver tour, lugares e itinerario →</span>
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
          <span class="chip">${esc(d.duracion)}</span>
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

        <h3 class="detalle-sub">Itinerario</h3>
        <ol class="itinerario">
          ${d.itinerario.map(([h, t]) => `<li><time>${esc(h)}</time><span>${esc(t)}</span></li>`).join("")}
        </ol>
        <p class="nota">Horarios aproximados; se ajustan según el punto de salida del grupo.</p>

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
  const leerCompras = () => guardado.leer(K_COMPRAS, []);
  function fechasVendidas(idExcursion) {
    const s = new Set();
    leerCompras().forEach((c) => { if (c.excursion === idExcursion) c.fechas.forEach((f) => s.add(f)); });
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
    btn.textContent = btn.disabled ? `Comprar (faltan ${pedido.cantidad - listas} fechas)` : `Comprar · ${usd(total)}`;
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

  $("#confContenido").addEventListener("click", (e) => {
    if (e.target.id === "btnConfirmar") confirmarCompra();
    if (e.target.id === "btnVerHistorial") {
      cerrarModal("modalConfirmacion");
      document.getElementById("historial").scrollIntoView({ behavior: "smooth" });
    }
  });

  function confirmarCompra() {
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
      codigo: "YC-" + ahora.getTime().toString(36).toUpperCase().slice(-6),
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
    const compras = leerCompras();
    compras.push(compra);
    guardado.escribir(K_COMPRAS, compras);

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
      <p class="nota" style="margin-bottom:16px">Estas fechas ahora aparecen en rojo como compradas.</p>
      <div class="acciones-modal">
        <button type="button" class="btn" id="btnVerHistorial">Ver historial</button>
      </div>`;

    $("#formVenta").reset();
    reiniciarPedido();
    pintarHistorial();
  }

  /* ---------- Historial ---------- */
  function pintarHistorial() {
    const lista = $("#listaHistorial");
    if (!usuario) { lista.innerHTML = ""; return; }
    const mias = leerCompras()
      .filter((c) => c.usuario && c.usuario.nombre === usuario.nombre && c.usuario.empresa === usuario.empresa)
      .sort((a, b) => b.creada.localeCompare(a.creada));
    $("#historialSub").textContent = `Compras de ${usuario.empresa} guardadas en este dispositivo.`;
    $("#historialAcciones").hidden = mias.length === 0;
    if (!mias.length) {
      lista.innerHTML = `
        <div class="vacio-historial">
          <p class="script">Aún no hay compras</p>
          <p>Cuando compres excursiones aparecerán aquí, con sus fechas marcadas en rojo.</p>
        </div>`;
      return;
    }
    lista.innerHTML = mias.map((c) => {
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
            <div><b>Personas por grupo</b>${c.personas}</div>
            <div><b>Excursiones</b>${c.cantidad} × ${usd(c.precio)} por persona</div>
          </div>
          <div class="fechas-chips">${c.fechas.map((f) => `<span class="fecha-chip" title="${esc(fechaLarga(f))}">${esc(fechaCorta(f))}</span>`).join("")}</div>
          <p class="compra-total">Total ${usd(c.total)}</p>
        </article>`;
    }).join("");
  }

  $("#btnImprimir").addEventListener("click", () => window.print());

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
      `<li>${esc(c.foto)}: ${esc(c.autor)}, <a href="${esc(c.enlace)}" target="_blank" rel="noopener">${esc(c.licencia)}</a></li>`).join("") +
      `<li>Fotos de Wikimedia Commons. Algunas imágenes ilustran la zona cercana al lugar.</li>`;
  }

  /* ---------- Inicio ---------- */
  llenarSelects();
  pintarDestinos();
  pintarCreditos();
  navActiva();
})();
