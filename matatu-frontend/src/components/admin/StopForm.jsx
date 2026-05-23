import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CommonForm from "../common/CommonForm";
import { stopFormControls } from "../../config/stopFormControls";

/**
 * StopForm — create or edit a stop.
 * Props: onSubmit(data), loading, initialData (for edit mode)
 */
function StopForm({ onSubmit, loading = false, initialData = null }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: { name: "", latitude: "", longitude: "", area: "" },
  });

  // Pre-fill form when editing
  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || "",
        latitude: initialData.latitude ?? "",
        longitude: initialData.longitude ?? "",
        area: initialData.area || "",
      });
    } else {
      reset({ name: "", latitude: "", longitude: "", area: "" });
    }
  }, [initialData, reset]);

  return (
    <CommonForm
      formControls={stopFormControls}
      register={register}
      handleSubmit={handleSubmit}
      errors={errors}
      onSubmit={onSubmit}
      btnText={initialData ? "Update Stop" : "Create Stop"}
      loading={loading}
    />
  );
}

export default StopForm;
