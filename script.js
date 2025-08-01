// Chennai center coordinates
const chennaiCenter = [13.0827, 80.2707];
// Expanded heat and cool spots (parks, dams, more hot/cool places)
const heatSpots = [
    { name: "T. Nagar", coords: [13.0418, 80.2337], hri: 'High' },
    { name: "Guindy", coords: [13.0067, 80.2206], hri: 'Medium' },
    { name: "Saidapet", coords: [13.0291, 80.2209], hri: 'High' },
    { name: "Parrys Corner", coords: [13.0902, 80.2875], hri: 'Medium' },
    { name: "Washermanpet", coords: [13.1191, 80.2784], hri: 'High' },
    { name: "Koyambedu Market", coords: [13.0702, 80.2170], hri: 'High' },
    { name: "Central Railway Station", coords: [13.0822, 80.2757], hri: 'High' },
    { name: "Perambur", coords: [13.1205, 80.2337], hri: 'Medium' },
    { name: "Velachery", coords: [12.9784, 80.2214], hri: 'Medium' },
    { name: "Adyar", coords: [13.0067, 80.2550], hri: 'Medium' },
    { name: "Egmore", coords: [13.0827, 80.2627], hri: 'High' },
    { name: "Poonamallee", coords: [13.0487, 80.1107], hri: 'Medium' },
    { name: "Ambattur", coords: [13.1143, 80.1480], hri: 'Medium' },
    { name: "Mylapore", coords: [13.0336, 80.2676], hri: 'Medium' }
];
const coolSpots = [
    { name: "Marina Beach", coords: [13.0500, 80.2824], infra: 'Blue', hri: 'Low' },
    { name: "Guindy National Park", coords: [13.0066, 80.2209], infra: 'Green', hri: 'Low' },
    { name: "Semmozhi Poonga", coords: [13.0524, 80.2496], infra: 'Green', hri: 'Low' },
    { name: "Chetpet Eco Park", coords: [13.0732, 80.2425], infra: 'Blue', hri: 'Low' },
    { name: "Anna Nagar Tower Park", coords: [13.0878, 80.2170], infra: 'Green', hri: 'Low' },
    { name: "Arignar Anna Zoological Park", coords: [12.8797, 80.0810], infra: 'Green', hri: 'Low' },
    { name: "Madhavaram Botanical Garden", coords: [13.1541, 80.2312], infra: 'Green', hri: 'Low' },
    { name: "Chembarambakkam Dam", coords: [13.0106, 80.0267], infra: 'Blue', hri: 'Low' },
    { name: "Red Hills Lake", coords: [13.2000, 80.1840], infra: 'Blue', hri: 'Low' },
    { name: "Natesan Park", coords: [13.0422, 80.2339], infra: 'Green', hri: 'Low' },
    { name: "Tholkappia Poonga", coords: [13.0212, 80.2757], infra: 'Green', hri: 'Low' },
    { name: "Pulicat Lake", coords: [13.4200, 80.3200], infra: 'Blue', hri: 'Low' },
    { name: "Vandalur Reserve Forest", coords: [12.8925, 80.0817], infra: 'Green', hri: 'Low' }
];

// Placeholder for real-time urban heat mapping (satellite/IoT)
function addHeatmapLayer() {
    // Example: Simulate with random points (replace with real data)
    if (!window.L.heatLayer) return;
    const points = [
        [13.05, 80.25, 0.7], [13.08, 80.28, 0.8], [13.10, 80.22, 0.6],
        [13.12, 80.27, 0.9], [13.03, 80.24, 0.5], [13.09, 80.26, 0.7]
    ];
    L.heatLayer(points, { radius: 38, blur: 22, gradient: {0.4: '#56ccf2', 0.65: '#fbc531', 1: '#ff3b30'} }).addTo(map);
}

// Initialize map
const map = L.map('map', {
    center: chennaiCenter,
    zoom: 12,
    zoomControl: false,
    attributionControl: false
});

// Add tile layer (Google Maps-like style)
L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Add zoom control at bottom right
L.control.zoom({ position: 'bottomright' }).addTo(map);

// Add heat spots with animated pulsing effect and HRI
const heatMarkers = [];
heatSpots.forEach(spot => {
    const icon = L.divIcon({
        className: 'pulse',
        html: '<div style="width:24px;height:24px;border-radius:50%;background:#ff3b30;box-shadow:0 0 16px #ff3b30aa;"></div>',
        iconSize: [24,24],
        iconAnchor: [12,12]
    });
    const hriClass = spot.hri === 'High' ? 'high' : (spot.hri === 'Medium' ? 'medium' : 'low');
    const marker = L.marker(spot.coords, { icon })
        .bindPopup(`<b>Heat Spot:</b> ${spot.name}<br><span class='hri-badge ${hriClass}'>HRI: ${spot.hri}</span>`)
        .addTo(map);
    heatMarkers.push(marker);
});

