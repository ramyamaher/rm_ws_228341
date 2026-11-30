// Which video titles belong to which place. A title can match several places
// ("Basel to Zurich" counts for both). `re` is case-insensitive; `cs` is an extra,
// case-sensitive pattern (for "LA", which must not match "la" in French or Spanish titles).
// When a new city appears on the channel, add a line here; the daily run lists every
// title that matched nothing, so new places are easy to spot in the Actions log.
export const RULES = [
  ['Tokyo', 'Japan', 35.68, 139.69, 'tokyo|ginza|asakusa|odaiba|shibuya|roppongi|hiro-?o|skytree|japan.s tallest tower|dawn cafe'],
  ['Osaka', 'Japan', 34.69, 135.5, 'osaka|dotonbori|church of light'],
  ['Kyoto', 'Japan', 35.01, 135.77, 'kyoto'],
  ['Mount Fuji', 'Japan', 35.36, 138.73, 'mount fuji|fujisan'],
  ['Nara', 'Japan', 34.685, 135.805, '^nara '],
  ['Bucharest', 'Romania', 44.43, 26.1, 'bucharest'],
  ['Berlin', 'Germany', 52.52, 13.405, 'berlin|alexanderplatz|spittelmarkt|gleisdreieck|köpenick|neue nationalgalerie|volkspark am weinberg|babylon'],
  ['Dessau', 'Germany', 51.835, 12.246, 'dessau'],
  ['Cologne', 'Germany', 50.94, 6.96, 'cologne|köln'],
  ['Hamburg', 'Germany', 53.55, 9.99, 'hamburg|elbphilharmonie'],
  ['Munich', 'Germany', 48.137, 11.575, 'munich|isar'],
  ['Cottbus', 'Germany', 51.76, 14.33, 'cottbus'],
  ['Weil am Rhein', 'Germany', 47.59, 7.62, 'weil am rhein|vitra'],
  ['Wörthsee', 'Germany', 48.07, 11.2, 'wörthsee'],
  ['Basel', 'Switzerland', 47.56, 7.59, 'basel|fasnacht|roche towers|tinguely'],
  ['Zurich', 'Switzerland', 47.37, 8.54, 'zurich|freitag'],
  ['Geneva', 'Switzerland', 46.2, 6.14, 'geneva'],
  ['Lucerne', 'Switzerland', 47.05, 8.31, 'luzern|lucerne'],
  ['Arosa', 'Switzerland', 46.78, 9.68, 'arosa'],
  ['Flims', 'Switzerland', 46.836, 9.284, 'flims'],
  ['Bern', 'Switzerland', 46.95, 7.45, 'bern\\b'],
  ['Döttingen', 'Switzerland', 47.57, 8.26, 'döttingen'],
  ['Belgrade', 'Serbia', 44.79, 20.45, 'belgrade'],
  ['San Francisco', 'United States', 37.77, -122.42, 'san francisco'],
  ['New York', 'United States', 40.71, -74.01, 'new york|nyc|manhattan|brooklyn|roosevelt island|central park|high ?line|little island|vessel|gotham|broadway|sotheby|columbia university|rockefeller|550 madison|trade center|5th avenue|pastrami|jfk|printemps|ny subway'],
  ['Washington, D.C.', 'United States', 38.9, -77.04, 'washington d\\.?c'],
  ['Alexandria', 'United States', 38.8, -77.05, 'alexandria'],
  ['Los Angeles', 'United States', 34.05, -118.24, 'los angeles|hollywood|lacma|walt disney|the broad|schindler|culver', '\\bLA\\b'],
  ['Malibu', 'United States', 34.045, -118.565, 'malibu'],
  ['Santa Monica', 'United States', 34.02, -118.49, 'santa monica'],
  ['San Diego', 'United States', 32.72, -117.16, 'san diego'],
  ['La Jolla', 'United States', 32.84, -117.27, 'la jolla'],
  ['Miami', 'United States', 25.76, -80.19, 'miami'],
  ['Fort Lauderdale', 'United States', 26.12, -80.14, 'fort ?lauderdale|florida’s iguanas|animals i saw in florida|#florida'],
  ['Portland', 'United States', 45.52, -122.68, 'portland'],
  ['Clovis', 'United States', 36.83, -119.7, 'clovis'],
  ['Olney', 'United States', 39.15, -77.07, 'olney'],
  ['Redwood National Park', 'United States', 41.21, -124, 'redwood'],
  ['Gibraltar', 'Gibraltar | UK', 36.14, -5.35, 'gibraltar|macaques'],
  ['Cahir', 'Ireland', 52.375, -7.925, 'cahir'],
  ['Pristina', 'Kosovo', 42.66, 21.17, 'pristina|kosovo'],
  ['Andorra la Vella', 'Andorra', 42.51, 1.52, 'andorra'],
  ['Zagreb', 'Croatia', 45.81, 15.98, 'zagreb'],
  ['Rovinj', 'Croatia', 45.08, 13.64, 'rovinj'],
  ['London', 'England | UK', 51.507, -0.128, 'london|tate modern|elizabeth line|v&a east'],
  ['Glasgow', 'Scotland | UK', 55.86, -4.25, 'glasgow|rangers vs celtic'],
  ['Edinburgh', 'Scotland | UK', 55.95, -3.19, 'edinburgh'],
  ['Newcastle', 'England | UK', 54.97, -1.61, 'newcastle'],
  // ready for the first videos from Wales and Northern Ireland
  ['Cardiff', 'Wales | UK', 51.48, -3.18, 'cardiff'],
  ['Belfast', 'Northern Ireland | UK', 54.597, -5.93, 'belfast'],
  ['Ronchamp', 'France', 47.7, 6.62, 'ronchamp'],
  ['Nantes', 'France', 47.22, -1.55, 'nantes'],
  ['Paris', 'France', 48.857, 2.352, 'paris|pompidou|louis vuitton'],
  ['Mulhouse', 'France', 47.75, 7.34, 'mulhouse'],
  ['Arles', 'France', 43.68, 4.63, 'arles'],
  ['Nîmes', 'France', 43.84, 4.36, 'nîmes|jardins? de la fontaine|temple of diane|maison carrée'],
  ['Montreuil', 'France', 48.86, 2.44, 'montreuil'],
  ['Colmar', 'France', 48.08, 7.36, 'colmar'],
  ['Marseille', 'France', 43.3, 5.37, 'marseille'],
  ['Cannes', 'France', 43.55, 7.02, 'cannes'],
  ['Huningue', 'France', 47.59, 7.58, 'huningue'],
  ['Barcelona', 'Spain', 41.39, 2.17, 'barcelona'],
  ['Liencres', 'Spain', 43.45, -3.93, 'liencres|san juan de la canal'],
  ['Santander', 'Spain', 43.46, -3.81, 'santander|magdalena|centro botín'],
  ['Bilbao', 'Spain', 43.26, -2.93, 'bilbao|azkuna'],
  ['Santoña', 'Spain', 43.44, -3.46, 'santoña'],
  ['Algeciras', 'Spain', 36.13, -5.45, 'algeciras'],
  ['Tarifa', 'Spain', 36.01, -5.6, 'tarifa'],
  ['Varosha', 'Cyprus', 35.11, 33.95, 'varosha'],
  ['Nicosia', 'Cyprus', 35.17, 33.36, 'nicosia'],
  ['Rimini', 'Italy', 44.06, 12.57, 'rimini'],
  ['Florence', 'Italy', 43.77, 11.26, 'florence'],
  ['Milan', 'Italy', 45.46, 9.19, 'milan'],
  ['Siwa', 'Egypt', 29.2, 25.52, 'siwa'],
  ['Giza', 'Egypt', 29.98, 31.13, 'giza'],
  ['Cairo', 'Egypt', 30.04, 31.24, 'cairo'],
  ['Marrakech', 'Morocco', 31.63, -8, 'marrakech'],
  ['Rabat', 'Morocco', 34.02, -6.84, 'rabat'],
  ['Fes', 'Morocco', 34.03, -5, '\\bfes\\b'],
  ['Tangier', 'Morocco', 35.76, -5.83, 'tangier'],
  ['Lagos', 'Portugal', 37.1, -8.67, 'lagos'],
  ['Lisbon', 'Portugal', 38.72, -9.14, 'lisbon|lisboa'],
  ['Almada', 'Portugal', 38.68, -9.16, 'almada'],
  ['Faro', 'Portugal', 37.02, -7.93, 'faro'],
  ['Cabo da Roca', 'Portugal', 38.78, -9.5, 'cabo da roca'],
  ['Kraków', 'Poland', 50.06, 19.94, 'krakow|kraków'],
  ['Wrocław', 'Poland', 51.11, 17.03, 'wrocław|wroclaw'],
  ['Reykjavík', 'Iceland', 64.15, -21.94, 'reykjavik|hallgrimskirkja|harpa|puffins'],
  ['Gullfoss', 'Iceland', 64.33, -20.12, 'gullfoss'],
  ['Geysir', 'Iceland', 64.31, -20.3, 'geysir'],
  ['Þingvellir', 'Iceland', 64.26, -21.13, 'thingvellir'],
  ['Flúðir', 'Iceland', 64.14, -20.31, 'secret lagoon'],
  ['Keflavík', 'Iceland', 63.99, -22.62, 'keflevik|keflavik'],
  ['Seljalandsfoss', 'Iceland', 63.62, -19.99, 'seljalandsfoss'],
  ['Tallinn', 'Estonia', 59.44, 24.75, 'tallinn|kadriorg'],
  ['Helsinki', 'Finland', 60.17, 24.94, 'helsinki'],
  ['San Marino', 'San Marino', 43.94, 12.45, 'san marino'],
  ['Luxembourg', 'Luxembourg', 49.61, 6.13, 'luxembourg'],
  ['Monaco', 'Monaco', 43.74, 7.42, 'monaco'],
  ['Sofia', 'Bulgaria', 42.7, 23.32, 'sofia'],
  ['Plovdiv', 'Bulgaria', 42.14, 24.75, 'plovdiv'],
  ['Varna', 'Bulgaria', 43.21, 27.91, 'varna'],
  ['Skopje', 'North Macedonia', 42, 21.43, 'skopje'],
  ['Oslo', 'Norway', 59.91, 10.75, 'oslo'],
];

