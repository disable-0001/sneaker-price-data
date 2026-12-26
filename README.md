# Sneaker price data for Europe

Open tables on sneaker prices in European online shops: real discounts, price gaps between shops, price changes, resale premiums and launch prices.
[HYPEIBIZA](https://hypeibiza.com/data), a price comparison site for sneakers, publishes the studies and maintains this repository.

**Look up a brand or model:** [Wait or buy now?](https://disable-0001.github.io/sneaker-price-data/) shows how often its prices fell or rose after 30 and 90 days. Also in [Spanish](https://disable-0001.github.io/sneaker-price-data/es/), [French](https://disable-0001.github.io/sneaker-price-data/fr/) and [German](https://disable-0001.github.io/sneaker-price-data/de/). `node build.mjs` writes this page from the tables.

More pages from the same tables, each in four languages: [launch price by model since 2019](https://disable-0001.github.io/sneaker-price-data/launch-price/) and [which sneaker shop is the cheapest](https://disable-0001.github.io/sneaker-price-data/cheapest-shop/).

Each table is a CSV file in UTF-8 with a header row. The tables hold results per shop, brand, country or period. They do not hold the raw price records.

| Study | Measured or published | Tables |
|---|---|---|
| [Christmas 2026 prices after Black Friday](#christmas-2026) | 17 December 2026 | 8 |
| [Real Black Friday 2026 discounts](#black-friday-2026) | 1 December 2026 | 6 |
| [Resale premium over the list price](#resale-prices) | 29 November 2026 | 3 |
| [The lowest price and your size](#size-price) | 26 November 2026 | 6 |
| [Price movement over 30 and 90 days](#price-movement) | 11 November 2026 | 3 |
| [Launch prices since 2019](#launch-price) | 5 November 2026 | 5 |
| [Price gap between shops](#price-spread) | 27 October 2026 | 5 |
| [Which shop is the cheapest](#cheapest-shop) | 27 October 2026 | 4 |
| [Crossed-out prices before Black Friday](#black-friday) | 27 October 2026 | 3 |
| [Delivery to the Spanish islands](#delivery) | 27 October 2026 | 4 |

Check a price yourself: the [real discount calculator](https://disable-0001.github.io/real-discount-checker/) compares a sale price with the earlier prices of the product ([Español](https://disable-0001.github.io/real-discount-checker/es/), [Português](https://disable-0001.github.io/real-discount-checker/pt/), [Français](https://disable-0001.github.io/real-discount-checker/fr/), [Deutsch](https://disable-0001.github.io/real-discount-checker/de/)).

## Use the data

```python
import pandas as pd
url = "https://raw.githubusercontent.com/disable-0001/sneaker-price-data/main/black-friday-2026/by_brand.csv"
df = pd.read_csv(url)
```

## Studies

### christmas-2026

**Christmas 2026 prices after Black Friday** (17 December 2026). 61,715 trainers that were on sale on Black Friday, measured again on 16 December at the same shop: 48% cost more, 18% cost less and 35% cost the same.

Method and charts: https://hypeibiza.com/data/christmas-2026

| File | Rows | Columns |
|---|---|---|
| [by_country.csv](christmas-2026/by_country.csv) | 3 | `country`, `shops`, `n`, `cheaper`, `same`, `dearer`, `cheaper5`, `dearer5`, `change_med`, `real_med_ref`, `real_med` |
| [by_shop.csv](christmas-2026/by_shop.csv) | 39 | `shop`, `country`, `panel`, `n`, `cheaper`, `same`, `dearer`, `cheaper5`, `dearer5`, `change_med`, `real_med_ref`, `real_med` |
| [by_sizes.csv](christmas-2026/by_sizes.csv) | 2 | `sizes`, `n`, `cheaper`, `same`, `dearer`, `cheaper5`, `dearer5`, `change_med`, `real_med_ref`, `real_med` |
| [by_stock.csv](christmas-2026/by_stock.csv) | 2 | `stock`, `n`, `cheaper`, `same`, `dearer`, `cheaper5`, `dearer5`, `change_med`, `real_med_ref`, `real_med` |
| [funnel.csv](christmas-2026/funnel.csv) | 1 | `black_friday_panel`, `with_later_price`, `with_later_tag` |
| [robustness.csv](christmas-2026/robustness.csv) | 1 | `n`, `dearer_pct`, `dearer_pct_leave_one_shop_out_min`, `dearer_pct_leave_one_shop_out_max`, `shops_equal_weight`, `dearer_pct_equal_weight`, `cheaper_pct_equal_weight`, `eur_change_med_dearer`, `eur_change_med_cheaper` |
| [tags.csv](christmas-2026/tags.csv) | 1 | `n`, `promised_med`, `real_med`, `real5` |
| [totals.csv](christmas-2026/totals.csv) | 3 | `measure`, `n`, `cheaper`, `same`, `dearer`, `cheaper5`, `dearer5`, `change_med`, `real_med_ref`, `real_med` |

### black-friday-2026

**Real Black Friday 2026 discounts** (1 December 2026). 66,791 trainers with a crossed-out price: the tag promised a median reduction of 30%, and the real saving against the October price was 12%.

Method and charts: https://hypeibiza.com/data/black-friday-2026

![Promised and real Black Friday 2026 reduction for 15 sneaker brands. Crocs: 21% promised, 20% real. adidas: 35% and 15%. Nike: 30% and 13%. Salomon: 24% and 0%.](notebooks/black-friday-2026-brands.png)

The notebook [Were Black Friday 2026 sneaker discounts real?](notebooks/black-friday-2026.ipynb) reads the tables with pandas and draws this chart, a control day without a campaign and the prices on 16 December.

| File | Rows | Columns |
|---|---|---|
| [by_brand.csv](black-friday-2026/by_brand.csv) | 15 | `brand`, `n`, `promised_med`, `real_med`, `new_low`, `below_med`, `at_med`, `dearer`, `real5` |
| [by_country.csv](black-friday-2026/by_country.csv) | 7 | `country`, `n`, `promised_med`, `real_med`, `new_low`, `below_med`, `at_med`, `dearer`, `real5` |
| [by_shop.csv](black-friday-2026/by_shop.csv) | 40 | `shop`, `country`, `n`, `promised_med`, `real_med`, `new_low`, `below_med`, `at_med`, `dearer`, `real5` |
| [by_stock.csv](black-friday-2026/by_stock.csv) | 2 | `stock`, `n`, `promised_med`, `real_med`, `new_low`, `below_med`, `at_med`, `dearer`, `real5` |
| [funnel.csv](black-friday-2026/funnel.csv) | 1 | `crossed_out`, `with_october`, `measured` |
| [totals.csv](black-friday-2026/totals.csv) | 3 | `measure`, `n`, `promised_med`, `real_med`, `new_low`, `below_med`, `at_med`, `dearer`, `real5` |

### resale-prices

**Resale premium over the list price** (29 November 2026). The typical premium of a resale pair over the US list price fell from 33% in 2022 to 12% in 2025. The 2021 figure (62%) is an estimate.

Method and charts: https://hypeibiza.com/data/resale-prices

| File | Rows | Columns |
|---|---|---|
| [by_brand.csv](resale-prices/by_brand.csv) | 6 | `brand`, `over_2021_pct`, `over_2025_pct`, `median_over_2021_pct`, `median_over_2025_pct` |
| [by_year.csv](resale-prices/by_year.csv) | 7 | `year`, `over_pct`, `payout_over_pct`, `median_over_pct`, `at_or_under_pct` |
| [new_releases.csv](resale-prices/new_releases.csv) | 7 | `year`, `over_pct`, `median_over_pct`, `at_or_under_pct` |

### size-price

**The lowest price and your size** (26 November 2026). 4,202 trainers at two or more shops: for 31.5% of them, the lowest price does not hold in men's EU 42 or women's EU 39. In that size the best offer costs a median 15.03 EUR more.

Method and charts: https://hypeibiza.com/data/size-price

| File | Rows | Columns |
|---|---|---|
| [gap_examples.csv](size-price/gap_examples.csv) | 3 | `product`, `line`, `size`, `lowest_eur`, `lowest_shop`, `size_eur`, `size_shop`, `extra_eur` |
| [low_shops.csv](size-price/low_shops.csv) | 15 | `shop`, `cases` |
| [sale_examples.csv](size-price/sale_examples.csv) | 3 | `shop`, `product`, `reduced_sizes`, `reduced_eur`, `full_sizes`, `all_sizes`, `full_eur` |
| [sale_sizes.csv](size-price/sale_sizes.csv) | 9 | `shop`, `eligible`, `any_reduced`, `most_full`, `only_one_reduced`, `most_full_pct` |
| [sale_summary.csv](size-price/sale_summary.csv) | 1 | `offers`, `any_reduced`, `most_full`, `top3_shops`, `top3_most_full`, `top3_pct` |
| [size_gap.csv](size-price/size_gap.csv) | 4 | `scope`, `products`, `dearer`, `dearer_pct`, `ten_or_more`, `median_extra_eur`, `low_shop_lacks_size` |

### price-movement

**Price movement over 30 and 90 days** (11 November 2026). 39,129 trainers at the same shop after 90 days: 40% fell in price by 1% or more, 38% rose and 22% held.

Method and charts: https://hypeibiza.com/data/price-movement

| File | Rows | Columns |
|---|---|---|
| [by_brand.csv](price-movement/by_brand.csv) | 20 | `brand`, `pairs_30d`, `fell_30d_pct`, `rose_30d_pct`, `median_30d_pct`, `pairs_90d`, `fell_90d_pct`, `rose_90d_pct`, `median_90d_pct` |
| [by_model.csv](price-movement/by_model.csv) | 50 | `model`, `pairs_30d`, `fell_30d_pct`, `rose_30d_pct`, `median_30d_pct`, `pairs_90d`, `fell_90d_pct`, `rose_90d_pct`, `median_90d_pct` |
| [summary.csv](price-movement/summary.csv) | 8 | `days`, `segment`, `pairs`, `fell_pct`, `held_pct`, `rose_pct`, `median_change_pct`, `mean_change_pct` |

### launch-price

**Launch prices since 2019** (5 November 2026). 56 trainer lines and 16,823 releases: a trainer in this basket launches 13% dearer in euros than in 2019. The table compares this with the consumer price index of INE.

Method and charts: https://hypeibiza.com/data/launch-price

| File | Rows | Columns |
|---|---|---|
| [by_brand.csv](launch-price/by_brand.csv) | 8 | `brand`, `from_year`, `to_year`, `lines`, `releases`, `change_usd_pct`, `change_eur_pct`, `ipc_calzado_change_pct`, `ipc_general_change_pct` |
| [by_line.csv](launch-price/by_line.csv) | 56 | `brand`, `line`, `from_year`, `to_year`, `from_eur`, `to_eur`, `change_eur_pct`, `from_usd`, `to_usd`, `change_pct`, `from_source`, `to_source`, `ipc_calzado_change_pct`, `ipc_general_change_pct`, `releases` |
| [coverage.csv](launch-price/coverage.csv) | 7 | `year`, `releases`, `left_out_special`, `lines`, `brands` |
| [index.csv](launch-price/index.csv) | 7 | `year`, `lines`, `up_pct`, `down_pct`, `launch_usd`, `launch_eur`, `ipc_calzado`, `ipc_general`, `usd_per_eur` |
| [list_prices.csv](launch-price/list_prices.csv) | 138 | `brand`, `line`, `year`, `usd`, `source_url` |

### price-spread

**Price gap between shops** (27 October 2026). 20,432 trainers at three or more shops: the dearest shop asks a median 38% more than the cheapest.

Method and charts: https://hypeibiza.com/data/price-spread

| File | Rows | Columns |
|---|---|---|
| [by_band.csv](price-spread/by_band.csv) | 5 | `band`, `products`, `median_gap_pct`, `median_gap_eur`, `median_to_mid_pct`, `median_to_mid_eur`, `share_gap_20` |
| [by_brand.csv](price-spread/by_brand.csv) | 20 | `brand`, `products`, `median_gap_pct`, `median_gap_eur`, `median_to_mid_pct`, `median_to_mid_eur`, `share_gap_20` |
| [by_category.csv](price-spread/by_category.csv) | 6 | `category`, `products`, `median_gap_pct`, `median_gap_eur`, `median_to_mid_pct`, `median_to_mid_eur`, `share_gap_20` |
| [by_country.csv](price-spread/by_country.csv) | 6 | `country`, `products`, `median_gap_pct`, `median_gap_eur`, `median_to_mid_pct`, `median_to_mid_eur`, `share_gap_20` |
| [summary.csv](price-spread/summary.csv) | 1 | `segment`, `products`, `median_gap_pct`, `median_gap_eur`, `median_to_mid_pct`, `median_to_mid_eur`, `share_gap_20`, `left_out_ratio` |

### cheapest-shop

**Which shop is the cheapest** (27 October 2026). 607,612 daily comparisons of 46,288 products: the most frequent winner has the lowest price in 9.6% of them.

Method and charts: https://hypeibiza.com/data/cheapest-shop

| File | Rows | Columns |
|---|---|---|
| [by_brand.csv](cheapest-shop/by_brand.csv) | 15 | `brand`, `products`, `changed_pct`, `median_leaders` |
| [by_country.csv](cheapest-shop/by_country.csv) | 6 | `country`, `appearances`, `wins`, `win_share_pct`, `win_rate_pct` |
| [by_shop.csv](cheapest-shop/by_shop.csv) | 11 | `shop`, `country`, `appearances`, `wins`, `win_share_pct`, `win_rate_pct` |
| [summary.csv](cheapest-shop/summary.csv) | 1 | `segment`, `product_days`, `products_all`, `shops`, `top_shop_share_pct`, `products`, `changed_pct`, `median_leaders` |

### black-friday

**Crossed-out prices before Black Friday** (27 October 2026). 68,413 reduced trainers: in 30% of cases the same shop sold the trainer for less in the 30 days before.

Method and charts: https://hypeibiza.com/data/black-friday

| File | Rows | Columns |
|---|---|---|
| [by_brand.csv](black-friday/by_brand.csv) | 15 | `brand`, `reduced`, `lower_before`, `same`, `lower_today` |
| [by_shop.csv](black-friday/by_shop.csv) | 16 | `shop`, `reduced`, `lower_before`, `same`, `lower_today` |
| [daily.csv](black-friday/daily.csv) | 28 | `day`, `products`, `below`, `below_pct` |

### delivery

**Delivery to the Spanish islands** (27 October 2026). 57 shops deliver to Spain. 10 of them say in writing that they deliver to the Canary Islands, and 22 exclude them.

Method and charts: https://hypeibiza.com/data/delivery

| File | Rows | Columns |
|---|---|---|
| [by_country.csv](delivery/by_country.csv) | 45 | `country`, `shops`, `verified`, `reviewed`, `offers_pct` |
| [by_region.csv](delivery/by_region.csv) | 4 | `region`, `es_shops`, `yes`, `implied_yes`, `no`, `unclear`, `offers_pct` |
| [by_status.csv](delivery/by_status.csv) | 3 | `status`, `shops` |
| [islands_review.csv](delivery/islands_review.csv) | 35 | `shop`, `canarias`, `baleares`, `ceuta`, `melilla`, `named_in_text`, `coded`, `why` |

## Related data

- [tiendas-zapatillas-envio-devoluciones](https://github.com/disable-0001/tiendas-zapatillas-envio-devoluciones): delivery costs, free delivery, returns and delivery to the Balearic and Canary Islands of 71 sneaker shops in Spain.
- [sneaker-size-charts](https://github.com/disable-0001/sneaker-size-charts): EU, US and UK size conversion tables for 15 sneaker brands.

## Limits

- The studies on shop prices describe the shops that HYPEIBIZA compares on the date of the study. They do not describe the full market.
- The studies on resale premiums and launch prices use US list prices.
- Each study is a fixed edition. New editions get a new folder, and old figures do not change.
- The rules for the measurements are on the [methodology page](https://hypeibiza.com/data/methodology).

## Licence and citation

The data is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You can use it, also for commercial work, if you name the source with a link.

> HYPEIBIZA, "Black Friday 2026: the tags promised 30%, the real saving was 12%", 1 December 2026, https://hypeibiza.com/data/black-friday-2026

The December 2026 edition of these files is archived on Zenodo: https://doi.org/10.5281/zenodo.25612021

Questions and corrections: open an issue or write to hello@hypeibiza.com.