// Add cool spots with animated pulsing effect, infra, and HRI
const coolMarkers = [];
coolSpots.forEach(spot => {
    let iconHtml = '';
    if (spot.infra === 'Green') {
        iconHtml = `<div class="infra-marker"><svg viewBox='0 0 20 20'><ellipse cx='10' cy='14' rx='7' ry='4' fill='#10b981'/><ellipse cx='10' cy='8' rx='5' ry='7' fill='#34d399'/></svg></div>`;
    } else if (spot.infra === 'Blue') {
        iconHtml = `<div class="infra-marker"><svg viewBox='0 0 20 20'><ellipse cx='10' cy='14' rx='7' ry='4' fill='#2563eb'/><ellipse cx='10' cy='8' rx='5' ry='7' fill='#60a5fa'/></svg></div>`;
    }
    const icon = L.divIcon({
        className: 'pulse cool',
        html: iconHtml,
        iconSize: [26,26],
        iconAnchor: [13,13]
    });
    const hriClass = spot.hri === 'High' ? 'high' : (spot.hri === 'Medium' ? 'medium' : 'low');
    const marker = L.marker(spot.coords, { icon })
        .bindPopup(`<b>Cool Spot:</b> ${spot.name}<br><span class='hri-badge ${hriClass}'>HRI: ${spot.hri}</span><br><b>Infra:</b> ${spot.infra}`)
        .addTo(map);
    coolMarkers.push(marker);
});


// Add geocoding search box for any place/address (Leaflet Control Geocoder)
if (typeof L.Control.Geocoder === 'undefined') {
    alert('Leaflet Control Geocoder plugin not loaded.');
} else {
    const geocoder = L.Control.geocoder({
        defaultMarkGeocode: false,
        position: 'topleft',
        placeholder: 'Search any place or address...',
        suggestTimeout: 300
    }).addTo(map);

    // Add creative style to the search box
    const searchBox = document.querySelector('.leaflet-control-geocoder');
    if (searchBox) {
        searchBox.style.boxShadow = '0 4px 18px #2563eb33';
        searchBox.style.borderRadius = '12px';
        searchBox.style.background = 'rgba(255,255,255,0.95)';
        searchBox.style.fontSize = '1.08em';
        searchBox.style.border = '1.5px solid #60a5fa';
    }

    geocoder.on('markgeocode', function(e) {
        const destLatLng = e.geocode.center;
        const destName = e.geocode.name;
        map.setView(destLatLng, 15);
        showWeather(destLatLng.lat, destLatLng.lng, 'dest', destName);

        // Get user location and show both routes
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function(pos) {
                const userLatLng = [pos.coords.latitude, pos.coords.longitude];
                showNearestCoolRoute(userLatLng);
                showDestRoute(userLatLng, [destLatLng.lat, destLatLng.lng], destName);
            }, function() {
                showDestRoute(destLatLng, destLatLng, destName); // fallback: only show dest
            });
        } else {
            showDestRoute(destLatLng, destLatLng, destName);
        }
    });
}

// Add real-time heatmap layer (simulated, replace with real satellite/IoT data in production)
// To use real data, fetch and update points array in addHeatmapLayer()
// Optionally, use plugins like leaflet.heat for raster heatmaps
const heatScript = document.createElement('script');
heatScript.src = 'https://unpkg.com/leaflet.heat/dist/leaflet-heat.js';
heatScript.onload = addHeatmapLayer;
document.head.appendChild(heatScript);

// User location marker
let userMarker = null;
let routingControl = null;
let nearestRouteLine = null;
let destRouteLine = null;

// Helper to draw route line
function drawRouteLine(from, to, color='#2563eb', dash=false) {
    return L.polyline([from, to], {
        color,
        weight: 6,
        opacity: 0.85,
        dashArray: dash ? '10,10' : null
    }).addTo(map);
}

