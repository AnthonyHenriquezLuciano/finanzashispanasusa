---
title: "Metodología de nuestras calculadoras financieras"
description: "Fórmulas, supuestos, pruebas numéricas y límites de las herramientas gratuitas de remesas, crédito, deudas, presupuesto, ahorro y préstamos."
permalink: /metodologia-calculadoras/
---
En Finanzas Hispanas USA preferimos mostrar **qué calcula realmente una herramienta** antes que ofrecer un «resultado perfecto». Esta página documenta los métodos de las calculadoras del sitio, para que puedas comprobarlos con papel, Excel o una hoja de cálculo.

**Importante:** todas las calculadoras ofrecen estimaciones educativas. No consultan tu información en agencias de crédito, no acceden a cotizaciones bancarias en tiempo real, no predicen aprobación de préstamos y no sustituyen contratos o regulaciones.

## 1. Utilización de tarjetas de crédito

**Fórmula:** suma de los saldos de tarjetas ÷ suma de sus límites × 100. Si dos tarjetas tienen saldos de $450 y $120, y límites de $1,000 y $500:

| Variable | Ejemplo |
|---|---:|
| Saldo conjunto | $570 |
| Límite conjunto | $1,500 |
| Utilización total | **38 %** |

La calculadora muestra cuánto tendrías que reducir el saldo para llegar a porcentajes de referencia, sin predecir cambios del puntaje. En el ejemplo: para llegar a 30 %, el saldo total objetivo sería $450 y el pago orientativo, **$120**. Para llegar a 10 %, sería $150 y el pago, **$420**.

**Límite del método:** no todas las deudas cuentan igual; el puntaje puede evaluar la utilización **por tarjeta** y otros factores además del agregado. La fecha de reporte es distinta de la de vencimiento. [Abrir calculadora de crédito](/herramientas/calculadora-utilizacion-credito/). Ver [CFPB sobre puntuaciones](https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/).

## 2. Remesas

La calculadora estima cuánto se entrega en moneda de destino y cuánto gastas en dólares según las entradas que introduzcas.

- **Recibe:** dólares que se cambian × tipo de cambio del proveedor.
- **Desembolso:** monto enviado + comisión adicional + impuesto que corresponda según la modalidad.
- **Rendimiento neto comparable:** moneda entregada ÷ desembolso total.

Con **$300**, tasa de **58.30** y **$3** de comisión, se reciben **17,490** unidades y se desembolsan **$303** bajo estos supuestos. El rendimiento es 17,490 ÷ 303 ≈ **57.72 unidades por dólar gastado**.

El «costo de cambio» adicional que muestra la herramienta depende de una tasa de referencia **introducida manualmente**. No incluye promociones no especificadas, retenciones en destino ni cargos ocultos. La comparación anual supone repetir exactamente la misma operación **12 veces**, lo que no representa una predicción de tasas futuras. [Abrir calculadora de remesas](/herramientas/calculadora-remesas/).

