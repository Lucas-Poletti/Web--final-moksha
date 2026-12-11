/**
 * MOKSHA LIBRETAS — Pedidos por transferencia
 * ------------------------------------------------------------
 * Este script vive en una planilla de Google (gratis, con la cuenta mokshalibretas@gmail.com).
 * Cuando alguien confirma una compra en la página:
 *   1. Guarda el pedido en la hoja "Pedidos" (estado: Pendiente de pago).
 *   2. Descuenta stock en la hoja "Stock" (si el producto figura ahí).
 *   3. Le manda a la clienta el mail de "Gracias por tu compra" con los datos para transferir.
 *   4. Les manda a ustedes un aviso de pedido nuevo.
 * Y una vez por hora, cancela los pedidos que pasaron 48 horas sin pago y devuelve el stock.
 *
 * CÓMO INSTALARLO (una sola vez, ~10 minutos):
 *   1. Entrá a sheets.google.com con mokshalibretas@gmail.com y creá una planilla nueva
 *      (por ejemplo "Pedidos Moksha").
 *   2. Menú Extensiones → Apps Script. Borrá lo que aparece y pegá TODO este archivo.
 *   3. Completá los datos de PAGO de acá abajo (alias, CBU, titular, banco).
 *   4. Guardá (ícono del disquete). Arriba elegí la función "instalar" y tocá "Ejecutar".
 *      Google te va a pedir permisos: aceptalos (es tu propia cuenta).
 *      Eso crea las hojas "Pedidos" y "Stock" y activa la cancelación automática.
 *   5. Tocá "Implementar" → "Nueva implementación" → tipo "Aplicación web".
 *      - Ejecutar como: Yo
 *      - Quién tiene acceso: Cualquier usuario
 *      Tocá "Implementar" y copiá la URL que termina en /exec.
 *   6. En script.js de la página, pegá esa URL en ORDER_ENDPOINT (entre las comillas)
 *      y completá también PAYMENT con los mismos datos. Subí script.js a GitHub. ¡Listo!
 *
 * USO DIARIO:
 *   - Cuando llega el comprobante, en la hoja "Pedidos" cambiá el Estado a "Pagado".
 *   - En la hoja "Stock" poné cuántas unidades hay de cada producto.
 *     Si un producto NO figura en "Stock", se puede vender sin límite (ideal para lo que se hace por encargo).
 */

// ===== COMPLETAR =====
const PAGO = {
  alias: "maiitaliano.bna",
  cbu: "0110047130004708801601",
  titular: "ITALIANO MAILEN AGOSTINA",
  banco: "Banco Nación · CA $ 00640470880160",
  plazoHoras: 48
};
const AVISAR_A = "mokshalibretas@gmail.com";   // a quién le llega el aviso de pedido nuevo
const WHATSAPP = "541137831185";
// =====================

const HOJA_PEDIDOS = "Pedidos";
const HOJA_STOCK = "Stock";
const COLUMNAS = ["Pedido", "Fecha", "Estado", "Vence", "Nombre", "Email", "Teléfono", "Entrega", "Dirección", "Productos", "Total", "Comentarios", "Detalle (no tocar)"];

function instalar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let p = ss.getSheetByName(HOJA_PEDIDOS);
  if (!p) {
    p = ss.insertSheet(HOJA_PEDIDOS);
    p.appendRow(COLUMNAS);
    p.setFrozenRows(1);
    p.getRange("1:1").setFontWeight("bold").setBackground("#ffe4f2");
    const estados = SpreadsheetApp.newDataValidation().requireValueInList(["Pendiente de pago", "Pagado", "Enviado", "Entregado", "Cancelado"]).build();
    p.getRange("C2:C").setDataValidation(estados);
  }
  let s = ss.getSheetByName(HOJA_STOCK);
  if (!s) {
    s = ss.insertSheet(HOJA_STOCK);
    s.appendRow(["id del producto (como en script.js)", "Nombre", "Stock disponible"]);
    s.appendRow(["agenda-docente", "Agenda Docente", 10]);
    s.setFrozenRows(1);
    s.getRange("1:1").setFontWeight("bold").setBackground("#ffecc7");
  }
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === "cancelarVencidos") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("cancelarVencidos").timeBased().everyHours(1).create();
}

