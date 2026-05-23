// Search form controls — from/to are rendered as dynamic selects in SearchForm
export const searchFormControls = [
  {
    id: "from",
    label: "From Stop",
    placeholder: "Select departure stop",
    componentType: "select",
    type: "select",
    validation: { required: "Please select a departure stop" },
    options: [], // populated dynamically from API
  },
  {
    id: "to",
    label: "To Stop",
    placeholder: "Select destination stop",
    componentType: "select",
    type: "select",
    validation: { required: "Please select a destination stop" },
    options: [], // populated dynamically from API
  },
];
