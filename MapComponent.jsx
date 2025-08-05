import DottedMap from 'dotted-map/without-countries';
import MyMapString from './myMap';

const MapComponent = () => {
  const map = new DottedMap({ map: JSON.parse(MyMapString) });

  const locations = [
    { lat: -25.2744, lng: 133.7751 }, { lat: 47.5162, lng: 14.5501 },
    { lat: 50.8503, lng: 4.3517 }, { lat: 42.7339, lng: 25.4858 },
    { lat: 45.1, lng: 15.2 }, { lat: 49.8175, lng: 15.4730 },
    { lat: 56.2639, lng: 9.5018 }, { lat: 58.5953, lng: 25.0136 },
    { lat: 61.9241, lng: 25.7482 }, { lat: 46.6034, lng: 1.8883 },
    { lat: 51.1657, lng: 10.4515 }, { lat: 22.3193, lng: 114.1694 },
    { lat: 47.1625, lng: 19.5033 }, { lat: 20.5937, lng: 78.9629 },
    { lat: 53.1424, lng: -7.6921 }, { lat: 31.0461, lng: 34.8516 },
    { lat: 41.8719, lng: 12.5674 }, { lat: 56.8796, lng: 24.6032 },
    { lat: 55.1694, lng: 23.8813 }, { lat: 52.1326, lng: 5.2913 },
    { lat: 60.4720, lng: 8.4689 }, { lat: 51.7520, lng: -1.2577 },
    { lat: 51.9194, lng: 19.1451 }, { lat: 39.3999, lng: -8.2245 },
    { lat: 45.9432, lng: 24.9668 }, { lat: 61.5240, lng: 105.3188 },
    { lat: 40.4637, lng: -3.7492 }, { lat: 60.1282, lng: 18.6435 },
    { lat: 46.8182, lng: 8.2275 }, { lat: 38.9637, lng: 35.2433 },
    { lat: 55.3781, lng: -3.4360 }, { lat: 37.0902, lng: -95.7129 }
  ];

  locations.forEach(loc => {
    map.addPin({
      lat: loc.lat,
      lng: loc.lng,
      svgOptions: { color: '#f97316', radius: 0.6 }
    });
  });

  const svgMap = map.getSVG({
    radius: 0.22,
    color: '#c2c2c2',
    shape: 'hexagon',
    backgroundColor: '#ffffff'
  });

  return (
    <div>
      <img src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`} alt="Scieniti Map"/>
    </div>
  );
};

export default MapComponent;