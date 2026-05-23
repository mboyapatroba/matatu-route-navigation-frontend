import Swal from "sweetalert2";

// Success alert
export const showSuccess = (title, text = "") =>
  Swal.fire({
    icon: "success",
    title,
    text,
    timer: 2500,
    showConfirmButton: false,
  });

// Error alert
export const showError = (title, text = "") =>
  Swal.fire({ icon: "error", title, text });

// Warning alert
export const showWarning = (title, text = "") =>
  Swal.fire({ icon: "warning", title, text });

// Delete confirmation
export const confirmDelete = (itemName = "this item") =>
  Swal.fire({
    icon: "warning",
    title: "Are you sure?",
    text: `This will permanently delete ${itemName}. This cannot be undone.`,
    showCancelButton: true,
    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  });

// Generic confirmation
export const confirmAction = (title, text, confirmText = "Confirm") =>
  Swal.fire({
    icon: "question",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "Cancel",
    reverseButtons: true,
  });