// Playlist titles on the channel that are not simply the country's name.
// The UK is counted as its four countries plus Gibraltar, as on the channel's playlists.
export const PLAYLIST_ALIASES = { USA: 'United States', Gibraltar: 'Gibraltar | UK', Wales: 'Wales | UK', 'Northern Ireland': 'Northern Ireland | UK' };

// Locations set on videos that OpenStreetMap finds in the wrong spot by their name alone, keyed
// by the name YouTube shows above the title: [name on the map, country, lat, lon]. These win
// over the lookup; a region given its city's name counts with that city.
export const PLACE_FIXES = {
  'Gleisdreieck - Skatepark': ['Gleisdreieck - Skatepark', 'Germany', 52.4975, 13.3745],
  'Twin Peaks': ['Twin Peaks', 'United States', 37.7544, -122.4477],
  'The Green Arcade': ['The Green Arcade', 'United States', 37.7733, -122.4235],
  'Santa Monica Beach': ['Santa Monica Beach', 'United States', 34.0094, -118.4973],
  'Sankt Jakob': ['Sankt Jakob', 'Switzerland', 47.539, 7.62],
  'Metropolitan City of Florence': ['Florence', 'Italy', 43.7698, 11.2556],
  'Province of Rimini': ['Rimini', 'Italy', 44.0594, 12.5684],
  'Florida': ['Florida', 'United States', 27.7568, -81.464],
};

