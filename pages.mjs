// node pages.mjs: writes "launch price by model" and "cheapest shop" in docs/ from the CSV tables. build.mjs writes the start page.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const SITE = "https://disable-0001.github.io/sneaker-price-data/", REPO = "https://github.com/disable-0001/sneaker-price-data", H = "https://hypeibiza.com/";
const csv = (f) => { const [h, ...r] = readFileSync(f, "utf8").trim().split(/\r?\n/).map((l) => l.split(",")); return r.map((x) => Object.fromEntries(h.map((k, i) => [k, x[i] === "" || isNaN(x[i]) ? x[i] : +x[i]]))); };
const lines = csv("launch-price/by_line.csv").map((r) => ({ ...r, name: `${r.brand} ${r.line}` })).sort((a, b) => a.name.localeCompare(b.name)), index = csv("launch-price/index.csv"), list = csv("launch-price/list_prices.csv");
const shops = csv("cheapest-shop/by_shop.csv").filter((r) => r.country !== "mixed"), rates = csv("cheapest-shop/by_brand.csv"), cs = csv("cheapest-shop/summary.csv")[0];
const L = { en: ["", "English"], es: ["es/", "Español"], fr: ["fr/", "Français"], de: ["de/", "Deutsch"] };
const WHO = { en: "Made by HYPEIBIZA, a free sneaker price comparison. The figures come from our own price records.", es: "Hecho por HYPEIBIZA, un comparador de precios de zapatillas gratuito. Las cifras salen de nuestro propio registro de precios.", fr: "Créé par HYPEIBIZA, un comparateur de prix de sneakers gratuit. Les chiffres viennent de nos propres relevés de prix.", de: "Von HYPEIBIZA, einem kostenlosen Preisvergleich für Sneaker. Die Zahlen stammen aus unseren eigenen Preisaufzeichnungen." };
const HOME = { en: ["en", "Compare sneaker prices of 78 shops"], es: ["", "Compara precios de zapatillas en 78 tiendas"], fr: ["fr", "Comparer les prix de 78 boutiques"], de: ["de", "Sneaker-Preise von 78 Shops vergleichen"] };
const WAIT = { en: "Wait or buy now? Price changes after 30 and 90 days", es: "¿Esperar o comprar ya? Cambios de precio a 30 y 90 días", fr: "Attendre ou acheter ? Évolution des prix après 30 et 90 jours", de: "Warten oder kaufen? Preisänderungen nach 30 und 90 Tagen" };
const FAQ = { en: "Questions", es: "Preguntas", fr: "Questions", de: "Fragen" }, DATA = { en: "All tables as CSV files (CC BY 4.0)", es: "Todas las tablas en CSV (CC BY 4.0)", fr: "Tous les tableaux en CSV (CC BY 4.0)", de: "Alle Tabellen als CSV (CC BY 4.0)" };
const LAUNCH = {
  en: { title: "Sneaker launch prices 2019 to 2025: Air Force 1, Samba, Jordan 1 and 53 more", h1: "How much more do my sneakers cost than a few years ago?", study: ["data/launch-price", "Study: launch prices since 2019"],
    description: "Pick one of 56 sneaker models and see its US list price in 2019 and in 2025, the price in euros and the change against the price index for footwear.",
    short: "In dollars, a sneaker of our 56 lines launched 14% dearer in 2025 than in 2019. In euros it is 13%. General prices in Spain rose 22% in the same years, so most sneakers became cheaper after inflation. The Air Force 1 '07 is an exception: its US list price went from $90 to $115, which is 28% more.",
    pick: "Model", from: "US list price in {y}", to: "US list price in {y}", ch: "Change in dollars", eur: "In euros, without tax", che: "Change in euros", ix: "Footwear price index in Spain, same years", gx: "General price index in Spain, same years", dated: "List prices with a source",
    note: "The prices are list prices in the United States, before sales tax. The euro value uses the average rate of the European Central Bank for each year, and shops in Europe add VAT. A special edition can cost more. The price in a shop today can be lower.",
    tL: "All 56 lines", th: ["", "First year", "Last year", "Change in dollars"], tY: "Average of all lines, 2019 = 100", thy: ["Year", "Launch price in dollars", "Launch price in euros", "General prices in Spain"],
    faq: [["Which sneakers became dearer the most?", "In dollars: the Air Force 1 '07 and the Air Jordan 1 Low went from $90 to $115 (28%), and the Air Max 1 went from $110 to $140 (27%)."], ["Which sneakers have the same price as before?", "The adidas Ultraboost stayed at $180 and the New Balance 550 at $110. The Salomon XT-6 went from $190 to $180."], ["When did prices rise the most?", "In 2022. That year 65% of the lines launched dearer than in the year before, and the euro was weak against the dollar."]] },
  es: { title: "Precio de salida de zapatillas de 2019 a 2025: Air Force 1, Samba, Jordan 1 y más", h1: "¿Cuánto más cuestan mis zapatillas que hace unos años?", study: ["es/datos/precio-de-salida", "Estudio: precios de salida desde 2019"],
    description: "Elige uno de 56 modelos de zapatillas y mira su precio oficial en EE. UU. en 2019 y en 2025, el precio en euros y el cambio frente al IPC del calzado.",
    short: "En dólares, una zapatilla de nuestras 56 líneas salió en 2025 un 14 % más cara que en 2019. En euros es un 13 %. Los precios generales en España subieron un 22 % en los mismos años, así que la mayoría de las zapatillas se abarató si se descuenta la inflación. La Air Force 1 '07 es una excepción: su precio oficial en EE. UU. pasó de 90 a 115 dólares, un 28 % más.",
    pick: "Modelo", from: "Precio oficial en EE. UU. en {y}", to: "Precio oficial en EE. UU. en {y}", ch: "Cambio en dólares", eur: "En euros, sin impuestos", che: "Cambio en euros", ix: "IPC del calzado en España, mismos años", gx: "IPC general en España, mismos años", dated: "Precios oficiales con fuente",
    note: "Son precios oficiales en Estados Unidos, sin impuestos. El valor en euros usa el cambio medio del Banco Central Europeo de cada año, y las tiendas de Europa añaden el IVA. Una edición especial puede costar más. El precio de hoy en una tienda puede ser más bajo.",
    tL: "Las 56 líneas", th: ["", "Primer año", "Último año", "Cambio en dólares"], tY: "Media de todas las líneas, 2019 = 100", thy: ["Año", "Precio de salida en dólares", "Precio de salida en euros", "IPC general de España"],
    faq: [["¿Qué zapatillas han subido más?", "En dólares: la Air Force 1 '07 y la Air Jordan 1 Low pasaron de 90 a 115 dólares (28 %), y la Air Max 1 de 110 a 140 (27 %)."], ["¿Qué zapatillas cuestan lo mismo que antes?", "La adidas Ultraboost sigue en 180 dólares y la New Balance 550 en 110. La Salomon XT-6 pasó de 190 a 180."], ["¿Cuándo subieron más los precios?", "En 2022. Ese año, el 65 % de las líneas salió más caro que el año anterior, y el euro estaba débil frente al dólar."]] },
  fr: { title: "Prix de sortie des sneakers de 2019 à 2025 : Air Force 1, Samba, Jordan 1", h1: "Combien mes sneakers coûtent-elles de plus qu’il y a quelques années ?", study: ["data/launch-price", "Étude : prix de sortie depuis 2019 (anglais)"],
    description: "Choisissez l’un des 56 modèles et voyez son prix officiel américain en 2019 et en 2025, le prix en euros et l’évolution par rapport à l’indice des prix.",
    short: "En dollars, une sneaker de nos 56 lignes est sortie 14 % plus cher en 2025 qu’en 2019. En euros, c’est 13 %. Les prix généraux en Espagne ont augmenté de 22 % sur la même période : après inflation, la plupart des sneakers sont donc devenues moins chères. La Air Force 1 '07 est une exception : son prix officiel américain est passé de 90 à 115 dollars, soit 28 % de plus.",
    pick: "Modèle", from: "Prix officiel américain en {y}", to: "Prix officiel américain en {y}", ch: "Évolution en dollars", eur: "En euros, hors taxes", che: "Évolution en euros", ix: "Indice des prix des chaussures en Espagne, mêmes années", gx: "Indice général des prix en Espagne, mêmes années", dated: "Prix officiels avec source",
    note: "Ce sont des prix officiels aux États-Unis, hors taxe. La valeur en euros utilise le taux moyen de la Banque centrale européenne de chaque année, et les boutiques en Europe ajoutent la TVA. Une édition spéciale peut coûter plus cher. Le prix en boutique aujourd’hui peut être plus bas.",
    tL: "Les 56 lignes", th: ["", "Première année", "Dernière année", "Évolution en dollars"], tY: "Moyenne de toutes les lignes, 2019 = 100", thy: ["Année", "Prix de sortie en dollars", "Prix de sortie en euros", "Prix généraux en Espagne"],
    faq: [["Quelles sneakers ont le plus augmenté ?", "En dollars : la Air Force 1 '07 et la Air Jordan 1 Low sont passées de 90 à 115 dollars (28 %), et la Air Max 1 de 110 à 140 (27 %)."], ["Quelles sneakers coûtent autant qu’avant ?", "L’adidas Ultraboost est restée à 180 dollars et la New Balance 550 à 110. La Salomon XT-6 est passée de 190 à 180."], ["Quand les prix ont-ils le plus augmenté ?", "En 2022. Cette année-là, 65 % des lignes sont sorties plus cher que l’année précédente, et l’euro était faible face au dollar."]] },
  de: { title: "Sneaker-Preise bei Release, 2019 bis 2025: Air Force 1, Samba, Jordan 1", h1: "Wie viel teurer sind meine Sneaker als vor ein paar Jahren?", study: ["data/launch-price", "Studie: Release-Preise seit 2019 (Englisch)"],
    description: "Eines von 56 Modellen wählen: US-Listenpreis 2019 und 2025, der Preis in Euro und die Änderung gegenüber dem Preisindex.",
    short: "In Dollar kam ein Sneaker aus unseren 56 Modellreihen 2025 um 14 % teurer auf den Markt als 2019. In Euro sind es 13 %. Die allgemeinen Preise in Spanien stiegen im selben Zeitraum um 22 %. Nach Abzug der Inflation wurden die meisten Sneaker also billiger. Der Air Force 1 '07 ist eine Ausnahme: Sein US-Listenpreis stieg von 90 auf 115 Dollar, das sind 28 % mehr.",
    pick: "Modell", from: "US-Listenpreis {y}", to: "US-Listenpreis {y}", ch: "Änderung in Dollar", eur: "In Euro, ohne Steuern", che: "Änderung in Euro", ix: "Preisindex für Schuhe in Spanien, gleiche Jahre", gx: "Allgemeiner Preisindex in Spanien, gleiche Jahre", dated: "Listenpreise mit Quelle",
    note: "Es sind Listenpreise in den USA ohne Verkaufssteuer. Der Euro-Wert nutzt den Durchschnittskurs der Europäischen Zentralbank des jeweiligen Jahres; Shops in Europa rechnen die Mehrwertsteuer dazu. Eine Sonderedition kann mehr kosten. Der Preis im Shop kann heute niedriger sein.",
    tL: "Alle 56 Modellreihen", th: ["", "Erstes Jahr", "Letztes Jahr", "Änderung in Dollar"], tY: "Durchschnitt aller Modellreihen, 2019 = 100", thy: ["Jahr", "Release-Preis in Dollar", "Release-Preis in Euro", "Allgemeine Preise in Spanien"],
    faq: [["Welche Sneaker wurden am stärksten teurer?", "In Dollar: Air Force 1 '07 und Air Jordan 1 Low stiegen von 90 auf 115 Dollar (28 %), der Air Max 1 von 110 auf 140 (27 %)."], ["Welche Sneaker kosten so viel wie früher?", "Der adidas Ultraboost blieb bei 180 Dollar und der New Balance 550 bei 110. Der Salomon XT-6 fiel von 190 auf 180."], ["Wann stiegen die Preise am stärksten?", "2022. In diesem Jahr kamen 65 % der Modellreihen teurer auf den Markt als im Jahr davor, und der Euro war schwach gegenüber dem Dollar."]] },
};
const SHOP = {
  en: { title: "Which sneaker shop in Europe is the cheapest? 607,612 comparisons", h1: "Which sneaker shop is the cheapest?", study: ["data/cheapest-shop", "Study: which shop is the cheapest"],
    description: "Zalando, ABOUT YOU, Foot District, El Corte Inglés, adidas: how often each shop has the lowest price for the same sneaker. 607,612 daily comparisons.",
    short: "No shop is always the cheapest. We compared 46,288 products at three or more shops, each day for 30 days. The most frequent winner, Zalando ES, had the lowest price in only 9.6% of the comparisons. For 79% of the products, the cheapest shop changed at least once in the month. So compare the shops for your pair on the day that you buy.",
    note: "The table shows the ten shops of 62 that win most often in total. Prices from 27 September to 26 October 2026, in euros, without delivery. The price of a shop is the price of its cheapest size in stock. Resale marketplaces are not included. HYPEIBIZA can earn a commission when you buy at some of these shops; the figures do not depend on it.",
    tS: "How often a shop is the cheapest when it sells the product", th: ["Shop", "Cheapest when it sells the product", "Share of all comparisons"], tB: "How often the cheapest shop changes in a month, by brand", thb: ["Brand", "Products", "Cheapest shop changed"],
    faq: [["Is Zalando the cheapest shop?", "Not usually. Zalando ES has the lowest price in 22.5% of the comparisons that include it, and Zalando DE in 20.5%. It wins often because it sells almost everything."], ["Is it cheaper to buy at the brand's own shop?", "Rarely. The adidas shop had the lowest price in 14.6% of the comparisons that include it."], ["Which shops win most often when they sell a product?", "In this table, specialist shops: Futbolfactory with 40.5% and Foot District with 37.1%."], ["How long does the cheapest offer last?", "It moves often. For Vans, the cheapest shop changed for 90.2% of the products within a month, for Jordan 64%."]] },
  es: { title: "¿Qué tienda de zapatillas es la más barata? 607.612 comparaciones", h1: "¿Qué tienda de zapatillas es la más barata?", study: ["es/datos/tienda-mas-barata", "Estudio: qué tienda es la más barata"],
    description: "Zalando, ABOUT YOU, Foot District, El Corte Inglés, adidas: con qué frecuencia tiene cada tienda el precio más bajo para la misma zapatilla.",
    short: "Ninguna tienda es siempre la más barata. Comparamos 46.288 productos en tres o más tiendas, cada día durante 30 días. La ganadora más frecuente, Zalando ES, tuvo el precio más bajo en solo el 9,6 % de las comparaciones. En el 79 % de los productos, la tienda más barata cambió al menos una vez en el mes. Compara las tiendas para tu par el día en que compras.",
    note: "La tabla muestra las diez tiendas de 62 que más veces ganan en total. Precios del 27 de septiembre al 26 de octubre de 2026, en euros, sin envío. El precio de una tienda es el de su talla más barata en stock. No se incluyen los mercados de reventa. HYPEIBIZA puede recibir una comisión cuando compras en algunas de estas tiendas; las cifras no dependen de ello.",
    tS: "Con qué frecuencia una tienda es la más barata cuando vende el producto", th: ["Tienda", "Más barata cuando vende el producto", "Parte de todas las comparaciones"], tB: "Con qué frecuencia cambia la tienda más barata en un mes, por marca", thb: ["Marca", "Productos", "Cambió la tienda más barata"],
    faq: [["¿Zalando es la tienda más barata?", "Normalmente no. Zalando ES tiene el precio más bajo en el 22,5 % de las comparaciones en las que aparece, y Zalando DE en el 20,5 %. Gana a menudo porque vende casi de todo."], ["¿Es más barato comprar en la tienda de la marca?", "Pocas veces. La tienda de adidas tuvo el precio más bajo en el 14,6 % de las comparaciones en las que aparece."], ["¿Qué tiendas ganan más a menudo cuando venden un producto?", "En esta tabla, las especializadas: Futbolfactory con el 40,5 % y Foot District con el 37,1 %."], ["¿Cuánto dura la oferta más barata?", "Cambia a menudo. En Vans, la tienda más barata cambió en el 90,2 % de los productos en un mes; en Jordan, en el 64 %."]] },
  fr: { title: "Quelle boutique de sneakers est la moins chère ? 607 612 comparaisons", h1: "Quelle boutique de sneakers est la moins chère ?", study: ["data/cheapest-shop", "Étude : quelle boutique est la moins chère (anglais)"],
    description: "Zalando, ABOUT YOU, Foot District, El Corte Inglés, adidas : à quelle fréquence chaque boutique a le prix le plus bas pour la même paire.",
    short: "Aucune boutique n’est toujours la moins chère. Nous avons comparé 46 288 produits dans trois boutiques ou plus, chaque jour pendant 30 jours. La gagnante la plus fréquente, Zalando ES, avait le prix le plus bas dans seulement 9,6 % des comparaisons. Pour 79 % des produits, la boutique la moins chère a changé au moins une fois dans le mois. Comparez donc les boutiques pour votre paire le jour de l’achat.",
    note: "Le tableau montre les dix boutiques sur 62 qui gagnent le plus souvent au total. Prix du 27 septembre au 26 octobre 2026, en euros, hors livraison. Le prix d’une boutique est celui de sa taille la moins chère en stock. Les sites de revente ne sont pas compris. Une grande partie des boutiques est espagnole ou allemande. HYPEIBIZA peut recevoir une commission quand vous achetez dans certaines de ces boutiques ; les chiffres n’en dépendent pas.",
    tS: "À quelle fréquence une boutique est la moins chère quand elle vend le produit", th: ["Boutique", "La moins chère quand elle vend le produit", "Part de toutes les comparaisons"], tB: "À quelle fréquence la boutique la moins chère change en un mois, par marque", thb: ["Marque", "Produits", "La boutique la moins chère a changé"],
    faq: [["Zalando est-elle la boutique la moins chère ?", "Pas en général. Zalando ES a le prix le plus bas dans 22,5 % des comparaisons où elle figure, et Zalando DE dans 20,5 %. Elle gagne souvent parce qu’elle vend presque tout."], ["Est-ce moins cher sur le site de la marque ?", "Rarement. La boutique adidas avait le prix le plus bas dans 14,6 % des comparaisons où elle figure."], ["Quelles boutiques gagnent le plus souvent quand elles vendent un produit ?", "Dans ce tableau, les boutiques spécialisées : Futbolfactory avec 40,5 % et Foot District avec 37,1 %."], ["Combien de temps dure l’offre la moins chère ?", "Elle change souvent. Chez Vans, la boutique la moins chère a changé pour 90,2 % des produits en un mois, chez Jordan pour 64 %."]] },
  de: { title: "Welcher Sneaker-Shop ist am günstigsten? 607.612 Vergleiche", h1: "Welcher Sneaker-Shop ist am günstigsten?", study: ["data/cheapest-shop", "Studie: Welcher Shop ist am günstigsten (Englisch)"],
    description: "Zalando, ABOUT YOU, 11teamsports, Foot District, adidas: So oft hat jeder Shop den niedrigsten Preis für denselben Sneaker. 607.612 Tagesvergleiche.",
    short: "Kein Shop ist immer der günstigste. Wir haben 46.288 Produkte bei drei oder mehr Shops 30 Tage lang täglich verglichen. Der häufigste Gewinner, Zalando ES, hatte nur in 9,6 % der Vergleiche den niedrigsten Preis. Bei 79 % der Produkte wechselte der günstigste Shop mindestens einmal im Monat. Vergleiche die Shops also an dem Tag, an dem du kaufst.",
    note: "Die Tabelle zeigt die zehn von 62 Shops, die insgesamt am häufigsten gewinnen. Preise vom 27. September bis 26. Oktober 2026, in Euro, ohne Versand. Der Preis eines Shops ist der Preis seiner günstigsten vorrätigen Größe. Resale-Marktplätze sind nicht enthalten. HYPEIBIZA kann eine Provision erhalten, wenn du in einigen dieser Shops kaufst; die Zahlen hängen nicht davon ab.",
    tS: "Wie oft ein Shop am günstigsten ist, wenn er das Produkt verkauft", th: ["Shop", "Am günstigsten, wenn er das Produkt verkauft", "Anteil an allen Vergleichen"], tB: "Wie oft der günstigste Shop in einem Monat wechselt, nach Marke", thb: ["Marke", "Produkte", "Günstigster Shop hat gewechselt"],
    faq: [["Ist Zalando der günstigste Shop?", "Meistens nicht. Zalando DE hat in 20,5 % der Vergleiche, in denen der Shop vorkommt, den niedrigsten Preis, Zalando ES in 22,5 %. Zalando gewinnt oft, weil es fast alles verkauft."], ["Ist der Kauf direkt bei der Marke günstiger?", "Selten. Der adidas-Shop hatte in 14,6 % der Vergleiche, in denen er vorkommt, den niedrigsten Preis."], ["Welche Shops gewinnen am häufigsten, wenn sie ein Produkt verkaufen?", "In dieser Tabelle Fachshops: Futbolfactory mit 40,5 % und Foot District mit 37,1 %."], ["Wie lange hält das günstigste Angebot?", "Es wechselt oft. Bei Vans wechselte der günstigste Shop innerhalb eines Monats bei 90,2 % der Produkte, bei Jordan bei 64 %."]] },
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const table = (h, r) => `<div class="scroll"><table><tr>${h.map((x, i) => `<th${i ? ' class="h"' : ""}>${esc(x)}</th>`).join("")}</tr>${r.map((c) => `<tr>${c.map((x, i) => `<td${i ? ' class="n"' : ""}>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>`;
const dl = (r) => r.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
const fmt = (l) => ({ num: (x, d = 1) => new Intl.NumberFormat(l, { useGrouping: "always", maximumFractionDigits: d }).format(x), pc: (x, sign) => new Intl.NumberFormat(l, { style: "percent", maximumFractionDigits: 1, signDisplay: sign ? "exceptZero" : "auto" }).format(x / 100), usd: (x) => new Intl.NumberFormat(l, { style: "currency", currency: "USD", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(x), eur: (x) => new Intl.NumberFormat(l, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(x) });
const launch = (l, t) => {
  const { num, pc, usd, eur } = fmt(l), y = (s, v) => s.replace("{y}", v);
  const view = lines.map((x) => { const d = list.filter((r) => r.brand === x.brand && r.line === x.line).sort((a, b) => a.year - b.year); return { d: d.length > 1 ? `${t.dated}: ${d.map((r) => `${r.year} ${usd(r.usd)}`).join(" · ")}` : "", r: [[y(t.from, x.from_year), usd(x.from_usd)], [y(t.to, x.to_year), usd(x.to_usd)], [t.ch, pc(x.change_pct, 1)], [t.eur, `${eur(x.from_eur)} → ${eur(x.to_eur)}`], [t.che, pc(x.change_eur_pct, 1)], [t.ix, pc(x.ipc_calzado_change_pct, 1)], [t.gx, pc(x.ipc_general_change_pct, 1)]]}; });
  const first = lines.findIndex((x) => x.line === "Air Force 1 '07");
  return `<form id="f" onsubmit="return false"><label class="wide">${esc(t.pick)}<select name="i">${lines.map((x, i) => `<option value="${i}"${i === first ? " selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label></form>
<dl id="out" aria-live="polite">${dl(view[first].r)}</dl>
<p class="note" id="n">${esc(view[first].d)}</p>
<p class="note">${esc(t.note)}</p>
<h2>${esc(t.tY)}</h2>
${table(t.thy, index.map((r) => [r.year, num(r.launch_usd), num(r.launch_eur), num(r.ipc_general)]))}
<h2>${esc(t.tL)}</h2>
${table(t.th, [...lines].sort((a, b) => b.change_pct - a.change_pct).map((x) => [x.name, `${usd(x.from_usd)} (${x.from_year})`, `${usd(x.to_usd)} (${x.to_year})`, pc(x.change_pct, 1)]))}
<script>
const view = ${json(view)}, f = document.getElementById("f");
const show = () => { const v = view[f.i.value]; document.getElementById("n").textContent = v.d; document.getElementById("out").replaceChildren(...v.r.flat().map((x, i) => { const e = document.createElement(i % 2 ? "dd" : "dt"); e.textContent = x; return e; })); };
f.addEventListener("change", show); show();
</script>`;
};
const shop = (l, t) => { const { num, pc } = fmt(l); return `<h2>${esc(t.tS)}</h2>
${table(t.th, [...shops].sort((a, b) => b.win_rate_pct - a.win_rate_pct).map((r) => [r.shop, pc(r.win_rate_pct), pc(r.win_share_pct)]))}
<p class="note">${esc(t.note)}</p>
<h2>${esc(t.tB)}</h2>
${table(t.thb, [...rates].sort((a, b) => b.changed_pct - a.changed_pct).map((r) => [r.brand, num(r.products), pc(r.changed_pct)]))}`; };
const PAGES = { "launch-price/": [LAUNCH, launch, "2019/2025", ["launch-price/by_line", "launch-price/list_prices", "launch-price/index"]], "cheapest-shop/": [SHOP, shop, "2026-09-27/2026-10-26", ["cheapest-shop/by_shop", "cheapest-shop/by_brand", "cheapest-shop/by_country"]] };
for (const [path, [T, body, time, files]] of Object.entries(PAGES)) for (const [l, t] of Object.entries(T)) {
  const dir = L[l][0] + path, up = "../".repeat(dir.split("/").length - 1), other = Object.keys(PAGES).find((k) => k !== path), o = PAGES[other][0][l];
  const ld = [{ "@context": "https://schema.org", "@type": "Dataset", name: t.title, url: SITE + dir, description: t.description, inLanguage: l, license: "https://creativecommons.org/licenses/by/4.0/", isAccessibleForFree: true, temporalCoverage: time, creator: { "@type": "Organization", name: "HYPEIBIZA", url: H }, sameAs: H + t.study[0], distribution: files.map((f) => ({ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `https://raw.githubusercontent.com/disable-0001/sneaker-price-data/main/${f}.csv` })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [[t.h1, t.short], ...t.faq].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  mkdirSync("docs/" + dir, { recursive: true });
  writeFileSync(`docs/${dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${dir}">
${Object.keys(L).map((k) => `<link rel="alternate" hreflang="${k}" href="${SITE}${L[k][0]}${path}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}${path}">
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(L).map(([k, [d, n]]) => k === l ? `<b>${n}</b>` : `<a href="${up}${d}${path}" lang="${k}" hreflang="${k}">${n}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
${body(l, t)}
<h2>${FAQ[l]}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul><li><a href="${H}${t.study[0]}">${esc(t.study[1])}</a></li><li><a href="${H}${HOME[l][0]}">${esc(HOME[l][1])}</a></li><li><a href="${up}${L[l][0]}">${esc(WAIT[l])}</a></li><li><a href="${up}${L[l][0]}${other}">${esc(o.h1)}</a></li><li><a href="${REPO}">${esc(DATA[l])}</a></li></ul>
</main>
<footer><p>${esc(WHO[l]).replace("HYPEIBIZA", `<a href="${H}${HOME[l][0]}">HYPEIBIZA</a>`)} <a href="${REPO}">GitHub</a></p></footer>
</body>
</html>
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...Object.keys(PAGES)].flatMap((p) => Object.values(L).map(([d]) => `<url><loc>${SITE}${d}${p}</loc></url>`)).join("\n")}\n</urlset>\n`);
// The answers name figures of the tables: stop when a table does not support them.
const is = (a, b) => { if (a !== b) throw new Error(`${a} is not ${b}`); }, at = (n) => lines.find((x) => String(x.line) === n), u = (n) => { const x = at(n); return `${n}:${x.from_usd}-${x.to_usd}:${x.change_pct}`; };
is(lines.length, 56); is(Math.max(...lines.map((x) => x.change_pct)), 28); is(lines.filter((x) => x.change_pct >= 27).length, 3);
is([u("Air Force 1 '07"), u("Air Jordan 1 Low"), u("Air Max 1"), u("Ultraboost"), u("550"), u("XT-6")].join(), "Air Force 1 '07:90-115:28,Air Jordan 1 Low:90-115:28,Air Max 1:110-140:27,Ultraboost:180-180:0,550:110-110:0,XT-6:190-180:-5");
const last = index.at(-1); is([last.year, Math.round(last.launch_usd - 100), Math.round(last.launch_eur - 100), Math.round(last.ipc_general - 100), index[3].up_pct].join(), "2025,14,13,22,65");
const w = (n) => shops.find((r) => r.shop === n).win_rate_pct; is([w("Zalando ES"), w("Zalando DE"), w("adidas"), w("Futbolfactory"), w("Foot District"), shops[0].win_share_pct].join(), "22.5,20.5,14.6,40.5,37.1,9.6");
is([cs.product_days, cs.products_all, cs.changed_pct, rates.find((r) => r.brand === "Vans").changed_pct, rates.find((r) => r.brand === "Jordan").changed_pct].join(), "607612,46288,79,90.2,64");
console.log("ok", lines.length, shops.length);