// La página manda acá cada pedido
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const o = JSON.parse(e.postData.contents);
    if (!o || !o.id || !o.customer || !o.customer.email || !Array.isArray(o.items) || !o.items.length) {
      return json({ ok: false, error: "Pedido incompleto" });
    }

    // 1) Stock
    const faltan = revisarYDescontarStock(o.items);
    if (faltan) return json({ ok: false, error: "Sin stock suficiente de: " + faltan });

    // 2) Guardar (el total se recalcula acá, no se confía en el que manda la página)
    const total = o.items.reduce((t, it) => t + Number(it.price) * Number(it.quantity), 0);
    o.total = total;
    const vence = new Date(Date.now() + PAGO.plazoHoras * 3600 * 1000);
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_PEDIDOS).appendRow([
      o.id, new Date(), "Pendiente de pago", vence,
      o.customer.name, o.customer.email, "'" + (o.customer.phone || ""),
      o.delivery ? o.delivery.label : "", o.delivery ? o.delivery.address : "",
      o.items.map(it => it.quantity + "x " + it.name).join("\n"),
      total, o.notes || "", JSON.stringify(o.items.map(it => ({ id: it.id, quantity: it.quantity })))
    ]);

    // 3) Mail a la clienta
    MailApp.sendEmail({
      to: o.customer.email,
      subject: "¡Gracias por tu compra! Pedido " + o.id,
      htmlBody: mailClienta(o, vence),
      name: "Moksha Libretas",
      replyTo: AVISAR_A
    });

    // 4) Aviso para ustedes
    MailApp.sendEmail({
      to: AVISAR_A,
      subject: "🛒 Pedido nuevo " + o.id + " — " + plata(total),
      htmlBody: "<p><b>" + esc(o.customer.name) + "</b> (" + esc(o.customer.email) + ", " + esc(o.customer.phone) + ")</p>" +
        "<p>" + o.items.map(it => esc(it.quantity + "x " + it.name)).join("<br>") + "</p>" +
        "<p><b>Total: " + plata(total) + "</b><br>Entrega: " + esc(o.delivery ? o.delivery.label + " " + (o.delivery.address || "") : "") + "</p>" +
        (o.notes ? "<p>Comentarios: " + esc(o.notes) + "</p>" : "") +
        "<p>Vence el " + Utilities.formatDate(vence, "America/Argentina/Buenos_Aires", "dd/MM HH:mm") + " hs.</p>"
    });

    return json({ ok: true, id: o.id });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function revisarYDescontarStock(items) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_STOCK);
  if (!hoja) return null;
  const datos = hoja.getDataRange().getValues();
  const fila = {};
  for (let r = 1; r < datos.length; r++) fila[String(datos[r][0]).trim()] = r;
  const pedido = {};
  items.forEach(it => { pedido[it.id] = (pedido[it.id] || 0) + Number(it.quantity); });
  const sinStock = [];
  Object.keys(pedido).forEach(id => {
    if (fila[id] === undefined) return; // no figura → sin límite
    if (Number(datos[fila[id]][2]) < pedido[id]) sinStock.push(datos[fila[id]][1] || id);
  });
  if (sinStock.length) return sinStock.join(", ");
  Object.keys(pedido).forEach(id => {
    if (fila[id] === undefined) return;
    hoja.getRange(fila[id] + 1, 3).setValue(Number(datos[fila[id]][2]) - pedido[id]);
  });
  return null;
}

