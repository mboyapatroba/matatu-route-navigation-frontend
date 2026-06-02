import { useEffect, useState } from "react";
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

// Auto-fit map bounds whenever road geometry or stop positions change
function FitBounds({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions?.length > 0) {
      const bounds = L.latLngBounds(positions);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [positions, map]);
  return null;
}

/**
 * Fetch the actual road route geometry from the OSRM public API.
 * Accepts an array of waypoints [{lat, lng}] and returns an array
 * of [lat, lng] pairs that trace the real road path.
 *
 * OSRM expects coordinates as lng,lat (longitude first).
 * The response geometry is an encoded polyline which Leaflet decodes via L.Polyline.
 * We request the full geometry as a GeoJSON LineString for easy parsing.
 */
async function fetchRoadRoute(waypoints) {
  // Build the coordinate string: "lng,lat;lng,lat;..."
  const coords = waypoints.map((w) => `${w.lng},${w.lat}`).join(";");
  const url =
    `https://router.project-osrm.org/route/v1/driving/${coords}` +
    `?overview=full&geometries=geojson&steps=false`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`OSRM error: ${res.status}`);
  const data = await res.json();

  if (data.code !== "Ok" || !data.routes?.[0]) {
    throw new Error("No route found by OSRM");
  }

  // GeoJSON coordinates are [lng, lat] — flip to [lat, lng] for Leaflet
  return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
}

/**
 * RouteMap — renders a Leaflet map with real road routing via OSRM.
 * Props: stops (array of { name, lat, lng })
 */
function RouteMap({ stops = [] }) {
  const [roadPath, setRoadPath] = useState([]); // [lat, lng][] from OSRM
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState(null);

  // Fetch road geometry whenever stops change
  useEffect(() => {
    if (stops.length < 2) {
      setRoadPath([]);
      return;
    }

    let cancelled = false;
    setRouteLoading(true);
    setRouteError(null);

    fetchRoadRoute(stops)
      .then((path) => {
        if (!cancelled) setRoadPath(path);
      })
      .catch((err) => {
        if (!cancelled) {
          console.warn(
            "OSRM routing failed, falling back to straight lines:",
            err.message,
          );
          // Graceful fallback: draw straight lines between stops
          setRoadPath(stops.map((s) => [s.lat, s.lng]));
          setRouteError(
            "Road routing unavailable — showing straight-line path",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setRouteLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [stops]);

  if (stops.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-dark-700 rounded-2xl text-white/30 text-sm">
        No map data available
      </div>
    );
  }

  const center = [stops[0]?.lat ?? -1.2921, stops[0]?.lng ?? 36.8219];
  // Use road path for bounds fit; fall back to stop positions while loading
  const boundsPositions =
    roadPath.length > 0 ? roadPath : stops.map((s) => [s.lat, s.lng]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 h-72 md:h-96">
      {/* Loading overlay */}
      {routeLoading && (
        <div className="absolute inset-0 z-[999] flex items-center justify-center bg-dark-900/70 backdrop-blur-sm rounded-2xl">
          <div className="flex flex-col items-center gap-2">
            <div className="w-7 h-7 rounded-full border-2 border-t-primary-500 border-white/10 animate-spin" />
            <p className="text-xs text-white/50">Loading road route…</p>
          </div>
        </div>
      )}

      {/* Fallback warning toast */}
      {routeError && !routeLoading && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[999] px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-lg text-xs text-amber-400 whitespace-nowrap">
          Error {routeError}
        </div>
      )}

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

        <FitBounds positions={boundsPositions} />

        {/* Real road path — only draw once we have the geometry */}
        {roadPath.length > 0 && (
          <>
            {/* Shadow / glow layer */}
            <Polyline
              positions={roadPath}
              // color="#16a34a"
              color="#3b82f6"
              weight={8}
              opacity={0.25}
            />
            {/* Main road line */}
            <Polyline
              positions={roadPath}
              // color="#22c55e"
              color="#2563eb"
              weight={6}
              opacity={0.9}
            />
          </>
        )}

        {/* Stop markers */}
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
                  minWidth: 130,
                }}
              >
                <strong style={{ color: "#22c55e", fontSize: 13 }}>
                  {stop.name}
                </strong>
                <br />
                <span style={{ color: "#888", fontSize: 11 }}>
                  {i === 0
                    ? " Start"
                    : i === stops.length - 1
                      ? " End"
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

// import { useEffect } from "react";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Polyline,
//   useMap,
// } from "react-leaflet";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// // Fix default Leaflet marker icon (broken in Vite/webpack)
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
//   iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// });

// // Custom green marker for start/end
// const greenIcon = new L.Icon({
//   iconUrl:
//     "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
//   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
//   popupAnchor: [1, -34],
// });

// const redIcon = new L.Icon({
//   iconUrl:
//     "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
//   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
//   popupAnchor: [1, -34],
// });

// // Auto-fit map bounds to stops
// function FitBounds({ positions }) {
//   const map = useMap();
//   useEffect(() => {
//     if (positions?.length > 0) {
//       const bounds = L.latLngBounds(positions);
//       map.fitBounds(bounds, { padding: [40, 40] });
//     }
//   }, [positions, map]);
//   return null;
// }

// /**
//  * RouteMap — renders a Leaflet map with markers and a polyline for a route.
//  * Props: stops (array of { name, lat, lng })
//  */
// function RouteMap({ stops = [] }) {
//   if (stops.length === 0) {
//     return (
//       <div className="h-64 flex items-center justify-center bg-dark-700 rounded-2xl text-white/30 text-sm">
//         No map data available
//       </div>
//     );
//   }

//   // Nairobi center as default
//   const center = [stops[0]?.lat ?? -1.2921, stops[0]?.lng ?? 36.8219];
//   const positions = stops.map((s) => [s.lat, s.lng]);

//   return (
//     <div className="rounded-2xl overflow-hidden border border-white/10 h-72 md:h-96">
//       <MapContainer
//         center={center}
//         zoom={13}
//         style={{ height: "100%", width: "100%" }}
//         zoomControl={true}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//         />

//         <FitBounds positions={positions} />

//         {/* Polyline connecting all stops */}
//         <Polyline
//           positions={positions}
//           color="#22c55e"
//           weight={4}
//           opacity={0.8}
//           dashArray="8, 4"
//         />

//         {/* Markers */}
//         {stops.map((stop, i) => (
//           <Marker
//             key={i}
//             position={[stop.lat, stop.lng]}
//             icon={
//               i === 0
//                 ? greenIcon
//                 : i === stops.length - 1
//                   ? redIcon
//                   : new L.Icon.Default()
//             }
//           >
//             <Popup>
//               <div
//                 style={{
//                   fontFamily: "Plus Jakarta Sans, sans-serif",
//                   minWidth: 120,
//                 }}
//               >
//                 <strong style={{ color: "#22c55e", fontSize: 13 }}>
//                   {stop.name}
//                 </strong>
//                 <br />
//                 <span style={{ color: "#888", fontSize: 11 }}>
//                   {i === 0
//                     ? "🟢 Start"
//                     : i === stops.length - 1
//                       ? "🔴 End"
//                       : `Stop ${i + 1}`}
//                 </span>
//               </div>
//             </Popup>
//           </Marker>
//         ))}
//       </MapContainer>
//     </div>
//   );
// }

// export default RouteMap;
