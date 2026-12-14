type ButtonProps = {
  onClick?: () => void;
  name?: string;
  width: string;
  color: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
};

export default function Buttons({
  onClick,
  name,
  width,
  color,
  disabled,
  type = "button",
  "aria-label": ariaLabel,
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      type={type}
      aria-label={ariaLabel}
      className={`group relative ${width} ${color} flex justify-center py-3
                  px-4 mt-2 border border-transparent
                  text-sm font-semibold rounded-xl  focus:outline-none focus:ring-2
                  focus:ring-offset-2 shadow-md transition-all duration-200
                   transform hover:scale-[1.01] active:scale-[0.99]`}
    >
      {name}
    </button>
  );
}
