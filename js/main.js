mapboxgl.accessToken =
      'pk.eyJ1IjoiZHZpbGxhNCIsImEiOiJjbWt4bWV4cjQwYmMwM2RvaGV0djVuNnc5In0.dFzOaM3JOKFZQOUO-CCEKQ';

    // declare the map object
    let map = new mapboxgl.Map({
      container: 'map', // container ID
      style: 'mapbox://styles/mapbox/dark-v10',
      zoom: 10.5, // starting zoom
      minZoom: 2,
      center: [-122.4, 47.62] // starting center
    });
    map.addControl(new mapboxgl.ScaleControl({ maxWidth: 150, unit: 'imperial' }), 'bottom-left');
    map.addControl(new mapboxgl.NavigationControl({ showCompass: true, showZoom: false }), 'bottom-left');
    map.on("load", function () {
      map.addSource('neighborhoods', {
        type: 'geojson',
        data: 'assets/neighborhoods.geojson'
      });
    
      map.addSource('buffer5', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] }
      });

      map.addSource('buffer10', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] }
      });

      map.addSource('buffer15', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] }
      });    
        
      map.addSource('bus-stops', {
          type: 'geojson',
          data: 'assets/stopsScores.geojson'
      });

      map.addSource('rail-stops', {
          type: 'geojson',
          data: 'assets/link_seattle.geojson'
      });
      map.addSource('selected-stop', {
        type: 'geojson',
        data: {
            type: 'FeatureCollection',
            features: []
        }
    });
      map.addLayer({
        id: 'neighborhood-fill',
        type: 'fill',
        source: 'neighborhoods',
        paint: {
            'fill-color': '#0080ff',
            'fill-opacity': 0.2
        }
      });
      map.addLayer({
        id: 'neighborhood-outline',
        type: 'line',
        source: 'neighborhoods',
        paint: {
            'line-color': '#000000',
            'line-width': 3
        }
      });

      map.addLayer({
          id: 'buffer15-layer',
          type: 'fill',
          source: 'buffer15',
          paint: {
              'fill-color': '#ff0000',
              'fill-opacity': 0.4
          }
      });

      map.addLayer({
          id: 'buffer10-layer',
          type: 'fill',
          source: 'buffer10',
          paint: {
              'fill-color': '#ffff00',
              'fill-opacity': 0.4
          }
      });
      map.addLayer({
          id: 'buffer5-layer',
          type: 'fill',
          source: 'buffer5',
          paint: {
              'fill-color': '#00ff00',
              'fill-opacity': 0.4
          }
      });
      

      map.addLayer({
          id: 'bus-stops-layer',
          type: 'circle',
          source: 'bus-stops',
          paint: {
              'circle-radius': 4,
              'circle-color': 'purple',
              'circle-stroke-width': 1,
              'circle-stroke-color': 'black'
          }
      });
      map.addLayer({
          id: 'rail-stops-layer',
          type: 'circle',
          source: 'rail-stops',
          paint: {
              'circle-radius': 6,
              'circle-color': '#a9c7ee',
              'circle-stroke-width': 1,
              'circle-stroke-color': '#000'
          }
      });
      map.addLayer({
        id: 'neighborhood-labels',
        type: 'symbol',
        source: 'neighborhoods',
        layout: {
            'text-field': ['get', 'S_HOOD'], 
            'text-font': ['Open Sans Bold'],
            'text-size': 12
        },
        paint: {
            'text-color': '#000000',
            'text-halo-color': '#ffffff',
            'text-halo-width': 2
        }
      });
      map.addLayer({
        id: 'selected-stop-halo',
        type: 'circle',
        source: 'selected-stop',
        paint: {
            'circle-radius': 14,
            'circle-color': '#ffffff',
            'circle-opacity': 0.25
        }
    });
    map.addLayer({
        id: 'selected-stop',
        type: 'circle',
        source: 'selected-stop',
        paint: {
            'circle-radius': 7,
            'circle-color': '#FF7518',
            'circle-stroke-width': 2,
            'circle-stroke-color': '#000'
        }
    });
      map.on('click', 'rail-stops-layer', function(e){

          const station = e.features[0];

          const buffer5 = turf.buffer(station, 0.4, {units:'kilometers'});
          const buffer10 = turf.buffer(station, 0.8, {units:'kilometers'});
          const buffer15 = turf.buffer(station, 1.2, {units:'kilometers'});

          map.getSource('buffer5').setData(buffer5);
          map.getSource('buffer10').setData(buffer10);
          map.getSource('buffer15').setData(buffer15);

            map.getSource('selected-stop').setData({
                type: 'FeatureCollection',
                features: [station]
            });
      });
        map.on('click', 'bus-stops-layer', function(e){

            const station = e.features[0];

            const buffer5 = turf.buffer(station, 0.4, {units:'kilometers'});
            const buffer10 = turf.buffer(station, 0.8, {units:'kilometers'});
            const buffer15 = turf.buffer(station, 1.2, {units:'kilometers'});

            map.getSource('buffer5').setData(buffer5);
            map.getSource('buffer10').setData(buffer10);
            map.getSource('buffer15').setData(buffer15);

            map.getSource('selected-stop').setData({
                type: 'FeatureCollection',
                features: [station]
            });

            const coordinates = station.geometry.coordinates.slice();

            const stopName = station.properties.STOP_NAME || "Bus Stop";

            const score = station.properties["converted — busStops_Field15"] ?? "No data";

            new mapboxgl.Popup()
                .setLngLat(coordinates)
                .setHTML(`
                    <b>${stopName}</b><br>
                    Accessibility Score: ${score}
                `)
                .addTo(map);
        });
      console.log(map.getLayer('rail-stops-layer'));
      document.getElementById('neighborhood-toggle').addEventListener('change', function (e) {
          map.setLayoutProperty(
              'neighborhood-fill',
              'visibility',
              e.target.checked ? 'visible' : 'none'
          );
      });
      document.getElementById('neighborhood-toggle').addEventListener('change', function (e) {

          let visibility = e.target.checked ? 'visible' : 'none';

          map.setLayoutProperty('neighborhood-fill', 'visibility', visibility);
          map.setLayoutProperty('neighborhood-outline', 'visibility', visibility);
          map.setLayoutProperty('neighborhood-labels', 'visibility', visibility);

      });
      document.getElementById('bus-stops-toggle').addEventListener('change', function (e) {
          map.setLayoutProperty(
              'bus-stops-layer',
              'visibility',
              e.target.checked ? 'visible' : 'none'
          );
      });
      document.getElementById('rail-stops-toggle').addEventListener('change', function (e) {
        map.setLayoutProperty(
            'rail-stops-layer',
            'visibility',
            e.target.checked ? 'visible' : 'none'
        );
      });
      document.getElementById('walk5-toggle').addEventListener('change', function (e) {
          map.setLayoutProperty(
              'buffer5-layer',
              'visibility',
              e.target.checked ? 'visible' : 'none'
          );
      });
      document.getElementById('walk10-toggle').addEventListener('change', e => {
          map.setLayoutProperty('buffer10-layer', 'visibility', e.target.checked ? 'visible' : 'none');
      });
      document.getElementById('walk15-toggle').addEventListener('change', e => {
          map.setLayoutProperty('buffer15-layer', 'visibility', e.target.checked ? 'visible' : 'none');
      });
      map.on('click', 'rail-stops-layer', function (e) {

          const coordinates = e.features[0].geometry.coordinates.slice();
          const stationName = e.features[0].properties.STATION;

          new mapboxgl.Popup()
              .setLngLat(coordinates)
              .setHTML("<b>Light Rail Station:</b><br>" + stationName)
              .addTo(map);

      });

      map.on('mouseenter', 'rail-stops-layer', () => {
          map.getCanvas().style.cursor = 'pointer';
      });

      map.on('mouseleave', 'rail-stops-layer', () => {
          map.getCanvas().style.cursor = '';
      });

      map.on('mouseenter', 'bus-stops-layer', () => {
          map.getCanvas().style.cursor = 'pointer';
      });

      map.on('mouseleave', 'bus-stops-layer', () => {
          map.getCanvas().style.cursor = '';
      });
    });

// Bar chart: number of bus stops at each accessibility score
fetch('assets/stopsScores.geojson')
  .then(response => response.json())
  .then(data => {
    const counts = [0, 0, 0, 0, 0];
    data.features.forEach(f => {
      const score = f.properties['converted — busStops_Field15'];
      if (counts[score] !== undefined) counts[score] += 1;
    });
    c3.generate({
      bindto: '#score-chart',
      size: { height: 220 },
      data: { columns: [['Bus stops', ...counts]], type: 'bar' },
      color: { pattern: ['#9b59b6'] },
      axis: {
        x: { type: 'category', categories: ['0', '1', '2', '3', '4'], label: 'Accessibility score' },
        y: { label: 'Bus stops' }
      },
      legend: { show: false }
    });
  });