// Weather and HRI using Open-Meteo (no API key required)
function showWeather(lat, lon, type = 'user', placeName = '') {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weathercode`;
    fetch(url)
        .then(r => r.json())
        .then(data => {
            if (!data || !data.current_weather) return;
            if (type === 'user') {
                document.getElementById('weatherCard').style.display = 'flex';
                document.getElementById('weatherLocation').textContent = 'Your Location';
                document.getElementById('weatherTemp').textContent = Math.round(data.current_weather.temperature) + '°C';
                document.getElementById('weatherDesc').textContent =
                    `Weather: ${getWeatherDesc(data.current_weather.weathercode)} | Wind: ${data.current_weather.windspeed} km/h`;
                document.getElementById('weatherIcon').innerHTML = getWeatherIcon(data.current_weather.weathercode);
            } else if (type === 'dest') {
                document.getElementById('destWeatherCard').style.display = 'flex';
                document.getElementById('destWeatherLocation').textContent = placeName || 'Destination';
                document.getElementById('destWeatherTemp').textContent = Math.round(data.current_weather.temperature) + '°C';
                document.getElementById('destWeatherDesc').textContent =
                    `Weather: ${getWeatherDesc(data.current_weather.weathercode)} | Wind: ${data.current_weather.windspeed} km/h`;
                document.getElementById('destWeatherIcon').innerHTML = getWeatherIcon(data.current_weather.weathercode);
            }
        });
}

function hideDestWeather() {
    document.getElementById('destWeatherCard').style.display = 'none';
}

// Open-Meteo weather code to description/icon
function getWeatherDesc(code) {
    const map = {
        0: 'Clear', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
        45: 'Fog', 48: 'Depositing Rime Fog', 51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle',
        56: 'Freezing Drizzle', 57: 'Freezing Drizzle', 61: 'Rain', 63: 'Rain', 65: 'Rain',
        66: 'Freezing Rain', 67: 'Freezing Rain', 71: 'Snow', 73: 'Snow', 75: 'Snow',
        77: 'Snow Grains', 80: 'Rain Showers', 81: 'Rain Showers', 82: 'Rain Showers',
        85: 'Snow Showers', 86: 'Snow Showers', 95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm'
    };
    return map[code] || 'Unknown';
}
function getWeatherIcon(code) {
    if ([0,1].includes(code)) return '☀️';
    if ([2,3].includes(code)) return '⛅';
    if ([45,48].includes(code)) return '🌫️';
    if ([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code)) return '🌧️';
    if ([71,73,75,77,85,86].includes(code)) return '❄️';
    if ([95,96,99].includes(code)) return '⛈️';
    return '❔';
}

function locateUserAndRoute() {
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser.');
        return;
    }
    navigator.geolocation.getCurrentPosition(pos => {
        const userLatLng = [pos.coords.latitude, pos.coords.longitude];
        showNearestCoolRoute(userLatLng);
        showWeather(pos.coords.latitude, pos.coords.longitude, 'user');
        hideDestWeather();
    }, err => { alert('Could not get your location.'); });
}

// Find and show nearest cool spot route
function showNearestCoolRoute(userLatLng) {
    let minDist = Infinity, nearest = null;
    coolSpots.forEach(spot => {
        const d = map.distance(userLatLng, spot.coords);
        if (d < minDist) {
            minDist = d;
            nearest = spot;
        }
    });
    if (nearest) {
        if (nearestRouteLine) map.removeLayer(nearestRouteLine);
        nearestRouteLine = drawRouteLine(userLatLng, nearest.coords, '#2563eb', false);
        L.popup({offset:[0,-10]})
            .setLatLng(nearest.coords)
            .setContent(`<b>Nearest Cool Place:</b><br>${nearest.name}<br>HRI: ${nearest.hri}<br>Infra: ${nearest.infra}`)
            .openOn(map);
    }
}

// Show route to searched destination
function showDestRoute(userLatLng, destLatLng, destName) {
    if (destRouteLine) map.removeLayer(destRouteLine);
    destRouteLine = drawRouteLine(userLatLng, destLatLng, '#ff9800', true);
    L.popup({offset:[0,-10]})
        .setLatLng(destLatLng)
        .setContent(`<b>Destination:</b><br>${destName}`)
        .openOn(map);
}

// Geocoder search logic
if (typeof L.Control.Geocoder !== 'undefined') {
    const geocoder = L.Control.geocoder({
        defaultMarkGeocode: false,
        position: 'topleft',
        placeholder: 'Search any place or address...',
        suggestTimeout: 300
    }).addTo(map);

    // Add creative style to the search box
    const searchBox = document.querySelector('.leaflet-control-geocoder');
    if (searchBox) {
        searchBox.style.boxShadow = '0 4px 18px #2563eb33';
        searchBox.style.borderRadius = '12px';
        searchBox.style.background = 'rgba(255,255,255,0.95)';
        searchBox.style.fontSize = '1.08em';
        searchBox.style.border = '1.5px solid #60a5fa';
    }

    geocoder.on('markgeocode', function(e) {
        const destLatLng = e.geocode.center;
        const destName = e.geocode.name;
        map.setView(destLatLng, 15);
        showWeather(destLatLng.lat, destLatLng.lng, 'dest', destName);

        // Get user location and show both routes
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function(pos) {
                const userLatLng = [pos.coords.latitude, pos.coords.longitude];
                showNearestCoolRoute(userLatLng);
                showDestRoute(userLatLng, [destLatLng.lat, destLatLng.lng], destName);
            }, function() {
                showDestRoute(destLatLng, destLatLng, destName); // fallback: only show dest
            });
        } else {
            showDestRoute(destLatLng, destLatLng, destName);
        }
    });
}

// Add a custom button for user location and navigation
L.Control.MyLocate = L.Control.extend({
    onAdd: function(map) {
        const btn = L.DomUtil.create('button', 'leaflet-bar leaflet-control leaflet-control-locate');
        btn.title = 'Show My Location & Route to Nearest Cool Spot';
        btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#10b981" opacity="0.2"/><circle cx="12" cy="12" r="5" fill="#10b981"/><circle cx="12" cy="12" r="2" fill="#fff"/></svg>';
        btn.style.cursor = 'pointer';
        btn.onclick = function(e) {
            e.stopPropagation();
            locateUserAndRoute();
        };
        return btn;
    },
    onRemove: function(map) {}
});
L.control.myLocate = function(opts) {
    return new L.Control.MyLocate(opts);
}
L.control.myLocate({ position: 'topright' }).addTo(map);

