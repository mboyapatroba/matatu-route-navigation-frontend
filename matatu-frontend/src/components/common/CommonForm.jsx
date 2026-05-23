import CommonButton from "./CommonButton";

/**
 * CommonForm — dynamic form renderer using React Hook Form.
 * Renders inputs, selects, number, and password fields from formControls config.
 */
function CommonForm({
  formControls = [],
  register,
  handleSubmit,
  errors = {},
  onSubmit,
  btnText = "Submit",
  loading = false,
  children, // for extra custom fields
}) {
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      {formControls.map((control) => (
        <div key={control.id}>
          <label className="label">{control.label}</label>

          {/* TEXT / EMAIL / PASSWORD / NUMBER INPUT */}
          {control.componentType === "input" && (
            <input
              id={control.id}
              type={control.type || "text"}
              placeholder={control.placeholder}
              step={control.type === "number" ? "any" : undefined}
              {...register(control.id, control.validation || {})}
              className={`input-field ${errors[control.id] ? "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20" : ""}`}
            />
          )}

          {/* SELECT */}
          {control.componentType === "select" && (
            <select
              id={control.id}
              {...register(control.id, control.validation || {})}
              className={`input-field appearance-none cursor-pointer ${errors[control.id] ? "border-red-500/60" : ""}`}
            >
              <option value="" disabled hidden>
                {control.placeholder}
              </option>
              {(control.options || []).map((opt) => (
                <option
                  key={opt.id}
                  value={opt.id}
                  className="bg-dark-800 text-white"
                >
                  {opt.label}
                </option>
              ))}
            </select>
          )}

          {/* VALIDATION ERROR MESSAGE */}
          {errors[control.id] && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <svg
                className="w-3 h-3 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors[control.id].message}
            </p>
          )}
        </div>
      ))}

      {/* Slot for custom fields */}
      {children}

      <CommonButton
        type="submit"
        text={btnText}
        loading={loading}
        disabled={loading}
        fullWidth
        className="mt-2"
      />
    </form>
  );
}

export default CommonForm;
