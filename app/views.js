// Page templates for NusaStat. Each function returns the HTML for one
// hash route, built from the figures in data.js. Values from the data
// files are trusted; anything typed by a visitor is never written into
// the page as HTML.

import { barChart, hbarChart, lineChart } from './charts.js';
import {
  AGE_STRUCTURE,
  COUNTRY,
  EMPLOYMENT,
  GROWTH_SERIES,
  HDI_SERIES,
  HUMAN_DEVELOPMENT,
  INFLATION_SERIES,
  KEY_FIGURES,
  POPULATION_SERIES,
  POVERTY_SERIES,
  PROVINCES,
  RELEASES,
  SECTORS,
  SOURCES,
  TRADE,
  TRADE_DESTINATIONS,
  UNEMPLOYMENT_SERIES,
} from './data.js';
import { formatArea, formatCount, formatDensity, formatMillions, formatPercent, formatRpTrillion, formatUsdBn } from './format.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function sourceNote(text) {
  return `<p class="source-note">Source: ${escape(text)}</p>`;
}

function kpiCard(figure) {
  return `<article class="kpi">
    <h3>${escape(figure.label)}</h3>
    <p class="kpi-value">${escape(figure.value)}</p>
    <p class="kpi-detail">${escape(figure.detail)}</p>
    <p class="kpi-source">${escape(figure.source)}</p>
  </article>`;
}

function chartCard(title, chartHtml, note) {
  return `<section class="card chart-card">
    <h2>${escape(title)}</h2>
    <div class="chart">${chartHtml}</div>
    ${note ? sourceNote(note) : ''}
  </section>`;
}

// The overview chart switcher: three buttons swap one chart in place.
// main.js wires the buttons; the container id is the hook it uses.
export function overviewChart(metric) {
  if (metric === 'growth') {
    return lineChart(GROWTH_SERIES, {
      title: 'Real GDP growth, 2020 to 2024',
      formatValue: (v) => `${v.toFixed(2)}%`,
      formatTick: (v) => `${v}%`,
    });
  }
  if (metric === 'inflation') {
    return lineChart(INFLATION_SERIES, {
      title: 'Inflation, year on year, 2020 to 2024',
      formatValue: (v) => `${v.toFixed(2)}%`,
      formatTick: (v) => `${v}%`,
    });
  }
  return barChart(POPULATION_SERIES, {
    title: 'Population of Indonesia, 1971 to 2024',
    formatValue: (v) => v.toFixed(1),
    formatTick: (v) => `${v}`,
  });
}

