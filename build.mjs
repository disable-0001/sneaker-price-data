// node build.mjs: writes the page "Wait or buy now?" in docs/ from the CSV tables of this repository. pages.mjs writes the other pages and the sitemap.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const SITE = "https://disable-0001.github.io/sneaker-price-data/", REPO = "https://github.com/disable-0001/sneaker-price-data", H = "https://hypeibiza.com/";
const csv = (f) => { const [h, ...r] = readFileSync(f, "utf8").trim().split(/\r?\n/).map((l) => l.split(",")); return r.map((x) => Object.fromEntries(h.map((k, i) => [k, x[i] === "" || isNaN(x[i]) ? x[i] : +x[i]]))); };
const by = (f) => Object.fromEntries(csv(f).map((r) => [r.brand, r]));
const spread = by("price-spread/by_brand.csv"), bf = by("black-friday-2026/by_brand.csv");
const brands = csv("price-movement/by_brand.csv"), models = csv("price-movement/by_model.csv");
const brandOf = (m) => brands.map((b) => b.brand).filter((b) => m.startsWith(b)).sort((a, b) => b.length - a.length)[0];
const item = (name, brand, r) => ({ name, brand, n30: r.pairs_30d, f30: r.fell_30d_pct, r30: r.rose_30d_pct, n90: r.pairs_90d, f90: r.fell_90d_pct, r90: r.rose_90d_pct, m90: r.median_90d_pct, gap: spread[brand]?.median_gap_pct ?? null, tag: bf[brand]?.promised_med ?? null, real: bf[brand]?.real_med ?? null });
const items = [...brands.map((r) => item(r.brand, r.brand, r)), ...models.map((r) => item(r.model, brandOf(r.model), r))];
if (items.some((x) => !x.brand)) throw new Error("model without a brand");
const T = {
  en: { dir: "", name: "English", title: "Wait or buy now? How often sneaker prices fall, by brand and model", h1: "Will the price of my sneakers drop if I wait?",
    description: "Pick a brand or a model and see how many pairs became cheaper or dearer at the same shop after 30 and 90 days. Data of 134,852 sneakers from HYPEIBIZA.",
    short: "After 90 days, 40% of the sneakers in our data cost less at the same shop and 38% cost more. After 30 days, half of them had the same price. So waiting helps about as often as it hurts. A look at other shops is a safer way to pay less: the dearest shop asks a median 38% more than the cheapest one for the same sneaker.",
    pick: "Brand or model", brands: "Brands", models: "Models",
    w: { f30: "Cheaper after 30 days", r30: "Dearer after 30 days", f90: "Cheaper after 90 days", r90: "Dearer after 90 days", m90: "Median price change after 90 days", gap: "Dearest shop against the cheapest, median for {b}", bf: "Black Friday 2026, {b}: discount on the tag and real saving", n: "Compared: {a} sneakers over 30 days, {c} over 90 days." },
    note: "Cheaper and dearer mean a change of 1% or more at the same shop. The rest kept its price. Movement data of 11 November 2026, two weeks before Black Friday. Price gap between shops of 27 October 2026, for all products of the brand. A share of the past is not a forecast for one pair.",
    tT: "All brands", tM: "50 models with the most pairs", th: ["", "Cheaper after 90 days", "Dearer after 90 days", "Median change"],
    faqT: "Questions", faq: [["Which brands fall most often?", "Converse: 58% of its sneakers cost less after 90 days. Mizuno follows with 54%, Vans with 52% and PUMA with 51%."], ["Which brands rise most often?", "Under Armour: 68% cost more after 90 days. Crocs follows with 52% and UGG with 48%."], ["Is Black Friday the best moment?", "Not always. On Black Friday 2026 the tags promised 30% and the real saving against the October price was 12%. One in three sneakers cost the same as in October or more."], ["How do I know that a discount is real?", "Compare with the price of the last weeks, not with the crossed-out price. The product pages of HYPEIBIZA compare the price of today with the usual price."]],
    links: [["Study: price movement over 30 and 90 days", "data/price-movement"], ["Study: price gap between shops", "data/price-spread"], ["Study: Black Friday 2026", "data/black-friday-2026"], ["Study: Christmas 2026", "data/christmas-2026"], ["Compare sneaker prices of 78 shops", "en"]], calc: "Calculator: is this discount real?", calcDir: "", more: ["How much more do my sneakers cost than a few years ago?", "Which sneaker shop is the cheapest?"], data: "All tables as CSV files (CC BY 4.0)",
    who: "Made by HYPEIBIZA, a free sneaker price comparison. The figures come from our own price records." },
  es: { dir: "es/", name: "Español", title: "¿Esperar o comprar ya? Con qué frecuencia bajan las zapatillas, por marca y modelo", h1: "¿Bajará el precio de mis zapatillas si espero?",
    description: "Elige una marca o un modelo y mira cuántos pares bajaron o subieron de precio en la misma tienda a los 30 y 90 días. Datos de 134.852 zapatillas de HYPEIBIZA.",
    short: "A los 90 días, el 40 % de las zapatillas de nuestros datos costaba menos en la misma tienda y el 38 % costaba más. A los 30 días, la mitad tenía el mismo precio. Esperar ayuda casi tantas veces como perjudica. Mirar otras tiendas es una forma más segura de pagar menos: la tienda más cara pide de mediana un 38 % más que la más barata por la misma zapatilla.",
    pick: "Marca o modelo", brands: "Marcas", models: "Modelos",
    w: { f30: "Más baratas a los 30 días", r30: "Más caras a los 30 días", f90: "Más baratas a los 90 días", r90: "Más caras a los 90 días", m90: "Cambio mediano del precio a los 90 días", gap: "Tienda más cara frente a la más barata, mediana de {b}", bf: "Black Friday 2026, {b}: descuento en la etiqueta y ahorro real", n: "Comparadas: {a} zapatillas a 30 días y {c} a 90 días." },
    note: "Más barata o más cara significa un cambio del 1 % o más en la misma tienda. El resto mantuvo su precio. Datos de movimiento del 11 de noviembre de 2026, dos semanas antes del Black Friday. Diferencia entre tiendas del 27 de octubre de 2026, para todos los productos de la marca. Un porcentaje del pasado no predice el precio de un par concreto.",
    tT: "Todas las marcas", tM: "Los 50 modelos con más pares", th: ["", "Más baratas a los 90 días", "Más caras a los 90 días", "Cambio mediano"],
    faqT: "Preguntas", faq: [["¿Qué marcas bajan más a menudo?", "Converse: el 58 % de sus zapatillas costaba menos a los 90 días. Le siguen Mizuno con el 54 %, Vans con el 52 % y PUMA con el 51 %."], ["¿Qué marcas suben más a menudo?", "Under Armour: el 68 % costaba más a los 90 días. Le siguen Crocs con el 52 % y UGG con el 48 %."], ["¿El Black Friday es el mejor momento?", "No siempre. En el Black Friday 2026 las etiquetas prometían un 30 % y el ahorro real frente al precio de octubre fue del 12 %. Una de cada tres zapatillas costaba lo mismo que en octubre o más."], ["¿Cómo sé si un descuento es real?", "Compara con el precio de las últimas semanas, no con el precio tachado. Las fichas de producto de HYPEIBIZA comparan el precio de hoy con el precio habitual."]],
    links: [["Estudio: movimiento de precios a 30 y 90 días", "es/datos/movimiento-de-precios"], ["Estudio: diferencia de precio entre tiendas", "es/datos/diferencia-de-precio"], ["Estudio: Black Friday 2026", "es/datos/black-friday-2026"], ["Estudio: Navidad 2026", "es/datos/navidad-2026"], ["Compara precios de zapatillas en 78 tiendas", ""]], calc: "Calculadora: ¿es real este descuento?", calcDir: "es/", more: ["¿Cuánto más cuestan mis zapatillas que hace unos años?", "¿Qué tienda de zapatillas es la más barata?"], data: "Todas las tablas en CSV (CC BY 4.0)",
    who: "Hecho por HYPEIBIZA, un comparador de precios de zapatillas gratuito. Las cifras salen de nuestro propio registro de precios." },
  fr: { dir: "fr/", name: "Français", title: "Attendre ou acheter ? Baisses de prix des sneakers, par marque et modèle", h1: "Le prix de mes sneakers va-t-il baisser si j’attends ?",
    description: "Choisissez une marque ou un modèle et voyez combien de paires ont baissé ou augmenté dans la même boutique après 30 et 90 jours. Données de 134 852 sneakers.",
    short: "Après 90 jours, 40 % des sneakers de nos données coûtaient moins cher dans la même boutique et 38 % coûtaient plus cher. Après 30 jours, la moitié avait le même prix. Attendre aide donc presque aussi souvent que cela nuit. Regarder d’autres boutiques est plus sûr : la boutique la plus chère demande en médiane 38 % de plus que la moins chère pour la même paire.",
    pick: "Marque ou modèle", brands: "Marques", models: "Modèles",
    w: { f30: "Moins chères après 30 jours", r30: "Plus chères après 30 jours", f90: "Moins chères après 90 jours", r90: "Plus chères après 90 jours", m90: "Variation médiane du prix après 90 jours", gap: "Boutique la plus chère par rapport à la moins chère, médiane {b}", bf: "Black Friday 2026, {b} : remise affichée et économie réelle", n: "Comparaison : {a} sneakers sur 30 jours et {c} sur 90 jours." },
    note: "Moins cher ou plus cher signifie une variation de 1 % ou plus dans la même boutique. Les autres ont gardé leur prix. Données du 11 novembre 2026, deux semaines avant le Black Friday. Écart entre boutiques du 27 octobre 2026, pour tous les produits de la marque. Une proportion passée ne prédit pas le prix d’une paire précise.",
    tT: "Toutes les marques", tM: "Les 50 modèles avec le plus de paires", th: ["", "Moins chères après 90 jours", "Plus chères après 90 jours", "Variation médiane"],
    faqT: "Questions", faq: [["Quelles marques baissent le plus souvent ?", "Converse : 58 % de ses sneakers coûtaient moins cher après 90 jours. Mizuno suit avec 54 %, Vans avec 52 % et PUMA avec 51 %."], ["Quelles marques augmentent le plus souvent ?", "Under Armour : 68 % coûtaient plus cher après 90 jours. Crocs suit avec 52 % et UGG avec 48 %."], ["Le Black Friday est-il le meilleur moment ?", "Pas toujours. Au Black Friday 2026, les étiquettes promettaient 30 % et l’économie réelle par rapport au prix d’octobre était de 12 %. Une paire sur trois coûtait autant qu’en octobre ou plus."], ["Comment savoir si une remise est réelle ?", "Comparez avec le prix des dernières semaines, pas avec le prix barré. Les fiches produit de HYPEIBIZA comparent le prix du jour avec le prix habituel."]],
    links: [["Étude : évolution des prix sur 30 et 90 jours", "fr/donnees/evolution-des-prix"], ["Étude : écart de prix entre boutiques", "fr/donnees/ecart-de-prix"], ["Étude : Black Friday 2026", "fr/donnees/black-friday-2026"], ["Étude : Noël 2026", "fr/donnees/noel-2026"], ["Comparer les prix de 78 boutiques", "fr"]], calc: "Calculateur : cette remise est-elle réelle ?", calcDir: "fr/", more: ["Combien mes sneakers coûtent-elles de plus qu’il y a quelques années ?", "Quelle boutique de sneakers est la moins chère ?"], data: "Tous les tableaux en CSV (CC BY 4.0)",
    who: "Créé par HYPEIBIZA, un comparateur de prix de sneakers gratuit. Les chiffres viennent de nos propres relevés de prix." },
  de: { dir: "de/", name: "Deutsch", title: "Warten oder kaufen? Wie oft Sneaker-Preise fallen, nach Marke und Modell", h1: "Wird mein Sneaker billiger, wenn ich warte?",
    description: "Marke oder Modell wählen und sehen, wie viele Paare nach 30 und 90 Tagen im selben Shop billiger oder teurer waren. Daten von 134.852 Sneakern.",
    short: "Nach 90 Tagen kosteten 40 % der Sneaker in unseren Daten im selben Shop weniger und 38 % mehr. Nach 30 Tagen hatte die Hälfte noch denselben Preis. Warten hilft also fast so oft, wie es schadet. Ein Blick in andere Shops ist der sicherere Weg: Der teuerste Shop verlangt im Median 38 % mehr als der günstigste für denselben Sneaker.",
    pick: "Marke oder Modell", brands: "Marken", models: "Modelle",
    w: { f30: "Billiger nach 30 Tagen", r30: "Teurer nach 30 Tagen", f90: "Billiger nach 90 Tagen", r90: "Teurer nach 90 Tagen", m90: "Preisänderung nach 90 Tagen (Median)", gap: "Teuerster Shop gegenüber dem günstigsten, Median {b}", bf: "Black Friday 2026, {b}: Rabatt auf dem Preisschild und echte Ersparnis", n: "Verglichen: {a} Sneaker über 30 Tage, {c} über 90 Tage." },
    note: "Billiger und teurer heißt: Änderung um 1 % oder mehr im selben Shop. Die übrigen behielten ihren Preis. Daten vom 11. November 2026, zwei Wochen vor dem Black Friday. Preisspanne zwischen Shops vom 27. Oktober 2026, für alle Produkte der Marke. Ein Anteil aus der Vergangenheit sagt den Preis eines einzelnen Paares nicht voraus.",
    tT: "Alle Marken", tM: "Die 50 Modelle mit den meisten Paaren", th: ["", "Billiger nach 90 Tagen", "Teurer nach 90 Tagen", "Änderung (Median)"],
    faqT: "Fragen", faq: [["Welche Marken werden am häufigsten billiger?", "Converse: 58 % der Sneaker kosteten nach 90 Tagen weniger. Es folgen Mizuno mit 54 %, Vans mit 52 % und PUMA mit 51 %."], ["Welche Marken werden am häufigsten teurer?", "Under Armour: 68 % kosteten nach 90 Tagen mehr. Es folgen Crocs mit 52 % und UGG mit 48 %."], ["Ist der Black Friday der beste Moment?", "Nicht immer. Am Black Friday 2026 versprachen die Preisschilder 30 %, die echte Ersparnis gegenüber dem Oktoberpreis lag bei 12 %. Jeder dritte Sneaker kostete so viel wie im Oktober oder mehr."], ["Woran erkenne ich einen echten Rabatt?", "Vergleiche mit dem Preis der letzten Wochen, nicht mit dem durchgestrichenen Preis. Die Produktseiten von HYPEIBIZA vergleichen den heutigen Preis mit dem üblichen Preis."]],
    links: [["Studie: Preisentwicklung über 30 und 90 Tage", "de/daten/preisentwicklung"], ["Studie: Preisspanne zwischen Shops", "de/daten/preisspanne"], ["Studie: Black Friday 2026", "de/daten/black-friday-2026"], ["Studie: Weihnachten 2026", "de/daten/weihnachten-2026"], ["Sneaker-Preise von 78 Shops vergleichen", "de"]], calc: "Rechner: Ist dieser Rabatt echt?", calcDir: "de/", more: ["Wie viel teurer sind meine Sneaker als vor ein paar Jahren?", "Welcher Sneaker-Shop ist am günstigsten?"], data: "Alle Tabellen als CSV (CC BY 4.0)",
    who: "Von HYPEIBIZA, einem kostenlosen Preisvergleich für Sneaker. Die Zahlen stammen aus unseren eigenen Preisaufzeichnungen." },
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "", num = (x) => new Intl.NumberFormat(l, { useGrouping: "always" }).format(x), pc = (x, sign) => new Intl.NumberFormat(l, { style: "percent", maximumFractionDigits: 1, signDisplay: sign ? "exceptZero" : "auto" }).format(x / 100);
  // The rows of one brand or model, ready to show.
  const rows = (x) => { const f = (s) => s.replace("{b}", x.brand), r = [[t.w.f30, pc(x.f30)], [t.w.r30, pc(x.r30)]]; if (x.n90) r.push([t.w.f90, pc(x.f90)], [t.w.r90, pc(x.r90)], [t.w.m90, pc(x.m90, 1)]); if (x.gap) r.push([f(t.w.gap), pc(x.gap, 1)]); if (x.tag !== null) r.push([f(t.w.bf), `${pc(x.tag)} / ${pc(x.real)}`]); return { r, n: t.w.n.replace("{a}", num(x.n30)).replace("{c}", num(x.n90)) }; };
  const view = items.map(rows), dl = (v) => v.r.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
  const table = (list) => `<div class="scroll"><table><tr>${t.th.map((x, i) => `<th${i ? ' class="h"' : ""}>${esc(x)}</th>`).join("")}</tr>${list.filter((x) => x.n90).sort((a, b) => b.f90 - a.f90 || a.r90 - b.r90).map((x) => `<tr><td>${esc(x.name)}</td><td class="n">${pc(x.f90)}</td><td class="n">${pc(x.r90)}</td><td class="n">${pc(x.m90, 1)}</td></tr>`).join("")}</table></div>`;
  const group = (label, a, b) => `<optgroup label="${esc(label)}">${items.slice(a, b).map((x, i) => `<option value="${a + i}">${esc(x.name)}</option>`).join("")}</optgroup>`;
  const ld = [{ "@context": "https://schema.org", "@type": "Dataset", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, license: "https://creativecommons.org/licenses/by/4.0/", isAccessibleForFree: true, temporalCoverage: "2026-08-13/2026-11-27", creator: { "@type": "Organization", name: "HYPEIBIZA", url: H }, sameAs: H + t.links[0][1], distribution: ["by_brand", "by_model"].map((f) => ({ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `https://raw.githubusercontent.com/disable-0001/sneaker-price-data/main/price-movement/${f}.csv` })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [[t.h1, t.short], ...t.faq].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false"><label class="wide">${esc(t.pick)}<select name="i">${group(t.brands, 0, brands.length)}${group(t.models, brands.length)}</select></label></form>
<dl id="out" aria-live="polite">${dl(view[0])}</dl>
<p class="note" id="n">${esc(view[0].n)}</p>
<p class="note">${esc(t.note)}</p>
<h2>${esc(t.tT)}</h2>
${table(items.slice(0, brands.length))}
<h2>${esc(t.tM)}</h2>
${table(items.slice(brands.length))}
<h2>${esc(t.faqT)}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul>${t.links.map(([x, u]) => `<li><a href="${H}${u}">${esc(x)}</a></li>`).join("")}<li><a href="launch-price/">${esc(t.more[0])}</a></li><li><a href="cheapest-shop/">${esc(t.more[1])}</a></li><li><a href="https://disable-0001.github.io/real-discount-checker/${t.calcDir}">${esc(t.calc)}</a></li><li><a href="${REPO}">${esc(t.data)}</a></li></ul>
</main>
<footer><p>${esc(t.who).replace("HYPEIBIZA", `<a href="${H}${t.links[4][1]}">HYPEIBIZA</a>`)} <a href="${REPO}">GitHub</a></p></footer>
<script>
const view = ${json(view)}, f = document.getElementById("f"), out = document.getElementById("out");
function show() {
  const v = view[f.i.value];
  out.replaceChildren(...v.r.flat().map((x, i) => { const e = document.createElement(i % 2 ? "dd" : "dt"); e.textContent = x; return e; }));
  document.getElementById("n").textContent = v.n;
}
f.addEventListener("change", show); show();
</script>
</body>
</html>
`);
}
// The answers name figures of the tables: stop when a table does not support them.
const B = Object.fromEntries(items.map((x) => [x.name, x])), is = (a, b) => { if (a !== b) throw new Error(`${a} is not ${b}`); };
is(items.slice(0, brands.length).filter((x) => x.n90).sort((a, b) => b.f90 - a.f90).slice(0, 4).map((x) => x.name + x.f90).join(), "Converse58,Mizuno54,Vans52,PUMA51");
is(items.slice(0, brands.length).filter((x) => x.n90).sort((a, b) => b.r90 - a.r90).slice(0, 3).map((x) => x.name + x.r90).join(), "Under Armour68,Crocs52,UGG48");
const s = csv("price-movement/summary.csv").filter((r) => r.segment === "footwear").map((r) => [r.pairs, r.fell_pct, r.held_pct, r.rose_pct].join()).join();
is(s, "134852,29,51,20,39129,40,22,38"); is(csv("price-spread/by_category.csv")[0].median_gap_pct, 38);
const bt = csv("black-friday-2026/totals.csv")[0]; is([bt.promised_med, bt.real_med].join(), "30,12");
console.log("ok", items.length, B.adidas.gap);
