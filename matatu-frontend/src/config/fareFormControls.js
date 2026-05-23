export const fareFormControls = [
  {
    id: "baseFare",
    label: "Base Fare (KES)",
    placeholder: "e.g. 30",
    componentType: "input",
    type: "number",
    validation: {
      required: "Base fare is required",
      min: { value: 0, message: "Fare must be positive" },
    },
  },
  {
    id: "peakFare",
    label: "Peak Fare (KES)",
    placeholder: "e.g. 50",
    componentType: "input",
    type: "number",
    validation: {
      required: "Peak fare is required",
      min: { value: 0, message: "Fare must be positive" },
    },
  },
  {
    id: "maxFare",
    label: "Max Fare (KES)",
    placeholder: "e.g. 80",
    componentType: "input",
    type: "number",
    validation: {
      required: "Max fare is required",
      min: { value: 0, message: "Fare must be positive" },
    },
  },
  {
    id: "currency",
    label: "Currency",
    placeholder: "Select currency",
    componentType: "select",
    type: "select",
    validation: {},
    options: [
      { id: "KES", label: "KES — Kenyan Shilling" },
      { id: "USD", label: "USD — US Dollar" },
    ],
  },
];
