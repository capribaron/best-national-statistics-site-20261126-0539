// NusaStat router and interactions.
//
//   #/                overview
//   #/population      population
//   #/economy         economy
//   #/people          people
//   #/regions         province table (sortable, searchable, downloadable)
//   #/about           about and sources
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { PROVINCES } from './data.js';
import { formatArea, formatDensity } from './format.js';
import { about, economy, overview, overviewChart, people, population, provinceRow, regions, sectorChart } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

const ROUTES = {
  '': { title: 'NusaStat · Indonesia in Numbers', render: overview },
  population: { title: 'Population · NusaStat', render: population },
  economy: { title: 'Economy · NusaStat', render: economy },
  people: { title: 'People · NusaStat', render: people },
  regions: { title: 'Regions · NusaStat', render: regions },
  about: { title: 'About · NusaStat', render: about },
};

function routeFromHash() {
  const match = location.hash.match(/^#\/([a-z]+)/);
  return match ? match[1] : '';
}

function render() {
  window.__shotReady = false;
  const route = routeFromHash();
  const page = ROUTES[route] ?? ROUTES[''];
  document.title = page.title;
  app.innerHTML = page.render();
  navLinks.forEach((a) => {
    const target = a.getAttribute('href') === '#/' ? '' : a.getAttribute('href').slice(2);
    a.classList.toggle('active', target === route);
  });
  wirePage(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Page-specific controls. Each page wires only its own controls, so a
// control never runs on a page that does not have it.
function wirePage(route) {
  if (route === '') wireOverviewChart();
  if (route === 'economy') wireSectorToggle();
  if (route === 'regions') wireRegionsTable();
}

// Overview: three buttons swap the chart in place.
function wireOverviewChart() {
  const chart = document.getElementById('overview-chart');
  const title = document.getElementById('overview-chart-title');
  const titles = {
    population: 'Population, 1971–2024',
    growth: 'Real GDP growth, 2020–2024',
    inflation: 'Inflation, year on year, 2020–2024',
  };
  document.querySelectorAll('.switcher [data-metric]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.switcher [data-metric]').forEach((b) => b.classList.remove('active'));
      button.classList.add('active');
      const metric = button.dataset.metric;
      chart.innerHTML = overviewChart(metric);
      title.textContent = titles[metric];
    });
  });
}

// Economy: the sector chart switches between share of GDP and Rp trillion.
function wireSectorToggle() {
  const chart = document.getElementById('sector-chart');
  document.querySelectorAll('.switcher [data-sector-unit]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.switcher [data-sector-unit]').forEach((b) => b.classList.remove('active'));
      button.classList.add('active');
      chart.innerHTML = sectorChart(button.dataset.sectorUnit);
    });
  });
}

// Regions: sortable columns, text search, island filter, CSV download.
function wireRegionsTable() {
  const rows = document.getElementById('province-rows');
  const count = document.getElementById('province-count');
  const search = document.getElementById('province-search');
  const island = document.getElementById('island-filter');
  const state = { sort: 'pop', dir: -1, query: '', island: '' };

  function density(p) {
    return (p.pop * 1000000) / p.area;
  }

  function visible() {
    const query = state.query.trim().toLowerCase();
    const list = PROVINCES.filter(
      (p) => (!state.island || p.island === state.island) && (!query || p.name.toLowerCase().includes(query)),
    );
    const key = state.sort;
    list.sort((a, b) => {
      const av = key === 'density' ? density(a) : a[key];
      const bv = key === 'density' ? density(b) : b[key];
      if (av < bv) return -1 * state.dir;
      if (av > bv) return 1 * state.dir;
      return 0;
    });
    return list;
  }

  function draw() {
    const list = visible();
    rows.innerHTML = list.map(provinceRow).join('');
    count.textContent =
      list.length === PROVINCES.length
        ? `${list.length} provinces`
        : `${list.length} of ${PROVINCES.length} provinces shown`;
    document.querySelectorAll('#province-table [data-sort]').forEach((button) => {
      const active = button.dataset.sort === state.sort;
      button.textContent = button.dataset.sortLabel ?? button.textContent.replace(/ [▲▼]$/, '');
      button.dataset.sortLabel = button.textContent;
      if (active) button.textContent += state.dir === 1 ? ' ▲' : ' ▼';
    });
  }

  document.querySelectorAll('#province-table [data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      if (state.sort === button.dataset.sort) state.dir *= -1;
      else {
        state.sort = button.dataset.sort;
        state.dir = button.dataset.sort === 'name' || button.dataset.sort === 'island' ? 1 : -1;
      }
      draw();
    });
  });
  search.addEventListener('input', () => {
    state.query = search.value;
    draw();
  });
  island.addEventListener('change', () => {
    state.island = island.value;
    draw();
  });
  document.getElementById('download-csv').addEventListener('click', () => {
    const lines = ['Province,Island group,Population (million),Area (km2),Density (per km2)'];
    for (const p of visible()) {
      lines.push(`"${p.name}","${p.island}",${p.pop.toFixed(2)},${p.area},${formatDensity(p.pop, p.area)}`);
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indonesia-provinces-2024.csv';
    a.click();
    URL.revokeObjectURL(url);
  });
  draw();
}

window.addEventListener('hashchange', render);
render();
