// NusaStat data: national statistics for Indonesia.
//
// Every figure comes from BPS — Statistics Indonesia, with its year.
// Provincial figures are BPS mid-2024 projections. BPS publishes the
// provincial projections independently, so they do not sum exactly to
// the national projection of 281.6 million; the gap is under 1%.

export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta',
  areaKm2: 1916907,
  provinces: 38,
  updated: 'November 2026',
};

export const KEY_FIGURES = [
  { label: 'Population', value: '281.6 million', detail: 'Mid-2024 projection', source: 'BPS, 2024' },
  { label: 'GDP', value: 'Rp 22,139 trillion', detail: 'Current prices, 2024', source: 'BPS, 2024' },
  { label: 'Economic growth', value: '5.03%', detail: 'Real GDP growth, 2024', source: 'BPS, 2024' },
  { label: 'Inflation', value: '1.57%', detail: 'Year on year, Dec 2024', source: 'BPS, 2024' },
  { label: 'Unemployment', value: '4.91%', detail: 'Open rate, Aug 2024', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '8.57%', detail: '24.06 million people, Sep 2024', source: 'BPS, 2024' },
];

export const POPULATION_SERIES = [
  { year: 1971, value: 119.2 },
  { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 },
  { year: 2000, value: 205.8 },
  { year: 2010, value: 237.6 },
  { year: 2020, value: 270.2 },
  { year: 2024, value: 281.6 },
];

export const GROWTH_SERIES = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const POVERTY_SERIES = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

export const HDI_SERIES = [
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 73.37 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Age structure, 2024 (BPS projection, rounded shares).
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.0, note: 'Children' },
  { group: '15–64 years', share: 69.3, note: 'Working age' },
  { group: '65 years and over', share: 6.7, note: 'Older people' },
];

export const EMPLOYMENT = {
  labourForce: '152.11 million',
  employed: '144.64 million',
  unemployed: '7.47 million',
  rate: '4.91%',
  period: 'August 2024',
};

export const HUMAN_DEVELOPMENT = [
  { label: 'Human Development Index', value: '75.02', detail: 'High human development, 2024', source: 'BPS, 2024' },
  { label: 'Life expectancy', value: '74.15 years', detail: 'At birth, 2024', source: 'BPS, 2024' },
  { label: 'Mean years of schooling', value: '9.0 years', detail: 'People aged 25 and over, 2024', source: 'BPS, 2024' },
  { label: 'Expected years of schooling', value: '13.2 years', detail: 'Children entering school, 2024', source: 'BPS, 2024' },
  { label: 'Adult literacy', value: '96.5%', detail: 'People aged 15 and over, 2023', source: 'BPS, 2023' },
  { label: 'Urban population', value: '58.6%', detail: 'Share living in urban areas, 2024', source: 'BPS, 2024' },
];

// Sectors as a share of GDP, 2024 (BPS). Values in Rp trillion are the
// shares applied to 2024 GDP of Rp 22,139 trillion.
export const SECTORS = [
  { name: 'Manufacturing', share: 19.0, value: 4206 },
  { name: 'Wholesale and retail trade', share: 13.0, value: 2867 },
  { name: 'Agriculture, forestry and fishing', share: 11.8, value: 2619 },
  { name: 'Construction', share: 9.9, value: 2201 },
  { name: 'Mining and quarrying', share: 8.4, value: 1866 },
  { name: 'All other sectors', share: 37.9, value: 8380 },
];

// Goods exports by destination, 2024 (BPS), US$ billion.
export const TRADE_DESTINATIONS = [
  { country: 'China', value: 66.5 },
  { country: 'United States', value: 26.5 },
  { country: 'Japan', value: 19.4 },
  { country: 'India', value: 17.0 },
  { country: 'Singapore', value: 13.2 },
];

export const TRADE = {
  exports: 'US$ 264.7 billion',
  imports: 'US$ 233.7 billion',
  surplus: 'US$ 31.0 billion',
  period: '2024',
};