// Places the map counts for another city than OpenStreetMap gives, keyed by the name YouTube shows; null keeps the
// place itself (a spot outside any city)
// Single videos whose location is too general (a whole country) but whose place is clear: video id -> [city, country]
export const VIDEO_FIXES = {
  suOtCqFrW3E: ['Nicosia', 'Cyprus'],   // Nicosia's Division Seen from Above (tagged "Cyprus")
};

export const CITY_FIXES = {
  'The Getty Villa': 'Malibu',
  'Cahir Castle': 'Cahir',
  'Cabo da Roca': 'Sintra',
  'Keflavík International Airport': 'Keflavík',
  'Secret Lagoon': 'Flúðir',
  'Florida': null,
  'District of Columbia': 'Washington',
  'Sankt Jakob': 'Basel',
  'St. Jakob-Park': 'Basel',
};

// City names as the map shows them, where OpenStreetMap's official name is longer or in another language
export const CITY_NAMES = {
  'Dessau-Roßlau': 'Dessau', 'Cottbus - Chóśebuz': 'Cottbus', 'City of Edinburgh': 'Edinburgh', 'City of Zagreb': 'Zagreb',
  'Gazimağusa': 'Famagusta', 'Krakow': 'Kraków', 'Reykjavik': 'Reykjavík', 'Fez': 'Fes', 'Zurich': 'Zürich', '6th of October': '6th of October City',
};

// Cities OpenStreetMap splits into cities of their own: Tokyo's 23 wards and London's boroughs count as Tokyo and London
const TOKYO = 'Tokyo', LONDON = 'London';
export const CITY_PARTS = Object.fromEntries([
  ...['Chiyoda', 'Chuo', 'Chūō', 'Minato', 'Shinjuku', 'Bunkyo', 'Bunkyō', 'Taito', 'Taitō', 'Sumida', 'Koto', 'Kōtō', 'Shinagawa', 'Meguro', 'Ota', 'Ōta', 'Setagaya',
    'Shibuya', 'Nakano', 'Suginami', 'Toshima', 'Toshima', 'Kita', 'Arakawa', 'Itabashi', 'Nerima', 'Adachi', 'Katsushika', 'Edogawa'].map((w) => [w, TOKYO]),
  ...['City of London', 'City of Westminster', 'Westminster', 'Camden', 'Islington', 'Hackney', 'Tower Hamlets', 'Southwark', 'Lambeth', 'Wandsworth',
    'Hammersmith and Fulham', 'Royal Borough of Kensington and Chelsea', 'Kensington and Chelsea', 'Greenwich', 'Royal Borough of Greenwich', 'Lewisham',
    'Newham', 'Haringey', 'Brent', 'Ealing', 'Hounslow', 'Richmond upon Thames', 'London Borough of Richmond upon Thames', 'Kingston upon Thames',
    'Merton', 'Sutton', 'Croydon', 'Bromley', 'Bexley', 'Havering', 'Barking and Dagenham', 'Redbridge', 'Waltham Forest', 'Enfield', 'Barnet',
    'Harrow', 'Hillingdon'].map((b) => [b, LONDON]),
]);