export function overview() {
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
<section class="hero">
  <p class="eyebrow">BPS — Statistics Indonesia · Figures to 2024</p>
  <h1>Indonesia in numbers</h1>
  <p class="lede">Population, the economy, people and the regions — the national
  statistics visitors ask for most, each with its source and year, in one place.</p>
  <p class="hero-facts"><strong>${formatMillions(281.6)}</strong> people ·
  <strong>Rp 22,139 trillion</strong> GDP · <strong>38</strong> provinces ·
  <strong>${formatCount(COUNTRY.areaKm2)} km²</strong></p>
</section>

<section class="kpi-grid" aria-label="Key figures">
  ${KEY_FIGURES.map(kpiCard).join('')}
</section>

<section class="card chart-card">
  <div class="card-head">
    <h2 id="overview-chart-title">Population, 1971–2024</h2>
    <div class="switcher" role="group" aria-label="Choose a series">
      <button type="button" data-metric="population" class="active">Population</button>
      <button type="button" data-metric="growth">GDP growth</button>
      <button type="button" data-metric="inflation">Inflation</button>
    </div>
  </div>
  <div class="chart" id="overview-chart">${overviewChart('population')}</div>
  ${sourceNote('BPS — Statistics Indonesia, Population Census and mid-year projections; GDP and CPI releases, 2020–2024.')}
</section>

<div class="two-col">
  <section class="card">
    <h2>Largest provinces</h2>
    ${hbarChart(
      topProvinces.map((p) => ({ label: p.name, value: p.pop })),
      { title: 'Largest provinces by population, 2024', formatValue: formatMillions },
    )}
    ${sourceNote('BPS mid-2024 projections, millions of people.')}
    <p><a class="button" href="#/regions">See all 38 provinces &rarr;</a></p>
  </section>
  <section class="card">
    <h2>Latest releases</h2>
    <ul class="releases">
      ${RELEASES.map((r) => `<li><strong>${escape(r.title)}</strong><span>${escape(r.date)} · ${escape(r.source)}</span></li>`).join('')}
    </ul>
    <p><a class="button" href="#/about">How the figures are compiled &rarr;</a></p>
  </section>
</div>`;
}

export function population() {
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  return `
<section class="page-head">
  <h1>Population</h1>
  <p class="lede">281.6 million people at mid-2024, growing about 1% a year — the
  fourth-largest population in the world, spread over 38 provinces.</p>
</section>

<section class="kpi-grid" aria-label="Population figures">
  ${kpiCard({ label: 'Population, mid-2024', value: '281.6 million', detail: 'BPS projection', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Population, Census 2020', value: '270.2 million', detail: 'Counted, September 2020', source: 'BPS, 2020' })}
  ${kpiCard({ label: 'Population density', value: '147 per km²', detail: 'National average, 2024', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Share on Java', value: '56.1%', detail: 'About 158 million people', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Urban population', value: '58.6%', detail: 'Living in urban areas', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Median age', value: '30 years', detail: 'Half the population is younger', source: 'UN WPP, 2024' })}
</section>

${chartCard(
  'Population, 1971–2024 (millions)',
  barChart(POPULATION_SERIES, {
    title: 'Population of Indonesia, 1971 to 2024',
    formatValue: (v) => v.toFixed(1),
    formatTick: (v) => `${v}`,
  }),
  'BPS — Statistics Indonesia, Population Censuses 1971–2020 and mid-2024 projection.',
)}

<div class="two-col">
  <section class="card">
    <h2>Age structure, 2024</h2>
    ${hbarChart(
      AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })),
      { title: 'Share of population by age group, 2024', formatValue: (v) => `${v.toFixed(1)}%`, maxValue: 100 },
    )}
    ${sourceNote('BPS mid-2024 projection; shares rounded. Seven in ten Indonesians are of working age.')}
  </section>
  <section class="card">
    <h2>Largest provinces, 2024</h2>
    ${hbarChart(
      topProvinces.map((p) => ({ label: p.name, value: p.pop })),
      { title: 'Largest provinces by population, 2024', formatValue: formatMillions },
    )}
    ${sourceNote('BPS mid-2024 projections, millions of people.')}
    <p><a class="button" href="#/regions">Full province table &rarr;</a></p>
  </section>
</div>`;
}

export function economy() {
  return `
<section class="page-head">
  <h1>Economy</h1>
  <p class="lede">GDP of Rp 22,139 trillion in 2024, growing 5.03% — manufacturing
  is the largest sector and China the largest export market.</p>
</section>

<section class="kpi-grid" aria-label="Economy figures">
  ${kpiCard({ label: 'GDP, 2024', value: 'Rp 22,139 trillion', detail: 'Current prices', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'GDP per capita', value: 'Rp 78.6 million', detail: 'About US$ 4,960, 2024', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Real growth', value: '5.03%', detail: '2024, year on year', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Exports', value: 'US$ 264.7 billion', detail: 'Goods, 2024', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Trade surplus', value: 'US$ 31.0 billion', detail: 'Exports minus imports, 2024', source: 'BPS, 2024' })}
  ${kpiCard({ label: 'Inflation', value: '1.57%', detail: 'Year on year, Dec 2024', source: 'BPS, 2024' })}
</section>

${chartCard(
  'Real GDP growth, 2020–2024 (%)',
  lineChart(GROWTH_SERIES, {
    title: 'Real GDP growth, 2020 to 2024',
    formatValue: (v) => `${v.toFixed(2)}%`,
    formatTick: (v) => `${v}%`,
  }),
  'BPS — Statistics Indonesia, GDP releases. Growth was negative in 2020, the pandemic year, and above 5% every year since 2022.',
)}

${chartCard(
  'Inflation, year on year, 2020–2024 (%)',
  lineChart(INFLATION_SERIES, {
    title: 'Inflation, year on year, 2020 to 2024',
    formatValue: (v) => `${v.toFixed(2)}%`,
    formatTick: (v) => `${v}%`,
  }),
  'BPS — Statistics Indonesia, CPI releases. Inflation peaked at 5.51% in 2022 and eased to 1.57% by December 2024.',
)}

<div class="two-col">
  <section class="card">
    <div class="card-head">
      <h2>Sectors of the economy, 2024</h2>
      <div class="switcher" role="group" aria-label="Sector units">
        <button type="button" data-sector-unit="share" class="active">Share of GDP</button>
        <button type="button" data-sector-unit="value">Rp trillion</button>
      </div>
    </div>
    <div class="chart" id="sector-chart">${sectorChart('share')}</div>
    ${sourceNote('BPS — Statistics Indonesia, GDP by industry, 2024.')}
  </section>
  <section class="card">
    <h2>Top export destinations, 2024</h2>
    ${hbarChart(
      TRADE_DESTINATIONS.map((d) => ({ label: d.country, value: d.value })),
      { title: 'Goods exports by destination, 2024', formatValue: formatUsdBn },
    )}
    ${sourceNote(`BPS — Statistics Indonesia, foreign trade 2024. Total exports ${TRADE.exports}; imports ${TRADE.imports}; surplus ${TRADE.surplus}.`)}
  </section>
</div>`;
}

// The sector chart has two units; main.js swaps them when the visitor
// switches the toggle. `unit` is 'share' or 'value'.
export function sectorChart(unit) {
  if (unit === 'value') {
    return hbarChart(
      SECTORS.map((s) => ({ label: s.name, value: s.value })),
      { title: 'Sectors of the economy, 2024, in Rp trillion', formatValue: formatRpTrillion },
    );
  }
  return hbarChart(
    SECTORS.map((s) => ({ label: s.name, value: s.share })),
    { title: 'Sectors of the economy, 2024, share of GDP', formatValue: (v) => `${v.toFixed(1)}%`, maxValue: 100 },
  );
}

export function people() {
  return `
<section class="page-head">
  <h1>People</h1>
  <p class="lede">Health, education and work: life expectancy of 74.15 years, an
  HDI of 75.02, and a poverty rate down to 8.57% in September 2024.</p>
</section>

<section class="kpi-grid" aria-label="People figures">
  ${HUMAN_DEVELOPMENT.map(kpiCard).join('')}
</section>

${chartCard(
  'Poverty rate, September, 2020–2024 (%)',
  lineChart(POVERTY_SERIES, {
    title: 'Poverty rate, 2020 to 2024',
    formatValue: (v) => `${v.toFixed(2)}%`,
    formatTick: (v) => `${v}%`,
  }),
  'BPS — Statistics Indonesia, Susenas. 24.06 million people lived below the poverty line in September 2024.',
)}

<div class="two-col">
  ${chartCard(
    'Unemployment rate, August, 2020–2024 (%)',
    lineChart(UNEMPLOYMENT_SERIES, {
      title: 'Open unemployment rate, 2020 to 2024',
      formatValue: (v) => `${v.toFixed(2)}%`,
      formatTick: (v) => `${v}%`,
    }),
    `BPS — Statistics Indonesia, Sakernas. Labour force ${EMPLOYMENT.labourForce}; employed ${EMPLOYMENT.employed}; unemployed ${EMPLOYMENT.unemployed} (${EMPLOYMENT.period}).`,
  )}
  ${chartCard(
    'Human Development Index, 2020–2024',
    lineChart(HDI_SERIES, {
      title: 'Human Development Index, 2020 to 2024',
      formatValue: (v) => v.toFixed(2),
      formatTick: (v) => `${v}`,
    }),
    'BPS — Statistics Indonesia. The index combines health, education and living standards; 70 and above counts as high.',
  )}
</div>`;
}

export function regions() {
  return `
<section class="page-head">
  <h1>Regions</h1>
  <p class="lede">All 38 provinces, mid-2024: population, land area and density.
  Sort any column, filter by island group, or search by name.</p>
</section>

<section class="card">
  <div class="table-tools">
    <label>Search <input id="province-search" type="search" placeholder="Type a province name…" autocomplete="off"></label>
    <label>Island group
      <select id="island-filter">
        <option value="">All groups</option>
        <option>Sumatra</option>
        <option>Java</option>
        <option>Bali &amp; Nusa Tenggara</option>
        <option>Kalimantan</option>
        <option>Sulawesi</option>
        <option>Maluku &amp; Papua</option>
      </select>
    </label>
    <button type="button" id="download-csv" class="button">Download table (CSV)</button>
  </div>
  <div class="table-wrap">
    <table id="province-table">
      <thead>
        <tr>
          <th><button type="button" data-sort="name">Province</button></th>
          <th><button type="button" data-sort="island">Island group</button></th>
          <th class="num"><button type="button" data-sort="pop">Population (million)</button></th>
          <th class="num"><button type="button" data-sort="area">Area (km²)</button></th>
          <th class="num"><button type="button" data-sort="density">Density (per km²)</button></th>
        </tr>
      </thead>
      <tbody id="province-rows"></tbody>
    </table>
  </div>
  <p id="province-count" class="table-count" aria-live="polite"></p>
  ${sourceNote('BPS — Statistics Indonesia, mid-2024 provincial projections. Density is population divided by land area. Provincial projections are published independently and do not sum exactly to the national projection of 281.6 million.')}
</section>`;
}

// One row of the province table. Density is computed here, in one place.
export function provinceRow(p) {
  return `<tr>
    <td>${escape(p.name)}</td>
    <td>${escape(p.island)}</td>
    <td class="num">${p.pop.toFixed(2)}</td>
    <td class="num">${formatArea(p.area)}</td>
    <td class="num">${formatDensity(p.pop, p.area)}</td>
  </tr>`;
}

export function about() {
  return `
<section class="page-head">
  <h1>About NusaStat</h1>
  <p class="lede">NusaStat gathers Indonesia's national statistics in one place so
  a visitor can find a figure, see where it came from, and use it.</p>
</section>

<section class="card">
  <h2>What this site is</h2>
  <p>NusaStat is an independent reference site. It is not affiliated with
  BPS — Statistics Indonesia or any government body. Every figure on the
  site names its source and year, and the figures are the ones BPS
  published in its releases and surveys.</p>
  <h2>How the figures are compiled</h2>
  <ul class="plain">
    <li><strong>Population:</strong> the 2020 Population Census for the census years, and BPS mid-year projections for 2024.</li>
    <li><strong>Economy:</strong> GDP at current and constant prices, and the consumer price index, as BPS released them.</li>
    <li><strong>People:</strong> the National Socio-Economic Survey (Susenas) for poverty, the Labour Force Survey (Sakernas) for unemployment, and the Human Development Index release.</li>
    <li><strong>Regions:</strong> BPS provincial mid-2024 projections for population, and official land areas for density.</li>
  </ul>
  <p>Figures were last compiled in November 2026. Where a figure is rounded,
  the page says so; where provincial projections do not sum exactly to the
  national total, the regions page explains why.</p>
</section>

<section class="card">
  <h2>Sources</h2>
  <table class="sources">
    <thead><tr><th>Source</th><th>Used for</th><th>Years</th></tr></thead>
    <tbody>
      ${SOURCES.map((s) => `<tr><td>${escape(s.name)}</td><td>${escape(s.what)}</td><td>${escape(s.years)}</td></tr>`).join('')}
    </tbody>
  </table>
</section>

<section class="card">
  <h2>Using the figures</h2>
  <p>Figures may be quoted with their source and year — for example,
  “Population 281.6 million (BPS, mid-2024)”. The regions table can be
  downloaded as a CSV from the regions page. This site works offline: all
  of its figures, text and charts are files of the site itself.</p>
</section>`;
}
