import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function Map({ aqi }) {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [77.209, 28.6139],
      zoom: 11,
      pitch: 60,
      bearing: 20,
    });

    map.current.on("load", () => {
      map.current.addLayer({
        id: "3d-buildings",
        source: "composite",
        "source-layer": "building",
        filter: ["==", "extrude", "true"],
        type: "fill-extrusion",
        minzoom: 15,
        paint: {
          "fill-extrusion-color": "#aaa",
          "fill-extrusion-height": [
            "interpolate",
            ["linear"],
            ["zoom"],
            15,
            0,
            15.05,
            ["get", "height"],
          ],
          "fill-extrusion-base": [
            "interpolate",
            ["linear"],
            ["zoom"],
            15,
            0,
            15.05,
            ["get", "min_height"],
          ],
          "fill-extrusion-opacity": 0.6,
        },
      });
    });
  }, []);

  useEffect(() => {
    if (!map.current || !map.current.isStyleLoaded()) return;

    if (map.current.getLayer("aqi-fog")) {
      map.current.removeLayer("aqi-fog");
      map.current.removeSource("aqi-fog");
    }

    if (aqi !== null && aqi !== undefined) {
      const fogColor =
        aqi <= 50
          ? "#00ff00"
          : aqi <= 100
          ? "#ffff00"
          : aqi <= 150
          ? "#ff8800"
          : aqi <= 200
          ? "#ff6600"
          : aqi <= 300
          ? "#ff0000"
          : "#8f3f97";

      map.current.addSource("aqi-fog", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [76.5, 28.2],
                [76.5, 29.0],
                [78.0, 29.0],
                [78.0, 28.2],
                [76.5, 28.2],
              ],
            ],
          },
        },
      });

      map.current.addLayer({
        id: "aqi-fog",
        type: "fill-extrusion",
        source: "aqi-fog",
        paint: {
          "fill-extrusion-color": fogColor,
          "fill-extrusion-height": 200,
          "fill-extrusion-opacity": 0.4,
          "fill-extrusion-base": 50,
        },
      });
    }
  }, [aqi]);

  return (
    <div className="map-container">
      <div ref={mapContainer} className="map" />
    </div>
  );
}

export default Map;
