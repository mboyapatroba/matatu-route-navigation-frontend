export const stopFormControls = [
  {
    id: "name",
    label: "Stop Name",
    placeholder: "e.g. Westlands, CBD, Ngong Road",
    componentType: "input",
    type: "text",
    validation: {
      required: "Stop name is required",
      minLength: { value: 2, message: "Name must be at least 2 characters" },
      maxLength: { value: 100, message: "Name must be at most 100 characters" },
    },
  },
  {
    id: "latitude",
    label: "Latitude",
    placeholder: "e.g. -1.2921",
    componentType: "input",
    type: "number",
    validation: {
      required: "Latitude is required",
      min: { value: -90, message: "Latitude must be between -90 and 90" },
      max: { value: 90, message: "Latitude must be between -90 and 90" },
    },
  },
  {
    id: "longitude",
    label: "Longitude",
    placeholder: "e.g. 36.8219",
    componentType: "input",
    type: "number",
    validation: {
      required: "Longitude is required",
      min: { value: -180, message: "Longitude must be between -180 and 180" },
      max: { value: 180, message: "Longitude must be between -180 and 180" },
    },
  },
  {
    id: "area",
    label: "Area / Neighbourhood (optional)",
    placeholder: "e.g. Westlands, Karen, Eastleigh",
    componentType: "input",
    type: "text",
    validation: {},
  },
];
