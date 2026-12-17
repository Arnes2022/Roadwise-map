# Roadwise: maps with live traffic (prototype)

A one-file web app (`index.html`). Open it in Chrome, Edge, Firefox or Safari. Nothing to install.

## What it does today
- **Map, Satellite and Night views**, plus a **3D button** that tilts the map with real mountains and 3D buildings.
- **Preview your drive in 3D**: fly along the route before you leave.
- Remembers your recent places, with quick tips for first-time users.
- **Works offline**: the app opens without internet. Save the map on screen or along a route (Offline tab), and your last route with its directions stays available.
- **Favourite routes** (☆ on a route) are always kept on the device, and their map is downloaded for offline use.
- **Suggestions**: the home screen suggests your favourites, your last trip, and trips you make often or usually make at this time of day.
- **Install it** like an app: in Chrome use "Install app", or on iPhone use Share, then "Add to Home Screen".
- Search places, or right-click / long-press the map for "directions from/to here". Drag pins to adjust.
- Up to 3 routes compared side by side: time, arrival, traffic delay, distance, fuel litres, fuel cost and CO₂.
- Live traffic flow on the map, live incidents (crashes, closures, roadworks) and jams highlighted on your route *(needs a free TomTom key)*.
- **Best time to leave**: checks predicted traffic for the next 3 hours and tells you when to go *(TomTom key)*.
- **Along the way**: fuel, EV chargers (with socket types), food, toilets, parking and rest areas near the route, sorted by where they are on the trip.
- **Weather on the way**: forecast at each point *at the time you'll pass it*, with ice, fog, storm and wind warnings.
- **Driver reports**: crash, police, hazard, roadworks, closure, jam, flooding, speed camera, pothole. Reports fade after 3 hours unless someone confirms them.
- Avoid tolls, motorways or ferries *(TomTom key)*. Your fuel price, car consumption and currency are in Settings.

## Turning on live traffic
1. Make a free account at developer.tomtom.com and copy your API key (free tier: 2,500 requests a day).
2. In the app, click ⚙ and paste the key. It is stored only in that browser.

Without a key, routing uses the free OSRM server (no traffic data).

## Data sources
Map: OpenFreeMap / OpenStreetMap · Routing: OSRM, or TomTom with a key · Search: Photon · Traffic, incidents, along-route search: TomTom · Places without a key: Overpass (OpenStreetMap; it can be slow when busy) · Weather: Open-Meteo · Satellite: Esri World Imagery · 3D terrain: Mapzen/AWS elevation tiles.

## Next steps to make it a real product
1. **Host it** (GitHub Pages, Netlify or Vercel) so it opens from a link on any phone.
2. **Shared driver reports**: a small backend (e.g. Supabase) so reports reach every driver, with voting and spam protection.
3. **Turn-by-turn navigation mode**: follow GPS, reroute when you leave the route or traffic changes, voice prompts.
4. **Phone app**: wrap it with Capacitor or rebuild in React Native for background GPS, CarPlay and Android Auto.
5. **Own routing server** (Valhalla or GraphHopper) for trucks, bikes, EV range-aware routing and no rate limits.
6. **Ideas that go beyond Google and Apple**: EV range planning with charger availability, a trip cost split with friends, parking availability, saved commutes with a morning "leave now" alert, and a privacy-first design with no tracking.

Being "better than Google Maps" overall would take years of data and a large team. Roadwise can win in a niche first: for example, the best app for EV road trips, or for commuters who want to know when to leave.
