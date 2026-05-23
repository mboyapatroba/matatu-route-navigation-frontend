import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CommonButton from "../common/CommonButton";

/**
 * FareForm — create or edit a fare.
 * Props: onSubmit(data), loading, initialData, routes (array of routes for dropdown)
 */
function FareForm({
  onSubmit,
  loading = false,
  initialData = null,
  routes = [],
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    defaultValues: {
      route: "",
      baseFare: "",
      peakFare: "",
      maxFare: "",
      currency: "KES",
    },
  });

  const baseFare = watch("baseFare");
  const peakFare = watch("peakFare");

  useEffect(() => {
    if (initialData) {
      reset({
        route: initialData.route?._id || initialData.route || "",
        baseFare: initialData.baseFare ?? "",
        peakFare: initialData.peakFare ?? "",
        maxFare: initialData.maxFare ?? "",
        currency: initialData.currency || "KES",
      });
    } else {
      reset({
        route: "",
        baseFare: "",
        peakFare: "",
        maxFare: "",
        currency: "KES",
      });
    }
  }, [initialData, reset]);

  const handleFormSubmit = (data) => {
    const b = Number(data.baseFare);
    const p = Number(data.peakFare);
    const m = Number(data.maxFare);
    if (p < b) {
      alert("Peak fare must be greater or equal to base fare");
      return;
    }
    if (m < p) {
      alert("Max fare must be greater or equal to peak fare");
      return;
    }
    onSubmit({ ...data, baseFare: b, peakFare: p, maxFare: m });
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      {/* Route select */}
      <div>
        <label className="label">Route</label>
        <select
          {...register("route", { required: "Route is required" })}
          className={`input-field appearance-none cursor-pointer ${errors.route ? "border-red-500/60" : ""}`}
          disabled={!!initialData} // Don't allow changing route on edit
        >
          <option value="" disabled hidden>
            Select a route
          </option>
          {routes.map((r) => (
            <option key={r._id} value={r._id} className="bg-dark-800">
              Route {r.routeNumber} — {r.startStop?.name} → {r.endStop?.name}
            </option>
          ))}
        </select>
        {errors.route && (
          <p className="mt-1.5 text-xs text-red-400">{errors.route.message}</p>
        )}
      </div>

      {/* Base Fare */}
      <div>
        <label className="label">Base Fare (KES)</label>
        <input
          type="number"
          step="any"
          placeholder="e.g. 30"
          {...register("baseFare", {
            required: "Required",
            min: { value: 0, message: "Must be positive" },
          })}
          className={`input-field ${errors.baseFare ? "border-red-500/60" : ""}`}
        />
        {errors.baseFare && (
          <p className="mt-1.5 text-xs text-red-400">
            {errors.baseFare.message}
          </p>
        )}
      </div>

      {/* Peak Fare */}
      <div>
        <label className="label">Peak Fare (KES) — must be ≥ Base</label>
        <input
          type="number"
          step="any"
          placeholder="e.g. 50"
          {...register("peakFare", {
            required: "Required",
            min: { value: 0, message: "Must be positive" },
          })}
          className={`input-field ${errors.peakFare ? "border-red-500/60" : ""}`}
        />
        {errors.peakFare && (
          <p className="mt-1.5 text-xs text-red-400">
            {errors.peakFare.message}
          </p>
        )}
      </div>

      {/* Max Fare */}
      <div>
        <label className="label">Max Fare (KES) — must be ≥ Peak</label>
        <input
          type="number"
          step="any"
          placeholder="e.g. 80"
          {...register("maxFare", {
            required: "Required",
            min: { value: 0, message: "Must be positive" },
          })}
          className={`input-field ${errors.maxFare ? "border-red-500/60" : ""}`}
        />
        {errors.maxFare && (
          <p className="mt-1.5 text-xs text-red-400">
            {errors.maxFare.message}
          </p>
        )}
      </div>

      {/* Currency */}
      <div>
        <label className="label">Currency</label>
        <select
          {...register("currency")}
          className="input-field appearance-none cursor-pointer"
        >
          <option value="KES" className="bg-dark-800">
            KES — Kenyan Shilling
          </option>
          <option value="USD" className="bg-dark-800">
            USD — US Dollar
          </option>
        </select>
      </div>

      <CommonButton
        type="submit"
        text={initialData ? "Update Fare" : "Create Fare"}
        loading={loading}
        disabled={loading}
        fullWidth
        className="mt-2"
      />
    </form>
  );
}

export default FareForm;
