import type { ChangeEvent } from "react";

type InputProps = {
  type: string;
  placeholder?: string;
  label?: string;
  value?: string | number;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  name?: string;
  autoComplete?: string;
  required?: boolean;
  dir?: "rtl" | "ltr";
};

export default function Inputs({
  type,
  placeholder,
  label,
  value,
  onChange,
  id,
  name,
  autoComplete,
  required = true,
  dir = "rtl",
}: InputProps) {
  // A label needs a unique `for`/`id` pair. Callers should pass an `id`;
  // otherwise we fall back to the name or the input type.
  const inputId = id ?? name ?? type;

  return (
    <div className="text-right">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          name={name}
          onChange={onChange}
          value={value}
          type={type}
          autoComplete={autoComplete}
          required={required}
          dir={dir}
          className="block w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-xl
                             bg-gray-50/50 focus:bg-white focus:ring-2
                             focus:ring-indigo-500 focus:border-indigo-500 transition-smooth text-right"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}
