import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet/dist/leaflet.css";

const RoutingMachine = ({ waypoints }) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // Remove old routing controls if any
    map.eachLayer((layer) => {
      if (layer._route) map.removeLayer(layer);
    });

    // Create routing control
    const control = L.Routing.control({
      waypoints: waypoints.map((point) =>
        L.latLng(point.location[0], point.location[1])
      ),
      lineOptions: { styles: [{ color: "red", weight: 4 }] },
      showAlternatives: false,
      routeWhileDragging: true,
      addWaypoints: false,
      createMarker: () => null, // Disable default routing markers
    }).addTo(map);

    return () => {
      map.removeControl(control);
    };
  }, [map, waypoints]);

  return null;
};

const RoadMap = ({ waypoints }) => {
  return (
    <MapContainer
      center={waypoints[0].location}
      zoom={15}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {/* Routing path */}
      <RoutingMachine waypoints={waypoints} />

      {/* Markers with permanent labels */}
      {waypoints.map((point, index) => (
        <Marker key={index} position={point.location}>
          <Tooltip permanent direction="top" offset={[0, -10]}>
            {point.name}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default RoadMap;
