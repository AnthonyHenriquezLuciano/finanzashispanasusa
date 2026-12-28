/* Herramientas interactivas de Finanzas Hispanas USA. Sin dependencias. */
(function () {
  "use strict";
  var usd = new Intl.NumberFormat("es-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var usd2 = new Intl.NumberFormat("es-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var num = new Intl.NumberFormat("es-US", { maximumFractionDigits: 2 });
  function $(root, sel) { return root.querySelector(sel); }
  function $$(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function val(root, name) { var el = $(root, '[name="' + name + '"]'); var v = parseFloat(String(el.value).replace(/,/g, "")); return isFinite(v) ? Math.max(0, v) : 0; }
  function bind(root, fn) { $$(root, "input, select").forEach(function (el) { el.addEventListener("input", fn); el.addEventListener("change", fn); }); fn(); }
  function track(name) { try { if (window.gtag) window.gtag("event", "tool_use", { tool: name }); } catch (e) {} }

  var tools = {
    remesas: function (root) {
      var used = false;
      bind(root, function () {
        var amount = val(root, "monto"), metodo = $(root, '[name="metodo"]').value;
        var tax = metodo === "efectivo" ? amount * 0.01 : 0;
        var res = ["a", "b"].map(function (k) {
          var fee = val(root, "fee_" + k), rate = val(root, "rate_" + k);
          return { k: k, fee: fee, rate: rate, recibe: amount * rate, paga: amount + fee + tax };
        });
        var market = val(root, "mercado");
        res.forEach(function (r) {
          $(root, '[data-out="recibe_' + r.k + '"]').textContent = num.format(Math.round(r.recibe));
          $(root, '[data-out="paga_' + r.k + '"]').textContent = usd2.format(r.paga);
          var hidden = market > 0 && r.rate > 0 ? (market - r.rate) * amount / market : 0;
          var total = hidden + r.fee + tax;
          $(root, '[data-out="costo_' + r.k + '"]').textContent = amount > 0 ? usd2.format(total) + " (" + num.format(total / amount * 100) + " %)" : "—";
        });
        var a = res[0], b = res[1];
        var perA = a.paga ? a.recibe / a.paga : 0, perB = b.paga ? b.recibe / b.paga : 0;
        var win = perA >= perB ? a : b, lose = win === a ? b : a;
        $$(root, ".rm-col").forEach(function (c) { c.classList.toggle("is-best", c.dataset.k === win.k && amount > 0); });
        var diff = win.recibe - lose.recibe * (win.paga / (lose.paga || 1));
        var verdict = $(root, '[data-out="veredicto"]');
        if (amount <= 0 || !a.rate || !b.rate) { verdict.textContent = "Completa los datos para comparar."; return; }
        var anual = diff * 12;
        verdict.innerHTML = "Con la <b>opción " + win.k.toUpperCase() + "</b> tu familia recibe <b>" + num.format(Math.round(Math.abs(diff))) + " en moneda local</b> más por el mismo costo. Si envías cada mes, son <b>" + num.format(Math.round(Math.abs(anual))) + "</b> más al año." + (tax ? " Pagando en efectivo sumas " + usd2.format(tax) + " de impuesto: usar una cuenta bancaria elegible puede evitar ese impuesto, sujeto a las condiciones legales." : "");
        if (!used) { used = true; track("remesas"); }
      });
    },

    presupuesto: function (root) {
      bind(root, function () {
        var ingreso = val(root, "ingreso"), familia = $(root, '[name="familia"]').checked;
        var parts = familia ? [["Necesidades", .5, "nec"], ["Familia (remesas)", .2, "fam"], ["Deseos", .1, "des"], ["Ahorro y deudas", .2, "aho"]] : [["Necesidades", .5, "nec"], ["Deseos", .3, "des"], ["Ahorro y deudas", .2, "aho"]];
        var bar = $(root, ".bp-bar"), list = $(root, ".bp-list");
        bar.innerHTML = ""; list.innerHTML = "";
        parts.forEach(function (p) {
          var seg = document.createElement("span"); seg.className = "bp-seg " + p[2]; seg.style.width = (p[1] * 100) + "%"; seg.title = p[0]; bar.appendChild(seg);
          var li = document.createElement("li");
          li.innerHTML = '<span class="dot ' + p[2] + '"></span><span>' + p[0] + ' <small>' + Math.round(p[1] * 100) + ' %</small></span><b>' + usd.format(ingreso * p[1]) + '</b>';
          list.appendChild(li);
        });
        var real = val(root, "renta"), pct = ingreso > 0 ? real / ingreso : 0;
        var tip = $(root, '[data-out="tip"]');
        if (!ingreso) tip.textContent = "";
        else if (pct > .4) tip.innerHTML = "Tu renta es el <b>" + Math.round(pct * 100) + " %</b> de tu ingreso. Está por encima de lo recomendado: recorta primero en deseos para no dejar de ahorrar.";
        else if (real > 0) tip.innerHTML = "Tu renta es el <b>" + Math.round(pct * 100) + " %</b> de tu ingreso. Revisa además transporte, seguros y otros gastos esenciales.";
        else tip.textContent = "Añade tu renta para ver si encaja en el plan.";
        $(root, '[data-out="ahorro_anual"]').textContent = usd.format(ingreso * .2 * 12);
      });
    },

    credito: function (root) {
      var rows = $(root, ".uc-rows");
      function addRow(b, l) {
        var r = document.createElement("div"); r.className = "uc-row";
        r.innerHTML = '<label>Saldo<input inputmode="decimal" name="saldo" value="' + (b || "") + '" placeholder="0"></label><label>Límite<input inputmode="decimal" name="limite" value="' + (l || "") + '" placeholder="0"></label><button type="button" class="uc-del" aria-label="Quitar tarjeta">×</button>';
        rows.appendChild(r);
        $$(r, "input").forEach(function (el) { el.addEventListener("input", calc); });
        $(r, ".uc-del").addEventListener("click", function () { if (rows.children.length > 1) { r.remove(); calc(); } });
      }
      function n(el) { var v = parseFloat(String(el.value).replace(/,/g, "")); return isFinite(v) ? Math.max(0, v) : 0; }
      function calc() {
        var saldo = 0, limite = 0;
        $$(rows, ".uc-row").forEach(function (r) { saldo += n($(r, '[name="saldo"]')); limite += n($(r, '[name="limite"]')); });
        var u = limite > 0 ? saldo / limite : 0, pct = Math.min(u * 100, 100);
        var meter = $(root, ".uc-fill"); meter.style.width = pct + "%";
        var level = u < .1 ? ["Menos del 10 %", "ok"] : u < .3 ? ["Del 10 al 30 %", "ok"] : u < .5 ? ["Del 30 al 50 %", "warn"] : ["Más del 50 %", "bad"];
        meter.dataset.level = level[1];
        $(root, '[data-out="pct"]').textContent = limite ? num.format(u * 100) + " %" : "—";
        $(root, '[data-out="nivel"]').textContent = limite ? level[0] : "";
        $(root, '[data-out="nivel"]').dataset.level = level[1];
        var to30 = Math.max(0, saldo - limite * .3), to10 = Math.max(0, saldo - limite * .1);
        $(root, '[data-out="consejo"]').innerHTML = !limite ? "Añade el saldo y el límite de tus tarjetas." :
          to30 > 0 ? "Paga <b>" + usd.format(Math.ceil(to30)) + "</b> antes de la fecha de cierre del estado de cuenta para bajar al 30 %, y <b>" + usd.format(Math.ceil(to10)) + "</b> para llegar al 10 %." :
          to10 > 0 ? "Estás bajo el 30 %. Si pagas <b>" + usd.format(Math.ceil(to10)) + "</b> más antes del cierre, bajarás al 10 %; no hay aumento de puntos garantizado." :
          "Tu utilización agregada está por debajo del 10 %. Sigue pagando a tiempo; el puntaje depende de otros factores.";
      }
      $(root, ".uc-add").addEventListener("click", function () { addRow(); track("credito"); });
      addRow(450, 1000); addRow(120, 500);
      calc();
    },

    emergencia: function (root) {
      bind(root, function () {
        var gastos = val(root, "gastos"), meses = val(root, "situacion"), actual = val(root, "actual"), aporte = val(root, "aporte");
        var meta = gastos * meses, falta = Math.max(0, meta - actual), prog = meta ? Math.min(actual / meta, 1) : 0;
        $(root, '[data-out="meta"]').textContent = usd.format(meta);
        $(root, ".ef-fill").style.width = (prog * 100) + "%";
        $(root, '[data-out="prog"]').textContent = Math.round(prog * 100) + " %";
        var t = $(root, '[data-out="tiempo"]');
        if (!meta) { t.textContent = "Escribe tus gastos esenciales del mes."; return; }
        if (!falta) { t.innerHTML = "¡Ya alcanzaste tu meta! Mantén el dinero en una cuenta de ahorro asegurada y repónlo si lo usas."; return; }
        if (!aporte) { t.innerHTML = "Te faltan <b>" + usd.format(falta) + "</b>. Añade cuánto puedes ahorrar al mes para calcular la fecha."; return; }
        var m = Math.ceil(falta / aporte), d = new Date(); d.setMonth(d.getMonth() + m);
        var fecha = d.toLocaleDateString("es-US", { month: "long", year: "numeric" });
        var hito = actual < 1000 ? " Tu primer hito, <b>$1,000</b>, llega en " + Math.max(1, Math.ceil((1000 - actual) / aporte)) + " meses." : "";
        t.innerHTML = "Te faltan <b>" + usd.format(falta) + "</b>. Ahorrando " + usd.format(aporte) + " al mes llegas en <b>" + m + " meses</b> (" + fecha + ")." + hito;
      });
    },

    deudas: function (root) {
      function sim(ds, extra, order) {
        ds = ds.map(function (d) { return { n: d.n, s: d.s, r: d.r, m: d.m }; });
        var months = 0, interest = 0, done = [];
        while (ds.some(function (d) { return d.s > 0.005; }) && months < 600) {
          months++;
          var pool = extra;
          ds.forEach(function (d) { if (d.s > 0) { var i = d.s * d.r / 1200; d.s += i; interest += i; } });
          ds.forEach(function (d) { if (d.s > 0) { var p = Math.min(d.m, d.s); d.s -= p; } else pool += d.m; });
          var live = ds.filter(function (d) { return d.s > 0.005; }).sort(order);
          live.forEach(function (d) { var p = Math.min(pool, d.s); d.s -= p; pool -= p; });
          ds.forEach(function (d) { if (d.s <= 0.005 && done.indexOf(d.n) < 0) { d.s = 0; done.push(d.n); } });
        }
        return { months: months, interest: interest, done: done, stuck: months >= 600 };
      }
      function fecha(m) { var d = new Date(); d.setMonth(d.getMonth() + m); return d.toLocaleDateString("es-US", { month: "long", year: "numeric" }); }
      function plazo(m) { var a = Math.floor(m / 12), r = m % 12; return (a ? a + (a > 1 ? " años" : " año") + (r ? " y " : "") : "") + (r ? r + (r > 1 ? " meses" : " mes") : ""); }
      bind(root, function () {
        var ds = [1, 2, 3].map(function (k) { return { n: $(root, '[name="n' + k + '"]').value || "Deuda " + k, s: val(root, "s" + k), r: val(root, "r" + k), m: val(root, "m" + k) }; }).filter(function (d) { return d.s > 0; });
        var out = $(root, '[data-out="veredicto"]');
        if (!ds.length) { out.textContent = "Escribe el saldo de al menos una deuda."; return; }
        var extra = val(root, "extra");
        var av = sim(ds, extra, function (a, b) { return b.r - a.r; }), bn = sim(ds, extra, function (a, b) { return a.s - b.s; });
        [["av", av], ["bn", bn]].forEach(function (x) {
          var k = x[0], r = x[1];
          $(root, '[data-out="' + k + '_t"]').textContent = r.stuck ? "No termina" : plazo(r.months);
          $(root, '[data-out="' + k + '_i"]').innerHTML = r.stuck ? "Los pagos no cubren los intereses." : "Intereses: <b>" + usd.format(r.interest) + "</b> · libre en " + fecha(r.months);
          $(root, '[data-out="' + k + '_o"]').textContent = r.stuck ? "" : "Orden: " + r.done.join(" → ");
        });
        $$(root, ".dd-card").forEach(function (c) { c.classList.remove("win"); });
        if (av.stuck) { out.innerHTML = "Con estos pagos la deuda no baja. Sube el pago extra o pide a tu banco una tasa más baja."; return; }
        var ahorro = bn.interest - av.interest;
        $(root, '.dd-card[data-m="av"]').classList.add("win");
        var base = sim(ds, 0, function (a, b) { return b.r - a.r; });
        var msg = ahorro > 1 ? "La <b>avalancha</b> te ahorra <b>" + usd.format(ahorro) + "</b> en intereses. Si necesitas motivación rápida, la bola de nieve paga primero la deuda más pequeña." : "Con tus deudas ambos métodos cuestan casi lo mismo: elige la <b>bola de nieve</b> para ver resultados antes.";
        if (extra > 0 && !base.stuck) msg += " Tu pago extra de " + usd.format(extra) + " te ahorra <b>" + usd.format(base.interest - av.interest) + "</b> y " + (base.months - av.months) + " meses frente a pagar solo los mínimos.";
        out.innerHTML = msg;
        track("deudas");
      });
    },

    prestamo: function (root) {
      function pago(P, apr, n) { var r = apr / 1200; return r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n; }
      bind(root, function () {
        var precio = val(root, "precio"), eng = val(root, "enganche"), tax = val(root, "tax"), apr = val(root, "apr"), n = val(root, "plazo"), ing = val(root, "ingreso");
        var P = Math.max(0, precio * (1 + tax / 100) - eng), out = $(root, '[data-out="veredicto"]');
        if (!P) { out.textContent = "Escribe el precio del carro."; return; }
        var c = pago(P, apr, n), it = c * n - P;
        $(root, '[data-out="cuota"]').textContent = usd.format(c);
        $(root, '[data-out="interes"]').textContent = usd.format(it);
        $(root, '[data-out="monto"]').textContent = usd.format(P);
        var tb = $(root, '[data-out="tabla"]'), rows = "", max = 0, data = [36, 48, 60, 72, 84].map(function (m) { var q = pago(P, apr, m), i = q * m - P; max = Math.max(max, i); return [m, q, i]; });
        data.forEach(function (d) { rows += '<tr' + (d[0] === n ? ' class="on"' : "") + "><td>" + d[0] + " meses</td><td>" + usd.format(d[1]) + '</td><td><span class="pl-bar" style="width:' + (max ? d[2] / max * 100 : 0) + '%"></span>' + usd.format(d[2]) + "</td></tr>"; });
        tb.innerHTML = rows;
        var msg = "", corto = pago(P, apr, 48) * 48 - P;
        if (n > 48) msg += "A " + n + " meses pagas <b>" + usd.format(it - corto) + "</b> más de intereses que a 48 meses. ";
        if (eng < precio * 0.1) msg += "Un enganche de al menos el 10 % (" + usd.format(precio * 0.1) + ") baja la cuota y evita deber más de lo que vale el carro. ";
        if (ing) { var pct = c / ing * 100; msg += "La cuota es el <b>" + Math.round(pct) + " %</b> de tu ingreso neto" + (pct > 10 ? ": es alta; con seguro y gasolina podrías pasar del 15 % recomendado." : ": está en un rango sano. Suma el seguro y la gasolina antes de decidir."); }
        out.innerHTML = msg || "Buen plan: plazo corto y enganche sólido.";
        track("prestamo");
      });
    },

    segurosocial: function (root) {
      bind(root, function () {
        var nac = val(root, "nac"), pia = val(root, "pia"), vida = val(root, "vida"), out = $(root, '[data-out="veredicto"]');
        if (!pia || nac < 1900) { out.textContent = "Escribe tu año de nacimiento y tu beneficio estimado a edad plena (lo ves en ssa.gov)."; return; }
        var fra = nac <= 1954 ? 792 : nac >= 1960 ? 804 : 792 + 2 * (nac - 1954);
        function pct(age) { var m = fra - age * 12; if (m > 0) return 1 - (m <= 36 ? m * 5 / 900 : 0.2 + (m - 36) * 5 / 1200); return 1 + Math.min(-m, 840 - fra) * 2 / 300; }
        var rows = "", best = 0, bestAge = 62, data = [], max = 0;
        for (var a = 62; a <= 70; a++) { var c = pia * pct(a), t = Math.max(0, (vida - a) * 12) * c; data.push([a, c, t]); max = Math.max(max, t); if (t > best) { best = t; bestAge = a; } }
        data.forEach(function (d) { rows += '<tr' + (d[0] === bestAge ? ' class="on"' : "") + "><td>" + d[0] + " años</td><td>" + usd.format(d[1]) + '</td><td><span class="pl-bar" style="width:' + (max ? d[2] / max * 100 : 0) + '%"></span>' + usd.format(d[2]) + "</td></tr>"; });
        $(root, '[data-out="tabla"]').innerHTML = rows;
        $(root, '[data-out="fra"]').textContent = Math.floor(fra / 12) + (fra % 12 ? " y " + fra % 12 + " meses" : " años");
        $(root, '[data-out="c62"]').textContent = usd.format(data[0][1]);
        $(root, '[data-out="c70"]').textContent = usd.format(data[8][1]);
        var g = data[0][2] - data[8][2];
        out.innerHTML = vida <= 62 ? "Escribe una edad mayor de 62." : "Si cobras hasta los " + vida + " años, el mayor total sale pidiéndolo a los <b>" + bestAge + "</b> (" + usd.format(best) + "). " + (g > 0 ? "Pedirlo a los 62 te da " + usd.format(g) + " más que esperar a los 70." : "Esperar a los 70 te da " + usd.format(-g) + " más que pedirlo a los 62.") + " Si tu cónyuge depende de tu cheque, esperar también sube su pensión de viudez.";
        track("segurosocial");
      });
    },

    inversion: function (root) {
      function fv(ini, m, r, n) { var i = r / 1200; return i ? ini * Math.pow(1 + i, n) + m * (Math.pow(1 + i, n) - 1) / i : ini + m * n; }
      bind(root, function () {
        var ini = val(root, "inicial"), m = val(root, "mensual"), y = Math.min(60, Math.round(val(root, "anos"))), r = val(root, "rend"), fee = val(root, "fee"), out = $(root, '[data-out="veredicto"]');
        if (!y || (!ini && !m)) { out.textContent = "Escribe un aporte y el número de años."; return; }
        var net = r - fee, fin = fv(ini, m, net, y * 12), sin = fv(ini, m, r, y * 12), ap = ini + m * 12 * y;
        $(root, '[data-out="final"]').textContent = usd.format(fin);
        $(root, '[data-out="aporte"]').textContent = usd.format(ap);
        $(root, '[data-out="costo"]').textContent = usd.format(sin - fin);
        var rows = "", step = y <= 10 ? 1 : 5, max = fin, list = [];
        for (var k = step; k <= y; k += step) list.push(k);
        if (list[list.length - 1] !== y) list.push(y);
        list.forEach(function (k) { var v = fv(ini, m, net, k * 12); rows += "<tr" + (k === y ? ' class="on"' : "") + "><td>" + k + "</td><td>" + usd.format(ini + m * 12 * k) + '</td><td><span class="pl-bar" style="width:' + (max ? v / max * 100 : 0) + '%"></span>' + usd.format(v) + "</td></tr>"; });
        $(root, '[data-out="tabla"]').innerHTML = rows;
        var g = fin - ap, alt = fv(ini, m, r - 1, y * 12);
        out.innerHTML = "En " + y + " años aportas " + usd.format(ap) + " y el interés compuesto añade <b>" + usd.format(g) + "</b>." + (fee < 1 ? " Con un fondo que cobrara 1 % al año tendrías " + usd.format(fin - alt) + " menos." : " Una comisión tan alta se come buena parte de tu ganancia: compara con fondos indexados de menos de 0.2 %.") + " Es un supuesto: los rendimientos reales suben y bajan cada año.";
        track("inversion");
      });
    },

    rentarcomprar: function (root) {
      bind(root, function () {
        var renta = val(root, "renta"), sub = val(root, "subida") / 100, precio = val(root, "precio"), engP = val(root, "eng") / 100, tasa = val(root, "tasa"), ptax = val(root, "ptax") / 100, seg = val(root, "seg"), plus = val(root, "plus") / 100, out = $(root, '[data-out="veredicto"]');
        if (!renta || !precio) { out.textContent = "Escribe tu renta y el precio de la casa."; return; }
        var eng = precio * engP, cierre = precio * 0.03, P = precio - eng, r = tasa / 1200, n = 360;
        var c = r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n;
        var pmi = engP < 0.2 ? P * 0.006 / 12 : 0, mes = c + precio * ptax / 12 + seg + pmi + precio * 0.01 / 12;
        function bal(k) { return r ? P * Math.pow(1 + r, k) - c * (Math.pow(1 + r, k) - 1) / r : P - c * k; }
        function costos(y) {
          var k = y * 12, v = precio * Math.pow(1 + plus, y), own = eng + cierre + mes * k - (v - bal(k) - v * 0.06), rent = 0;
          for (var i = 0; i < y; i++) rent += renta * Math.pow(1 + sub, i) * 12;
          return [rent + 15 * k, own];
        }
        var eq = 0;
        for (var y = 1; y <= 30; y++) { var cc = costos(y); if (cc[1] < cc[0]) { eq = y; break; } }
        $(root, '[data-out="pago"]').textContent = usd.format(mes);
        $(root, '[data-out="inicial"]').textContent = usd.format(eng + cierre);
        $(root, '[data-out="equil"]').textContent = eq ? "el año " + eq : "más de 30 años";
        var rows = "";
        [1, 3, 5, 7, 10, 15].forEach(function (y) { var cc = costos(y), win = cc[1] < cc[0]; rows += "<tr" + (y === eq ? ' class="on"' : "") + "><td>" + y + "</td><td>" + (win ? "" : "<b>") + usd.format(cc[0]) + (win ? "" : "</b>") + "</td><td>" + (win ? "<b>" : "") + usd.format(cc[1]) + (win ? "</b>" : "") + "</td></tr>"; });
        $(root, '[data-out="tabla"]').innerHTML = rows;
        var dif = mes - renta;
        out.innerHTML = (eq ? "Si te quedas <b>" + eq + " años o más</b>, comprar te sale más barato con estos supuestos. Si te mudas antes, rentar gana." : "Con estos supuestos, rentar sale más barato durante 30 años.") + (dif > 0 ? " Ser dueño te costaría " + usd.format(dif) + " más al mes que la renta actual." : "") + (engP < 0.2 ? " Incluye PMI porque el enganche es menor al 20 %." : "");
        track("rentarcomprar");
      });
    },

    retiro401k: function (root) {
      bind(root, function () {
        var saldo = val(root, "saldo"), edad = val(root, "edad"), fed = val(root, "fed") / 100, est = val(root, "est") / 100, rend = val(root, "rend") / 100, ret = val(root, "ret"), out = $(root, '[data-out="veredicto"]');
        if (!saldo || !edad) { out.textContent = "Escribe el saldo de tu 401(k) y tu edad."; return; }
        var multa = edad >= 55 ? 0 : saldo * 0.10, retencion = saldo * 0.20, impF = saldo * fed, impE = saldo * est;
        var costo = impF + impE + multa, neto = saldo - costo, anos = Math.max(0, ret - edad), futuro = saldo * Math.pow(1 + rend, anos), saldoIRS = impF + multa - retencion;
        $(root, '[data-out="costo"]').textContent = usd.format(costo);
        $(root, '[data-out="neto"]').textContent = usd.format(neto);
        $(root, '[data-out="futuro"]').textContent = usd.format(futuro);
        var filas = [["Retención obligatoria del 20 %", retencion], ["Cheque que recibes", saldo - retencion], ["Impuesto federal", impF], ["Multa del 10 %", multa], ["Impuesto estatal", impE], ["<b>Costo total</b>", costo], ["<b>Te queda</b>", neto]];
        $(root, '[data-out="tabla"]').innerHTML = filas.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + usd.format(r[1]) + "</td></tr>"; }).join("");
        out.innerHTML = "Cobrarlo te cuesta <b>" + Math.round(costo / saldo * 100) + " %</b> del saldo. " + (saldoIRS > 0 ? "La retención no alcanza: en tu declaración deberías unos " + usd.format(saldoIRS) + " más al IRS, además del estado. " : "La retención cubre el impuesto federal; la diferencia volvería en tu reembolso. ") + (edad >= 55 ? "Calculado sin multa por la regla de los 55: aplica solo si dejaste el empleo en el año en que cumples 55 o después. " : "") + (anos ? "Movido a una IRA con " + Math.round(rend * 1000) / 10 + " % al año, podría valer " + usd.format(futuro) + " en " + anos + " años (supuesto, no garantía)." : "");
        track("retiro401k");
      });
    },

    gastosmedicos: function (root) {
      bind(root, function () {
        var fac = val(root, "factura"), ded = val(root, "deducible"), yd = val(root, "yadeduc"), co = val(root, "coaseguro") / 100, mx = val(root, "maximo"), ym = val(root, "yamax"), out = $(root, '[data-out="veredicto"]');
        if (!fac) { out.textContent = "Escribe el monto de la factura."; return; }
        var dedPend = Math.max(0, ded - yd), parteDed = Math.min(fac, dedPend), parteCo = (fac - parteDed) * co, sinTope = parteDed + parteCo;
        var restante = mx ? Math.max(0, mx - ym) : Infinity, tu = Math.min(sinTope, restante), seguro = fac - tu, falta = mx ? Math.max(0, restante - tu) : 0;
        $(root, '[data-out="tu"]').textContent = usd.format(tu);
        $(root, '[data-out="seguro"]').textContent = usd.format(seguro);
        $(root, '[data-out="falta"]').textContent = mx ? usd.format(falta) : "—";
        var filas = [["Deducible que te faltaba", parteDed], ["Coaseguro sobre el resto", parteCo], ["Total sin tope", sinTope], ["<b>Tu parte con el tope del máximo</b>", tu]];
        $(root, '[data-out="tabla"]').innerHTML = filas.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + usd.format(r[1]) + "</td></tr>"; }).join("");
        out.innerHTML = (sinTope > tu ? "El máximo de bolsillo te protege: sin él pagarías " + usd.format(sinTope) + ". " : "") + (falta === 0 && mx ? "Con esta factura llegas al máximo del año: los demás servicios cubiertos dentro de la red te costarían $0 hasta que se reinicie el plan. " : "") + "Calculado sobre el monto permitido por tu seguro y servicios dentro de la red; los copagos y la prima van aparte.";
        track("gastosmedicos");
      });
    },

    bono: function (root) {
      bind(root, function () {
        var b = val(root, "bono"), tramo = val(root, "tramo") / 100, est = val(root, "est") / 100, k = Math.min(Math.max(0, val(root, "k401")), b), out = $(root, '[data-out="veredicto"]');
        if (!b) { out.textContent = "Escribe el monto bruto de tu bono."; return; }
        var gravable = b - k, fed = gravable * 0.22, ss = b * 0.062, med = b * 0.0145, ie = gravable * est, ret = fed + ss + med + ie, neto = b - k - ret, ajuste = fed - gravable * tramo;
        $(root, '[data-out="neto"]').textContent = usd.format(neto);
        $(root, '[data-out="ret"]').textContent = usd.format(ret);
        $(root, '[data-out="ajuste"]').textContent = (ajuste >= 0 ? "+" : "−") + usd.format(Math.abs(ajuste));
        var filas = [["Bono bruto", b], ["Al 401(k)", k], ["Federal (22 % fijo)", fed], ["Seguro Social (6.2 %)", ss], ["Medicare (1.45 %)", med], ["Estatal", ie], ["<b>Te llega</b>", neto]];
        $(root, '[data-out="tabla"]').innerHTML = filas.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + usd.format(r[1]) + "</td></tr>"; }).join("");
        out.innerHTML = (ajuste > 0.5 ? "Con tu tramo del " + Math.round(tramo * 100) + " %, te retuvieron <b>" + usd.format(ajuste) + "</b> de más de impuesto federal: vuelven en tu reembolso. " : ajuste < -0.5 ? "Tu tramo es mayor que el 22 %: al declarar deberías unos <b>" + usd.format(-ajuste) + "</b> más por este bono. " : "La retención del 22 % coincide con tu tramo: no hay ajuste federal. ") + (k ? "Además, " + usd.format(k) + " quedan ahorrados en tu 401(k). " : "") + "Supone el método de tasa fija; si tu empresa suma el bono al cheque normal, la retención de ese pago puede ser mayor.";
        track("bono");
      });
    },

    leasing: function (root) {
      bind(root, function () {
        var precio = val(root, "precio"), ini = val(root, "inicial"), res = precio * val(root, "residual") / 100, mf = val(root, "mf"), m = val(root, "meses"), cargos = val(root, "cargos"), r = val(root, "tasa") / 1200, n = val(root, "plazo"), out = $(root, '[data-out="veredicto"]');
        if (!precio || !m || !n || ini >= precio) { out.textContent = "Escribe el precio del carro, un pago inicial menor que el precio y los plazos."; return; }
        if (mf >= 0.05) mf = mf / 2400;
        var cap = precio - ini, pl = (cap - res) / m + (cap + res) * mf, costoL = pl * m + ini + cargos;
        var pp = r ? cap * r / (1 - Math.pow(1 + r, -n)) : cap / n, k = Math.min(m, n);
        var saldo = r ? cap * Math.pow(1 + r, k) - pp * (Math.pow(1 + r, k) - 1) / r : cap - pp * k;
        saldo = Math.max(0, saldo);
        var pagado = pp * k + ini, capital = res - saldo, costoP = pagado - capital, dif = costoL - costoP;
        $(root, '[data-out="pl"]').textContent = usd.format(pl);
        $(root, '[data-out="pp"]').textContent = usd.format(pp);
        $(root, '[data-out="dif"]').textContent = usd.format(Math.abs(dif));
        var filas = [["Leasing: total pagado", costoL], ["Préstamo: total pagado", pagado], ["Préstamo: lo que aún debes", saldo], ["Préstamo: valor estimado del carro", res], ["<b>Costo neto del préstamo</b>", costoP], ["<b>Costo del leasing</b>", costoL]];
        $(root, '[data-out="tabla"]').innerHTML = filas.map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + usd.format(x[1]) + "</td></tr>"; }).join("");
        out.innerHTML = "El money factor equivale a una tasa de <b>" + (Math.round(mf * 24000) / 10) + " %</b> anual. " + (Math.abs(dif) < 300 ? "En " + m + " meses las dos opciones cuestan casi lo mismo; " : dif > 0 ? "En " + m + " meses el préstamo sale <b>" + usd.format(dif) + "</b> más barato; " : "En " + m + " meses el leasing sale <b>" + usd.format(-dif) + "</b> más barato; ") + "el leasing te ahorra " + usd.format(Math.max(0, pp - pl)) + " al mes en pago. Si te quedas el carro más tiempo, el préstamo suele ganar. No incluye impuestos, millas de más ni desgaste.";
        track("leasing");
      });
    },

    tarifa: function (root) {
      bind(root, function () {
        var meta = val(root, "meta"), gastos = val(root, "gastos"), salud = val(root, "salud"), horas = val(root, "semanas") * val(root, "horas"), est = val(root, "est") / 100, out = $(root, '[data-out="veredicto"]');
        if (!meta || !horas) { out.textContent = "Escribe cuánto quieres ganar limpio y las horas que cobras."; return; }
        var fed = function (x) { x = Math.max(0, x); return 0.10 * Math.min(x, 12400) + 0.12 * Math.max(0, Math.min(x, 50400) - 12400) + 0.22 * Math.max(0, Math.min(x, 105700) - 50400) + 0.24 * Math.max(0, x - 105700); };
        var calc = function (g) {
          var gan = g - gastos, se = Math.max(0, gan) * 0.9235 * 0.153, agi = gan - se / 2 - salud, ti0 = agi - 16100;
          var qbi = Math.max(0, Math.min(0.2 * agi, 0.2 * Math.max(0, ti0))), it = fed(ti0 - qbi), ie = Math.max(0, agi) * est;
          return { gan: gan, se: se, it: it, ie: ie, neto: gan - se - it - ie - salud };
        };
        var lo = 0, hi = (meta + gastos + salud) * 3;
        for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (calc(m).neto < meta) lo = m; else hi = m; }
        var r = calc(hi), hora = hi / horas;
        $(root, '[data-out="hora"]').textContent = usd.format(hora);
        $(root, '[data-out="anual"]').textContent = usd.format(hi);
        $(root, '[data-out="imp"]').textContent = usd.format(r.se + r.it + r.ie);
        var filas = [["Facturación anual", hi], ["Gastos del negocio", gastos], ["Impuesto de autoempleo", r.se], ["Impuesto federal sobre la renta", r.it], ["Impuesto estatal", r.ie], ["Seguro médico", salud], ["<b>Te queda</b>", r.neto]];
        $(root, '[data-out="tabla"]').innerHTML = filas.map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + usd.format(x[1]) + "</td></tr>"; }).join("");
        out.innerHTML = "Con " + Math.round(horas).toLocaleString("en-US") + " horas cobradas al año necesitas cobrar <b>" + usd.format(Math.ceil(hora)) + " la hora</b>. Un empleado que gana " + usd.format(meta) + " cobra unos " + usd.format(meta / 2080) + " la hora en 2,080 horas: la diferencia son tus impuestos, gastos, seguro y horas sin cobrar. Supone declaración de soltero con la deducción estándar de 2026; no incluye créditos ni ahorro para el retiro.";
        track("tarifa");
      });
    },

    guarderia: function (root) {
      bind(root, function () {
        var joint = val(root, "estado") === 1, agi = val(root, "agi"), tope = val(root, "hijos") >= 2 ? 6000 : 3000, costo = val(root, "costo");
        var tramo = val(root, "tramo") / 100, est = val(root, "est") / 100, fsaMax = Math.min(val(root, "fsa"), 7500), out = $(root, '[data-out="veredicto"]');
        if (!costo) { out.textContent = "Escribe cuánto pagas de guardería o cuidado al año."; return; }
        var pct = 50 - Math.ceil(Math.max(0, agi - 15000) / 2000); pct = Math.max(35, pct);
        var lim = joint ? 150000 : 75000, paso = joint ? 4000 : 2000;
        if (agi > lim) pct = Math.max(20, 35 - Math.ceil((agi - lim) / paso));
        var tasaFsa = tramo + 0.0765 + est;
        var conCredito = pct / 100 * Math.min(costo, tope);
        var f = Math.min(costo, fsaMax), restante = Math.max(0, Math.min(costo - f, tope - f));
        var ahorroFsa = f * tasaFsa, credResto = pct / 100 * restante, conFsa = ahorroFsa + credResto;
        $(root, '[data-out="cred"]').textContent = usd.format(conCredito);
        $(root, '[data-out="fsa"]').textContent = fsaMax ? usd.format(conFsa) : "No disponible";
        $(root, '[data-out="pct"]').textContent = pct + " %";
        var filas = [["Gastos que cuentan para el crédito", Math.min(costo, tope)], ["Crédito sin FSA", conCredito]];
        if (fsaMax) filas.push(["Dinero en la FSA", f], ["Ahorro de impuestos por la FSA", ahorroFsa], ["Crédito sobre lo que queda", credResto]);
        $(root, '[data-out="tabla"]').innerHTML = filas.map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + usd.format(x[1]) + "</td></tr>"; }).join("");
        var msg;
        if (!fsaMax) msg = "Sin FSA, el crédito te ahorra <b>" + usd.format(conCredito) + "</b> al año. ";
        else if (conCredito >= conFsa) msg = "Te conviene más <b>el crédito</b>: ahorras " + usd.format(conCredito) + " frente a " + usd.format(conFsa) + " con la FSA. ";
        else msg = "Te conviene más <b>la FSA</b>: ahorras " + usd.format(conFsa) + " frente a " + usd.format(conCredito) + " solo con el crédito. ";
        msg += "El crédito no es reembolsable: solo se aprovecha si tu impuesto federal, después de otros créditos como el de hijos, es al menos ese monto. Usa las reglas de 2026; no incluye el impuesto estatal sobre el crédito.";
        out.innerHTML = msg;
        track("guarderia");
      });
    },

    hipoteca: function (root) {
      bind(root, function () {
        var ing = val(root, "ingreso"), deu = val(root, "deudas"), eng = val(root, "enganche"), tasa = val(root, "tasa"), n = val(root, "plazo") * 12, dti = val(root, "tipo") / 100, tax = val(root, "tax") / 100;
        var out = $(root, '[data-out="veredicto"]');
        var maxPay = Math.min(ing * dti - deu, ing * 0.31);
        if (!ing || maxPay <= 0) { out.textContent = !ing ? "Escribe tu ingreso bruto mensual." : "Tus deudas actuales ya ocupan todo el margen: págalas primero para poder calificar."; ["precio", "pago", "prestamo", "pi", "tx", "dt"].forEach(function (k) { $(root, '[data-out="' + k + '"]').textContent = "—"; }); return; }
        var r = tasa / 1200, f = r ? r / (1 - Math.pow(1 + r, -n)) : 1 / n;
        var precio = (maxPay + eng * f) / (f + tax / 12);
        if (precio < eng) precio = eng;
        var loan = Math.max(0, precio - eng), pi = loan * f, tx = precio * tax / 12, total = pi + tx;
        $(root, '[data-out="precio"]').textContent = usd.format(precio);
        $(root, '[data-out="pago"]').textContent = usd.format(total);
        $(root, '[data-out="prestamo"]').textContent = usd.format(loan);
        $(root, '[data-out="pi"]').textContent = usd.format(pi);
        $(root, '[data-out="tx"]').textContent = usd.format(tx);
        $(root, '[data-out="dt"]').textContent = usd.format(deu);
        var w = function (x) { return Math.max(0, Math.min(100, x / ing * 100)) + "%"; };
        $(root, ".hp-bar .hp-pi").style.width = w(pi); $(root, ".hp-bar .hp-tx").style.width = w(tx); $(root, ".hp-bar .hp-dt").style.width = w(deu);
        var pct = eng / precio * 100, msg = "Con estos datos, tu pago de vivienda sería el <b>" + Math.round(total / ing * 100) + " %</b> de tu ingreso bruto y tus deudas totales el <b>" + Math.round((total + deu) / ing * 100) + " %</b>. ";
        msg += pct < 3.5 ? "Tu enganche es menor del 3.5 % que pide FHA para este precio: ahorra un poco más o busca programas de ayuda para el pago inicial. " : pct < 20 ? "Con menos del 20 % de enganche pagarás seguro hipotecario (PMI o MIP), que no está incluido aquí. " : "Con 20 % o más de enganche evitas el seguro hipotecario en un préstamo convencional. ";
        msg += "Recuerda guardar dinero para costos de cierre (2 % a 5 %) y reparaciones.";
        out.innerHTML = msg;
        track("hipoteca");
      });
    },

    quiz: function (root) {
      var qs = $$(root, ".qz-q"), i = 0, score = 0, weak = [];
      var bar = $(root, ".qz-fill"), step = $(root, '[data-out="paso"]');
      function show() {
        qs.forEach(function (q, k) { q.hidden = k !== i; });
        bar.style.width = (i / qs.length * 100) + "%";
        step.textContent = "Pregunta " + (i + 1) + " de " + qs.length;
      }
      qs.forEach(function (q) {
        $$(q, "button").forEach(function (b) {
          b.addEventListener("click", function () {
            var pts = +b.dataset.pts; score += pts;
            if (pts < 2) weak.push(q.dataset.tema);
            if (i === 0) track("quiz");
            i++;
            if (i < qs.length) show(); else finish();
          });
        });
      });
      var guides = { credito: ["Construye tu crédito", "/como-construir-credito-en-estados-unidos-desde-cero/"], banco: ["Abre tu cuenta bancaria", "/como-abrir-una-cuenta-bancaria-en-estados-unidos-sin-seguro-social/"], emergencia: ["Arma tu fondo de emergencia", "/fondo-de-emergencia-cuanto-ahorrar-y-donde-guardarlo/"], presupuesto: ["Haz tu presupuesto", "/como-hacer-un-presupuesto-mensual-regla-50-30-20/"], remesas: ["Envía dinero pagando menos", "/como-enviar-dinero-a-latinoamerica-mas-barato/"], impuestos: ["Pon en orden tus impuestos", "/itin-vs-ssn-diferencias-y-como-solicitar-el-itin/"], deudas: ["Sal de deudas con un plan", "/como-salir-de-deudas-de-tarjetas-de-credito/"] };
      function finish() {
        qs.forEach(function (q) { q.hidden = true; });
        bar.style.width = "100%"; step.textContent = "Resultado";
        var pct = Math.round(score / (qs.length * 2) * 100);
        var res = $(root, ".qz-res"); res.hidden = false;
        $(root, '[data-out="score"]').textContent = pct;
        $(root, '[data-out="label"]').textContent = pct >= 80 ? "Finanzas sólidas" : pct >= 50 ? "Vas por buen camino" : "Hay que poner orden";
        res.dataset.level = pct >= 80 ? "ok" : pct >= 50 ? "warn" : "bad";
        var ul = $(root, ".qz-recs"); ul.innerHTML = "";
        var seen = {};
        (weak.length ? weak : ["emergencia", "credito"]).forEach(function (t) {
          if (seen[t] || !guides[t]) return; seen[t] = 1;
          var li = document.createElement("li"); li.innerHTML = '<a href="' + guides[t][1] + '">' + guides[t][0] + " →</a>"; ul.appendChild(li);
        });
      }
      $(root, ".qz-again").addEventListener("click", function () { i = 0; score = 0; weak = []; $(root, ".qz-res").hidden = true; show(); });
      show();
    }
  };

  $$(document, "[data-tool]").forEach(function (el) { var f = tools[el.dataset.tool]; if (f) f(el); });

  /* Índice, barra de lectura y copiar enlace en artículos */
  var art = document.querySelector(".post .prose"), toc = document.querySelector(".toc ol");
  if (art && toc) {
    var hs = $$(art, "h2");
    if (hs.length < 3) { document.querySelector(".toc").hidden = true; }
    hs.forEach(function (h) { var li = document.createElement("li"); li.innerHTML = '<a href="#' + h.id + '">' + h.textContent + "</a>"; toc.appendChild(li); });
    if ("IntersectionObserver" in window) {
      var links = $$(toc, "a");
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "0px 0px -70% 0px" });
      hs.forEach(function (h) { io.observe(h); });
    }
  }
  var pb = document.querySelector(".progress span");
  if (pb) { var upd = function () { var h = document.documentElement, max = h.scrollHeight - h.clientHeight; pb.style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + "%"; }; window.addEventListener("scroll", upd, { passive: true }); upd(); }

  /* Buscador de la portada */
  var sb = document.querySelector("[data-search]");
  if (sb) {
    var input = $(sb, "input"), out = $(sb, ".sr"), data = null;
    var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    input.addEventListener("focus", function () { if (!data) fetch("/search.json").then(function (r) { return r.json(); }).then(function (d) { data = d; run(); }).catch(function () {}); });
    var run = function () {
      var q = norm(input.value.trim()); out.innerHTML = "";
      if (!q || !data) { out.hidden = true; return; }
      var terms = q.split(/\s+/);
      var hits = data.filter(function (p) { var t = norm(p.title + " " + p.description + " " + p.category + " " + p.keywords); return terms.every(function (w) { return t.indexOf(w) > -1; }); }).slice(0, 6);
      out.hidden = false;
      out.innerHTML = hits.length ? hits.map(function (p) { return '<li><a href="' + p.url + '"><small>' + p.category + "</small>" + p.title + "</a></li>"; }).join("") : '<li class="none">No hay resultados todavía. Prueba con "crédito", "ITIN" o "remesas".</li>';
    };
    input.addEventListener("input", run);
  }
})();