Fuentes para revisar derechos y excepciones: [CFPB, transferencias de remesas](https://www.consumerfinance.gov/ask-cfpb/what-is-a-remittance-transfer-and-what-are-my-rights-en-1161/).

## 3. Presupuesto 50/30/20

**Fórmula por categoría:** ingreso mensual **neto** × porcentaje. Si recibes $2,400 después de impuestos:

| Uso | Porcentaje | Importe |
|---|---:|---:|
| Necesidades | 50 % | $1,200 |
| Deseos | 30 % | $720 |
| Ahorro/deuda adicional | 20 % | $480 |

Cuando activas la opción de remesas familiares, la herramienta usa un modelo de referencia de 50 % necesidades, 20 % remesas, 10 % deseos y 20 % ahorro. No es una distribución prescrita para todos los hogares; si el alquiler ocupa más, debes adaptar los porcentajes y mantener el total en 100 %.

La proyección de ahorro anual multiplica la cantidad por 12: no incluye intereses ni meses en que no puedas aportar. [Abrir calculadora de presupuesto](/herramientas/calculadora-presupuesto-50-30-20/).

## 4. Fondo de emergencia

**Meta:** gastos esenciales mensuales × meses de cobertura elegidos. **Pendiente:** máximo entre 0 y meta menos ahorro disponible. **Meses estimados:** redondear hacia arriba el dinero pendiente ÷ aporte mensual.

Ejemplo: gastos $1,800, meta de 3 meses = **$5,400**. Si tienes $900 y ahorras $300 mensuales, quedan $4,500 y necesitarías **15 meses**, sin intereses ni retiros. El mes final se estima a partir de la fecha del dispositivo.

La cifra no incluye inflación, variaciones de gastos o interrupciones de aportes. [Abrir fondo de emergencia](/herramientas/calculadora-fondo-de-emergencia/).

## 5. Calculadora de deudas

Para cada deuda se simula mensualmente: **saldo nuevo = saldo anterior + interés estimado − pagos**. El interés aproximado de cada mes se calcula como saldo × APR ÷ 12.

Se comparan dos órdenes para asignar el pago adicional:
- **Avalancha:** prioriza el saldo con APR mayor.
- **Bola de nieve:** prioriza el saldo pendiente más pequeño.

El simulador asume pagos mensuales constantes y una tasa APR que no cambia. No añade cargos por atraso, compras nuevas, impuestos, intereses diarios, promociones que vencen ni penalizaciones. Si el pago no permite extinguir la deuda dentro del horizonte del simulador, se advierte que el plan no finaliza. [Abrir calculadora de deudas](/herramientas/calculadora-salir-de-deudas/).

## 6. Préstamo de automóvil

Se emplea la fórmula usual de **cuota fija para préstamo amortizable**:

**Cuota = P × r ÷ [1 − (1 + r) elevado a −n]**

donde **P** es el principal financiado, **r** es la tasa mensual APR ÷ 1,200 y **n** el número de mensualidades. Si la tasa es 0 %, la cuota es P ÷ n.

La calculadora permite incorporar impuesto sobre ventas al precio y restar el enganche. El interés total estimado es cuota × número de meses − principal. **No incluye** automáticamente cargos de registro, seguro, mantenimiento ni comisiones de originación. [Abrir calculadora de auto](/herramientas/calculadora-prestamo-de-auto/).

## 7. ¿Cuánta casa puedo pagar?

La herramienta usa una restricción educativa sobre la deuda mensual: toma el menor valor entre un porcentaje DTI elegido del ingreso bruto menos otras deudas y un límite orientativo de vivienda de 31 % del ingreso bruto. Después estima un precio que permite ese pago bajo una tasa y un porcentaje de impuestos/seguros.

No es una aprobación hipotecaria. **No incorpora automáticamente** PMI/MIP, HOA, reparaciones, otras condiciones de underwriting ni costos de cierre. Tampoco es una cotización de tasa vigente. Nunca asumas que el banco prestará el importe estimado. [Abrir calculadora de vivienda](/herramientas/calculadora-cuanta-casa-puedo-pagar/). Fuente: [CFPB, préstamos hipotecarios](https://www.consumerfinance.gov/owning-a-home/).

## 8. Test de salud financiera

El cuestionario evalúa **ocho hábitos** con puntuaciones educativas de 0, 1 o 2, luego convierte la suma a una escala de 0–100. Por ejemplo, 12 puntos de un máximo de 16 dan **75/100**. Las sugerencias provienen de las respuestas con puntuación baja.

**No es** un score bancario, una evaluación clínica, una puntuación FICO ni una predicción de solvencia. No requiere registro y no necesitas compartir números de cuenta. [Abrir test](/herramientas/test-salud-financiera/).

## 9. Seguro Social: edad para pedirlo

Con el año de nacimiento se fija la edad plena (66 para nacidos hasta 1954, dos meses más por año entre 1955 y 1959, y 67 desde 1960). El beneficio baja 5/9 de 1 % por mes en los primeros 36 meses de adelanto y 5/12 de 1 % en los siguientes, y sube 2/3 de 1 % por mes de espera hasta los 70. Ejemplo: con $1,600 a los 67, el cheque a los 62 es $1,120 (70 %) y a los 70 es $1,984 (124 %). El total es cheque × 12 × (edad final − edad al pedirlo).

**No incluye** ajustes por costo de vida, impuestos sobre el beneficio, el límite de ingresos si trabajas antes de la edad plena ni beneficios de cónyuge o viudez. [Abrir calculadora del Seguro Social](/herramientas/calculadora-seguro-social/). Fuente: [Administración del Seguro Social](https://www.ssa.gov/espanol/).

## 10. Interés compuesto

El valor futuro se calcula mes a mes: monto inicial × (1 + i)^n + aporte × ((1 + i)^n − 1) ÷ i, donde i es (rendimiento − comisión) ÷ 12 y n el número de meses. Ejemplo: $100 al mes durante 30 años con 7 % y comisión de 0.05 % dan unos $120,800; con 1 % de comisión, unos $100,452. El costo de la comisión es la diferencia frente al mismo cálculo sin comisión.

**No incluye** impuestos, inflación ni la variación real de los mercados: el rendimiento es un supuesto constante y los resultados reales pueden ser mucho mayores o menores. [Abrir calculadora de interés compuesto](/herramientas/calculadora-interes-compuesto/). Fuente: [Investor.gov, de la SEC](https://www.investor.gov/).

## 11. ¿Rentar o comprar?

El costo de rentar suma la renta de cada año, con el aumento anual elegido, más $15 al mes de seguro de inquilino. El costo neto de comprar suma el enganche, un 3 % de costos de cierre y el pago mensual completo (capital e intereses a 30 años, impuesto a la propiedad, seguro, PMI de 0.6 % anual si el enganche es menor al 20 % y mantenimiento de 1 % anual), y le resta lo que recuperarías al vender: el valor de la casa con la plusvalía elegida, menos el saldo del préstamo y un 6 % de costos de venta. Ejemplo: con renta de $1,900 y una casa de $320,000 con 5 % de enganche al 6.5 %, rentar gana a 5 años ($121,948 frente a $128,477) y comprar gana a 7 ($164,332 frente a $175,964).

**No incluye** el rendimiento que tendría el inquilino si invirtiera el enganche, deducciones de impuestos, cuotas de HOA ni cambios de tasa. La plusvalía es un supuesto. [Abrir calculadora rentar o comprar](/herramientas/calculadora-rentar-o-comprar/). Fuente: [CFPB, comprar una vivienda](https://www.consumerfinance.gov/owning-a-home/).

## 12. ¿Cobrar o mover tu 401(k)?

El costo de cobrarlo suma el impuesto federal (saldo × tu tramo), el impuesto estatal (saldo × tu tasa) y la multa del 10 % si tienes menos de 55 años. La retención es el 20 % del saldo; si es menor que el impuesto federal más la multa, la diferencia se debe al presentar la declaración. El valor al retiro es saldo × (1 + rendimiento)^años. Ejemplo: $18,000 a los 34 años, tramo de 12 % y estado de 5 %: costo de $4,860, te quedan $13,140 y, movido a una IRA con 7 % hasta los 65, podría valer unos $146,612.

**No incluye** el cambio de tramo por sumar el retiro a tu ingreso, otras excepciones a la multa ni las reglas propias del dinero Roth. La regla de los 55 se aplica de forma simplificada a cualquier edad de 55 o más. [Abrir calculadora cobrar o mover tu 401(k)](/herramientas/calculadora-cobrar-o-mover-401k/). Fuente: [IRS, tema 413](https://www.irs.gov/taxtopics/tc413).

## 13. Gastos médicos con seguro

Primero se cobra el deducible pendiente (deducible anual menos lo ya pagado), hasta el monto de la factura. Al resto se le aplica el coaseguro. La suma se limita a lo que falta para el máximo de bolsillo (máximo menos lo ya pagado). Ejemplo: factura de $12,000, deducible de $2,000, coaseguro de 20 % y máximo de $6,000, sin pagos previos: pagas $4,000 y el seguro $8,000. Con una factura de $40,000 la cuenta daría $9,600, pero el tope la deja en $6,000.

**No incluye** copagos, prima, servicios fuera de la red, servicios no cubiertos ni deducibles por familia. Usa el monto permitido que aparece en la explicación de beneficios (EOB), no el precio facturado. [Abrir calculadora de gastos médicos](/herramientas/calculadora-gastos-medicos-seguro/). Fuente: [HealthCare.gov, glosario](https://www.healthcare.gov/es/glossary/).

## 14. Bono de fin de año

La retención federal es el 22 % del bono menos lo que mandes al 401(k). Seguro Social (6.2 %) y Medicare (1.45 %) se cobran sobre el bono completo, aunque una parte vaya al 401(k). El impuesto estatal se aplica a la parte gravable con la tasa que escribas. El ajuste al declarar es la retención federal menos (parte gravable × tu tramo real): positivo vuelve en el reembolso, negativo se debe. Ejemplo: bono de $2,000 en el tramo de 12 %, sin impuesto estatal ni 401(k): te llegan $1,407 y recuperas $200 al declarar. Si mandas $1,000 al 401(k), te llegan $627.

**No incluye** el método agregado, el tope anual del Seguro Social, el 0.9 % adicional de Medicare ni la tasa del 37 % para bonos de más de $1 millón. Supone que todo el bono cae en un mismo tramo. [Abrir calculadora de bono](/herramientas/calculadora-bono-de-fin-de-ano/). Fuente: [IRS, Publicación 15](https://www.irs.gov/publications/p15).

## 15. Leasing o préstamo de carro

Pago del leasing = (precio − inicial − residual) ÷ meses + (precio − inicial + residual) × money factor. Si escribes una tasa en lugar del money factor (por ejemplo 6), se divide entre 2,400. Costo del leasing = pagos + inicial + cargos de apertura y devolución. El préstamo financia precio − inicial con pago fijo; al terminar el plazo del leasing se calcula el saldo pendiente, y el costo neto es lo pagado más el inicial, menos el capital (valor residual − saldo). Ejemplo: carro de $32,000, inicial de $2,000, residual de 58 %, money factor de 0.0025 a 36 meses y $1,090 de cargos: pago de $439.18 y costo de $18,900.40. Préstamo al 7 % a 60 meses: pago de $594.04 y costo neto de unos $18,093 a los 36 meses.

**No incluye** impuestos sobre la venta o el pago, millas de más, desgaste, seguro ni mantenimiento. Supone que el carro valdrá el residual al final. [Abrir calculadora leasing o préstamo](/herramientas/calculadora-leasing-o-prestamo-carro/). Fuente: [Regulación M, arrendamientos al consumidor](https://www.ecfr.gov/current/title-12/chapter-X/part-1013).

## 16. Tarifa por hora para independientes

Busca, por aproximaciones sucesivas, la facturación anual que deja la meta neta. Para cada facturación: ganancia = facturación − gastos; impuesto de autoempleo = ganancia × 92.35 % × 15.3 %; ingreso ajustado = ganancia − mitad del impuesto de autoempleo − seguro médico; ingreso gravable = ingreso ajustado − deducción estándar de soltero de 2026 ($16,100) − deducción del 20 % por ingreso de negocio (con su límite); impuesto federal con los tramos de 2026; impuesto estatal = ingreso ajustado × la tasa que escribas. La tarifa es la facturación ÷ (semanas × horas cobradas). Ejemplo: meta de $45,000, gastos de $6,000, seguro de $3,600, 49 semanas de 30 horas y sin impuesto estatal: facturación de unos $66,400 y tarifa de unos $45.17.

**No incluye** créditos fiscales, declaración conjunta, dependientes, el tope del Seguro Social ni aportes de retiro. La deducción del 20 % se aplica de forma simplificada. [Abrir calculadora de tarifa por hora](/herramientas/calculadora-tarifa-por-hora-independiente/). Fuente: [IRS, impuesto de trabajo por cuenta propia](https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes).

## 17. Crédito por cuidado de hijos y FSA

Porcentaje del crédito de 2026: 50 % menos un punto por cada $2,000 (o fracción) de ingreso bruto ajustado sobre $15,000, con un mínimo del 35 %; por encima de $75,000 ($150,000 en pareja) baja un punto más por cada $2,000 ($4,000 en pareja), con un mínimo del 20 %. Crédito = porcentaje × el menor entre lo que pagas y el tope ($3,000 por un hijo, $6,000 por dos o más). FSA: aporte = el menor entre lo que pagas y el máximo del empleador (hasta $7,500); ahorro = aporte × (tramo federal + 7.65 % + tasa estatal); el crédito restante se calcula sobre el tope menos el aporte. Ejemplo: pareja con $95,000, dos hijos, $14,000 de guardería, tramo del 12 %, sin impuesto estatal y FSA de $7,500: crédito de $2,100 frente a $1,473.75 con la FSA.

**No incluye** si tu impuesto alcanza para usar todo el crédito (no es reembolsable), créditos estatales, reglas para cónyuges que estudian o tienen discapacidad, ni beneficios de cuidado pagados directamente por el empleador. [Abrir calculadora de crédito por cuidado de hijos](/herramientas/calculadora-credito-cuidado-de-hijos/). Fuente: [IRS, crédito por cuidado de hijos y dependientes](https://www.irs.gov/credits-deductions/individuals/child-and-dependent-care-credit-information).

## Cómo detectar un resultado sospechoso

1. Revisa si usaste dólares, porcentajes anuales o moneda local correctamente.
2. Comprueba si una tarifa **se suma al pago** o **se descuenta del principal**.
3. En tarjetas, diferencia **saldo actual**, **saldo del estado de cuenta** y **saldo reportado**.
4. En préstamos, añade al presupuesto los gastos no incluidos en la cuota.
5. Verifica si tu caso tiene reglas especiales por estado, banco o producto financiero.

Para replicar cálculos con datos de ejemplo, usa los [casos prácticos](/casos-practicos/), la [plantilla CSV de comparación](/assets/recursos/comparar-opciones.csv) o nuestra [política de correcciones](/politica-editorial/).

**Actualización del documento:** 30 de octubre de 2026. Si detectas diferencias entre estas fórmulas y el comportamiento real de alguna herramienta, envía el caso por [Contacto](/contacto/).
