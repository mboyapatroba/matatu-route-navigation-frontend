// Route form controls — note: stops/startStop/endStop are handled dynamically via select with live data
export const routeFormControls = [
  {
    id: "routeNumber",
    label: "Route Number",
    placeholder: "e.g. 111, 46, 8",
    componentType: "input",
    type: "text",
    validation: {
      required: "Route number is required",
    },
  },
  {
    id: "distanceKm",
    label: "Distance (km)",
    placeholder: "e.g. 12.5",
    componentType: "input",
    type: "number",
    validation: {
      min: { value: 0, message: "Distance must be positive" },
    },
  },
];
// startStop, endStop, stops, isActive are rendered separately in RouteForm
// because they require dynamic data from the API
