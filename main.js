mapboxgl.accessToken = "pk.eyJ1IjoicGVldGhhbmFjaG90IiwiYSI6ImNtbjJ5bjQzeDE2NzIycHM5b3hkOG1rMzIifQ.azCE0XeuQz5sTaSb3uv20Q";
 
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/dark-v11',
    center: [100.5, 13.7],
    zoom: 5,
    projection: 'mercator'
});
 
map.addControl(new mapboxgl.NavigationControl(), 'top-right');
map.addControl(new mapboxgl.ScaleControl(), 'bottom-left');
 
map.on('load', () => {
    // roads source
    map.addSource('roads-source', {
        type: 'vector',
        url: 'mapbox://peethanachot.9byvg5h7qm3k'
    });
 
    // roads layer
    map.addLayer({
        id: 'roads-layer',
        type: 'line',
        source: 'roads-source',
        'source-layer': '00fec604d68abf7733a7',
        paint: {
            'line-color': '#ff4d4d',
            'line-width': 1.5,
            'line-opacity': 0.9
        }
    });
 
    // admin source
    map.addSource('admin-source', {
        type: 'vector',
        url: 'mapbox://peethanachot.o4slcrmldvku'
    });
 
    // admin layer
    map.addLayer({
        id: 'admin-layer',
        type: 'line',
        source: 'admin-source',
        'source-layer': '315d50832933ba1dda8d',
        paint: {
            'line-color': '#00ffff',
            'line-width': 2,
            'line-opacity': 1
        }
    });
 
    // toggle roads
    document.getElementById('roads-toggle').addEventListener('change', function () {
        map.setLayoutProperty(
            'roads-layer',
            'visibility',
            this.checked ? 'visible' : 'none'
        );
    });
 
    // toggle admin
    document.getElementById('admin-toggle').addEventListener('change', function () {
        map.setLayoutProperty(
            'admin-layer',
            'visibility',
            this.checked ? 'visible' : 'none'
        );
    });
});
 
// popup roads
map.on('click', 'roads-layer', (e) => {
    const feature = e.features[0];
    const props = feature.properties || {};
 
    new mapboxgl.Popup()
        .setLngLat(e.lngLat)
        .setHTML(`<pre>${JSON.stringify(props, null, 2)}</pre>`)
        .addTo(map);
});
 
// cursor
map.on('mouseenter', 'roads-layer', () => {
    map.getCanvas().style.cursor = 'pointer';
});
 
map.on('mouseleave', 'roads-layer', () => {
    map.getCanvas().style.cursor = '';
});
 
// debug
map.on('error', (e) => {
    console.error('Mapbox error:', e);
});