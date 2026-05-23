import { useForm } from "react-hook-form";
import CommonButton from "../common/CommonButton";

/**
 * SearchForm — user-facing form to search routes by stop names.
 * Props: stops (array), onSearch(from, to), loading
 */
function SearchForm({ stops = [], onSearch, loading = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { from: "", to: "" } });

  const onSubmit = (data) => onSearch(data.from, data.to);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col sm:flex-row gap-3 items-end"
      noValidate
    >
      {/* From */}
      <div className="flex-1">
        <label className="label">From</label>
        <select
          {...register("from", { required: "Select a departure stop" })}
          className={`input-field appearance-none cursor-pointer ${errors.from ? "border-red-500/60" : ""}`}
        >
          <option value="" disabled hidden>
            Departure stop…
          </option>
          {stops.map((s) => (
            <option key={s._id} value={s.name} className="bg-dark-800">
              {s.name}
            </option>
          ))}
        </select>
        {errors.from && (
          <p className="mt-1.5 text-xs text-red-400">{errors.from.message}</p>
        )}
      </div>

      {/* Swap icon (decorative) */}
      <div className="hidden sm:flex items-center pb-3 text-white/20">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </div>

      {/* To */}
      <div className="flex-1">
        <label className="label">To</label>
        <select
          {...register("to", { required: "Select a destination stop" })}
          className={`input-field appearance-none cursor-pointer ${errors.to ? "border-red-500/60" : ""}`}
        >
          <option value="" disabled hidden>
            Destination stop…
          </option>
          {stops.map((s) => (
            <option key={s._id} value={s.name} className="bg-dark-800">
              {s.name}
            </option>
          ))}
        </select>
        {errors.to && (
          <p className="mt-1.5 text-xs text-red-400">{errors.to.message}</p>
        )}
      </div>

      <CommonButton
        type="submit"
        text={loading ? "Searching…" : "Search"}
        loading={loading}
        disabled={loading}
        size="md"
        className="shrink-0 sm:mb-0"
      />
    </form>
  );
}

export default SearchForm;
