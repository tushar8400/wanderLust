var map = new maplibregl.Map({
    container: 'map',

    style: {
        version: 8,
        sources: {
            satellite: {
                type: 'raster',
                tiles: [
                    'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
                ],
                tileSize: 256
            }
        },
        layers: [
            {
                id: 'satellite-hybrid',
                type: 'raster',
                source: 'satellite'
            }
        ]
    },

    center: window.coordinates, // Lucknow
    zoom: 12
});


// Marker
new maplibregl.Marker()
    .setLngLat(window.coordinates)
    .setPopup(
        new maplibregl.Popup({offset:25}).setHTML("<h4><p>Exact Location Will Be Provided After Booking </p></h4>")
    )
    .addTo(map);




