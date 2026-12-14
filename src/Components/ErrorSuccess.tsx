type ErrorSuccessProps = {
  message: string;
  color: string;
  variant?: "error" | "success";
};

export default function ErrorSuccess({
  message,
  color,
  variant = "error",
}: ErrorSuccessProps) {
  const isError = variant === "error";

  return (
    <div
      dir="rtl"
      role="alert"
      className={`animate-fade-in flex items-center gap-2.5 ${color} rounded-xl px-4 py-3 shadow-sm max-w-md`}
    >
      <svg
        className={`w-5 h-5 shrink-0 ${isError ? "text-red-500" : "text-green-500"}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {isError ? (
          <>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </>
        ) : (
          <>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </>
        )}
      </svg>
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