// Corre sola cada hora: cancela pedidos vencidos sin pago y devuelve el stock
function cancelarVencidos() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const p = ss.getSheetByName(HOJA_PEDIDOS);
  const stock = ss.getSheetByName(HOJA_STOCK);
  const datos = p.getDataRange().getValues();
  const ahora = new Date();
  for (let r = 1; r < datos.length; r++) {
    if (datos[r][2] !== "Pendiente de pago" || !(datos[r][3] instanceof Date) || datos[r][3] > ahora) continue;
    p.getRange(r + 1, 3).setValue("Cancelado");
    if (!stock) continue;
    let items = [];
    try { items = JSON.parse(datos[r][12]); } catch (e) {}
    const s = stock.getDataRange().getValues();
    items.forEach(it => {
      for (let k = 1; k < s.length; k++) {
        if (String(s[k][0]).trim() === it.id) { stock.getRange(k + 1, 3).setValue(Number(s[k][2]) + Number(it.quantity)); s[k][2] = Number(s[k][2]) + Number(it.quantity); }
      }
    });
  }
}

function mailClienta(o, vence) {
  const filas = o.items.map(it => "<tr><td style='padding:6px 0'>" + esc(it.name) + " x" + it.quantity + "</td><td style='padding:6px 0;text-align:right'>" + plata(it.price * it.quantity) + "</td></tr>").join("");
  const nombre = esc(String(o.customer.name).split(" ")[0]);
  const fecha = Utilities.formatDate(vence, "America/Argentina/Buenos_Aires", "dd/MM 'a las' HH:mm");
  return "<div style='font-family:Arial,sans-serif;color:#2d2d2d;max-width:520px;margin:0 auto'>" +
    "<div style='background:#ff7dab;background:linear-gradient(90deg,#ff7dab,#ffb45e);color:#fff;padding:18px 22px;border-radius:12px 12px 0 0'>" +
    "<div style='font-size:20px;font-weight:bold'>¡Gracias por tu compra! 💕</div><div>Pedido " + esc(o.id) + "</div></div>" +
    "<div style='border:1px solid #eee;border-top:none;padding:20px 22px;border-radius:0 0 12px 12px;background:#fff'>" +
    "<p>Hola " + nombre + ", tu pedido quedó reservado.</p>" +
    "<p>Tenés <b>" + PAGO.plazoHoras + " horas</b> (hasta el " + fecha + " hs) para transferir <b>" + plata(o.total) + "</b> a:</p>" +
    "<table style='width:100%;background:#fff5fa;border-radius:8px;padding:10px;font-size:14px'>" +
    "<tr><td>Alias</td><td><b>" + esc(PAGO.alias) + "</b></td></tr>" +
    "<tr><td>CBU / CVU</td><td><b>" + esc(PAGO.cbu) + "</b></td></tr>" +
    "<tr><td>Titular</td><td><b>" + esc(PAGO.titular) + "</b></td></tr>" +
    "<tr><td>Banco</td><td><b>" + esc(PAGO.banco) + "</b></td></tr></table>" +
    "<p>Cuando hagas el pago, <b>respondé este mail con el comprobante</b> (o mandalo por WhatsApp al <a href='https://wa.me/" + WHATSAPP + "'>" + WHATSAPP + "</a>) indicando el número de pedido.</p>" +
    "<table style='width:100%;font-size:14px;border-top:1px solid #eee;margin-top:10px'>" + filas +
    "<tr><td style='padding-top:8px;border-top:1px dashed #ddd'><b>Total</b></td><td style='padding-top:8px;border-top:1px dashed #ddd;text-align:right'><b>" + plata(o.total) + "</b></td></tr></table>" +
    "<p style='color:#777;font-size:13px'>Si no recibimos el pago en " + PAGO.plazoHoras + " horas, el pedido se cancela.</p>" +
    "<p>¡Gracias por elegirnos!<br>Moksha Libretas</p></div></div>";
}

function plata(n) { return "$" + Math.round(Number(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function json(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
