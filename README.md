# Seattle Public Transit Accessibility Dashboard

**[View the live dashboard](https://dvillas509.github.io/King-County-Accessiblity/)**

An interactive web map for exploring bus stops and Link light rail stations across Seattle's neighborhoods. It is meant for commuters, residents and local policymakers interested in where transit access could be improved.

## Features
- Toggle map layers for bus stops and light rail stations
- Click a stop to see 5, 10 and 15 minute walking distances
- Click a bus stop to see its accessibility score
- Chart of bus stops by accessibility score
- Neighborhood boundaries and labels

## Methods
Data was cleaned and revised using SQL and Esri ArcGIS, then used as GeoJSON in the web map.

<!-- TO ADD: the cleaning steps you ran in SQL and ArcGIS. This note is hidden on GitHub's rendered page. -->

### Accessibility score (bus stops only)
| Criterion | Points |
|---|---|
| Listed as accessible | 2 |
| Has at least one shelter | 1 |
| Has a bike rack | 1 |

Stops listed as limited, not accessible or unknown receive no accessibility points.

### Walking distances
Turf.js draws circles of 0.4, 0.8 and 1.2 km around a selected stop, representing walks of about 5, 10 and 15 minutes.

## What we found
Out of 2,626 bus stops in the dataset:

| Score | Stops | Share |
|---|---|---|
| 3 | 868 | 33% |
| 2 | 1,626 | 62% |
| 1 | 11 | under 1% |
| 0 | 121 | 5% |

- **Most stops are listed as accessible:** about 95%.
- **Shelter is the biggest gap:** about 67% of stops have none.
- **No stop scores a 4:** the data lists no bike racks at any stop. This may reflect incomplete records, so it is worth verifying.

## Limitations
- Walking distances are straight-line circles, not routes along streets, so actual walks may be longer.
- Light rail stations are not scored because the data has no accessibility, shelter or bike rack fields.
- The findings describe all stops in the dataset and do not yet compare neighborhoods.

## Future work
- Compare shelter coverage by neighborhood
- Score light rail stations using verified information
- Add transit routes and census demographic data

## Built with
HTML, CSS, JavaScript, Mapbox GL JS, Turf.js, C3.js and D3.js. The map uses the Web Mercator projection (EPSG:3857).

## Data sources
- [King County bus stops](https://gis-kingcounty.opendata.arcgis.com/datasets/4af32639372044f0b3256c8d0e0f40a7_0/explore)
- [Light rail stations](https://data-seattlecitygis.opendata.arcgis.com/datasets/light-rail-stations-1/about)
- [Seattle neighborhoods](https://data-seattlecitygis.opendata.arcgis.com/datasets/b4a142f592e94d39a3bf787f3c112c1d_0/explore)

## Credits
Originally a University of Washington group project by Naod Alemu, Mila Bojanic, Billy Le and Daniel Villasenor. This version was updated by Daniel Villasenor. [Original dashboard]([https://milaboj.github.io/publicTransitDashboard/index.html](https://github.com/milaboj/publicTransitDashboard))