// Provinces: population in millions and land area in km2, BPS mid-2024
// projections. Density is computed from these two figures.
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatra', pop: 5.55, area: 57956 },
  { name: 'North Sumatra', island: 'Sumatra', pop: 15.59, area: 72981 },
  { name: 'West Sumatra', island: 'Sumatra', pop: 6.08, area: 42013 },
  { name: 'Riau', island: 'Sumatra', pop: 6.98, area: 87024 },
  { name: 'Jambi', island: 'Sumatra', pop: 3.68, area: 50058 },
  { name: 'South Sumatra', island: 'Sumatra', pop: 8.92, area: 91592 },
  { name: 'Bengkulu', island: 'Sumatra', pop: 2.12, area: 19919 },
  { name: 'Lampung', island: 'Sumatra', pop: 9.32, area: 34624 },
  { name: 'Bangka Belitung Islands', island: 'Sumatra', pop: 1.53, area: 16424 },
  { name: 'Riau Islands', island: 'Sumatra', pop: 2.2, area: 8202 },
  { name: 'Jakarta', island: 'Java', pop: 10.56, area: 664 },
  { name: 'West Java', island: 'Java', pop: 50.35, area: 35378 },
  { name: 'Central Java', island: 'Java', pop: 37.89, area: 32801 },
  { name: 'Yogyakarta', island: 'Java', pop: 3.76, area: 3133 },
  { name: 'East Java', island: 'Java', pop: 41.81, area: 47803 },
  { name: 'Banten', island: 'Java', pop: 12.43, area: 9663 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.41, area: 5780 },
  { name: 'West Nusa Tenggara', island: 'Bali & Nusa Tenggara', pop: 5.6, area: 18572 },
  { name: 'East Nusa Tenggara', island: 'Bali & Nusa Tenggara', pop: 5.66, area: 47931 },
  { name: 'West Kalimantan', island: 'Kalimantan', pop: 5.82, area: 147307 },
  { name: 'Central Kalimantan', island: 'Kalimantan', pop: 2.81, area: 153564 },
  { name: 'South Kalimantan', island: 'Kalimantan', pop: 4.31, area: 38744 },
  { name: 'East Kalimantan', island: 'Kalimantan', pop: 4.06, area: 127347 },
  { name: 'North Kalimantan', island: 'Kalimantan', pop: 0.74, area: 72567 },
  { name: 'North Sulawesi', island: 'Sulawesi', pop: 2.74, area: 13892 },
  { name: 'Central Sulawesi', island: 'Sulawesi', pop: 3.15, area: 61841 },
  { name: 'South Sulawesi', island: 'Sulawesi', pop: 9.66, area: 46717 },
  { name: 'Southeast Sulawesi', island: 'Sulawesi', pop: 2.82, area: 38068 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.26, area: 11257 },
  { name: 'West Sulawesi', island: 'Sulawesi', pop: 1.55, area: 16787 },
  { name: 'Maluku', island: 'Maluku & Papua', pop: 1.98, area: 46914 },
  { name: 'North Maluku', island: 'Maluku & Papua', pop: 1.45, area: 31983 },
  { name: 'West Papua', island: 'Maluku & Papua', pop: 1.23, area: 64134 },
  { name: 'Southwest Papua', island: 'Maluku & Papua', pop: 0.62, area: 39123 },
  { name: 'Central Papua', island: 'Maluku & Papua', pop: 1.36, area: 61073 },
  { name: 'South Papua', island: 'Maluku & Papua', pop: 0.54, area: 117849 },
  { name: 'Highland Papua', island: 'Maluku & Papua', pop: 1.45, area: 51213 },
  { name: 'Papua', island: 'Maluku & Papua', pop: 1.07, area: 82680 },
];

export const RELEASES = [
  { title: 'Poverty rate falls to 8.57% in September 2024', date: 'Jan 2025', source: 'BPS' },
  { title: 'Economy grows 5.03% in 2024', date: 'Feb 2025', source: 'BPS' },
  { title: 'Exports reach US$ 264.7 billion in 2024', date: 'Jan 2025', source: 'BPS' },
  { title: 'Unemployment at 4.91% in August 2024', date: 'Nov 2024', source: 'BPS' },
  { title: 'Human Development Index reaches 75.02', date: 'Nov 2024', source: 'BPS' },
  { title: 'Inflation eases to 1.57% in December 2024', date: 'Jan 2025', source: 'BPS' },
];

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', what: 'Population, GDP, inflation, poverty, unemployment, HDI, trade', years: '2020–2024' },
  { name: 'Population Census 2020', what: 'Population counts for 1971–2020', years: '1971–2020' },
  { name: 'National Socio-Economic Survey (Susenas)', what: 'Poverty and household figures', years: '2020–2024' },
  { name: 'Labour Force Survey (Sakernas)', what: 'Employment and unemployment', years: '2020–2024' },
];
