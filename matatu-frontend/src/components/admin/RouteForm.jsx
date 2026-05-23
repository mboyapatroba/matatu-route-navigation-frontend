import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import CommonButton from "../common/CommonButton";

/**
 * RouteForm — create or edit a route.
 * Props: onSubmit(data), loading, initialData (for edit), stops (array of all stops)
 */
function RouteForm({
  onSubmit,
  loading = false,
  initialData = null,
  stops = [],
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm({
    defaultValues: {
      routeNumber: "",
      startStop: "",
      endStop: "",
      distanceKm: "",
      isActive: true,
    },
  });

  // Multi-select state for stops array
  const [selectedStops, setSelectedStops] = useState([]);

  useEffect(() => {
    if (initialData) {
      reset({
        routeNumber: initialData.routeNumber || "",
        startStop: initialData.startStop?._id || initialData.startStop || "",
        endStop: initialData.endStop?._id || initialData.endStop || "",
        distanceKm: initialData.distanceKm ?? "",
        isActive: initialData.isActive ?? true,
      });
      const ids = (initialData.stops || []).map((s) => s._id || s);
      setSelectedStops(ids);
    } else {
      reset({
        routeNumber: "",
        startStop: "",
        endStop: "",
        distanceKm: "",
        isActive: true,
      });
      setSelectedStops([]);
    }
  }, [initialData, reset]);

  const toggleStop = (id) => {
    setSelectedStops((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  const handleFormSubmit = (data) => {
    if (selectedStops.length < 2) {
      alert("Please select at least 2 stops for the route.");
      return;
    }
    onSubmit({
      ...data,
      stops: selectedStops,
      distanceKm: Number(data.distanceKm) || 0,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      {/* Route Number */}
      <div>
        <label className="label">Route Number</label>
        <input
          type="text"
          placeholder="e.g. 111, 46, 8"
          {...register("routeNumber", { required: "Route number is required" })}
          className={`input-field ${errors.routeNumber ? "border-red-500/60" : ""}`}
        />
        {errors.routeNumber && (
          <p className="mt-1.5 text-xs text-red-400">
            {errors.routeNumber.message}
          </p>
        )}
      </div>

      {/* Start Stop */}
      <div>
        <label className="label">Start Stop</label>
        <select
          {...register("startStop", { required: "Start stop is required" })}
          className={`input-field appearance-none cursor-pointer ${errors.startStop ? "border-red-500/60" : ""}`}
        >
          <option value="" disabled hidden>
            Select start stop
          </option>
          {stops.map((s) => (
            <option key={s._id} value={s._id} className="bg-dark-800">
              {s.name}
            </option>
          ))}
        </select>
        {errors.startStop && (
          <p className="mt-1.5 text-xs text-red-400">
            {errors.startStop.message}
          </p>
        )}
      </div>

      {/* End Stop */}
      <div>
        <label className="label">End Stop</label>
        <select
          {...register("endStop", { required: "End stop is required" })}
          className={`input-field appearance-none cursor-pointer ${errors.endStop ? "border-red-500/60" : ""}`}
        >
          <option value="" disabled hidden>
            Select end stop
          </option>
          {stops.map((s) => (
            <option key={s._id} value={s._id} className="bg-dark-800">
              {s.name}
            </option>
          ))}
        </select>
        {errors.endStop && (
          <p className="mt-1.5 text-xs text-red-400">
            {errors.endStop.message}
          </p>
        )}
      </div>

      {/* All Stops (multi-select toggle) */}
      <div>
        <label className="label">All Stops on Route (select ≥ 2)</label>
        <div className="bg-dark-700 border border-white/10 rounded-xl p-3 max-h-40 overflow-y-auto flex flex-wrap gap-2">
          {stops.map((s) => (
            <button
              key={s._id}
              type="button"
              onClick={() => toggleStop(s._id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                selectedStops.includes(s._id)
                  ? "bg-primary-500/20 text-primary-400 border-primary-500/40"
                  : "bg-white/5 text-white/50 border-transparent hover:bg-white/10"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-white/30">
          {selectedStops.length} stops selected
        </p>
      </div>

      {/* Distance */}
      <div>
        <label className="label">Distance (km, optional)</label>
        <input
          type="number"
          step="any"
          placeholder="e.g. 12.5"
          {...register("distanceKm", {
            min: { value: 0, message: "Distance must be positive" },
          })}
          className="input-field"
        />
      </div>

      {/* isActive toggle */}
      <div className="flex items-center gap-3">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            {...register("isActive")}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600" />
        </label>
        <span className="text-sm text-white/60">Active route</span>
      </div>

      <CommonButton
        type="submit"
        text={initialData ? "Update Route" : "Create Route"}
        loading={loading}
        disabled={loading}
        fullWidth
        className="mt-2"
      />
    </form>
  );
}

export default RouteForm;
