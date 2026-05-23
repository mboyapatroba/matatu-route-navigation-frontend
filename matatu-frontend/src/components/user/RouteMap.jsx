import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default Leaflet marker icon (broken in Vite/webpack)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom green marker for start/end
const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Auto-fit map bounds to stops
function FitBounds({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions?.length > 0) {
      const bounds = L.latLngBounds(positions);
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [positions, map]);
  return null;
}

/**
 * RouteMap — renders a Leaflet map with markers and a polyline for a route.
 * Props: stops (array of { name, lat, lng })
 */
function RouteMap({ stops = [] }) {
  if (stops.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-dark-700 rounded-2xl text-white/30 text-sm">
        No map data available
      </div>
    );
  }

  // Nairobi center as default
  const center = [stops[0]?.lat ?? -1.2921, stops[0]?.lng ?? 36.8219];
  const positions = stops.map((s) => [s.lat, s.lng]);

  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 h-72 md:h-96">
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        <FitBounds positions={positions} />

        {/* Polyline connecting all stops */}
        <Polyline
          positions={positions}
          color="#22c55e"
          weight={4}
          opacity={0.8}
          dashArray="8, 4"
        />

        {/* Markers */}
        {stops.map((stop, i) => (
          <Marker
            key={i}
            position={[stop.lat, stop.lng]}
            icon={
              i === 0
                ? greenIcon
                : i === stops.length - 1
                  ? redIcon
                  : new L.Icon.Default()
            }
          >
            <Popup>
              <div
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  minWidth: 120,
                }}
              >
                <strong style={{ color: "#22c55e", fontSize: 13 }}>
                  {stop.name}
                </strong>
                <br />
                <span style={{ color: "#888", fontSize: 11 }}>
                  {i === 0
                    ? "🟢 Start"
                    : i === stops.length - 1
                      ? "🔴 End"
                      : `Stop ${i + 1}`}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default RouteMap;
