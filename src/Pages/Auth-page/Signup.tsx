import { useState, type FormEvent } from "react";
import Buttons from "../../Components/buttons.tsx";
import Inputs from "../../Components/Inputs";
import ErrorSuccess from "../../Components/ErrorSuccess";
import { useNavigate } from "react-router-dom";
import { signUp } from "../../Utils/auth";

export default function Signup() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("تکرار رمز عبور با رمز عبور یکسان نیست");
      return;
    }

    setLoading(true);

    try {
      await signUp({ firstName, email, password });
      navigate("/app/home");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "خطای ناشناخته");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/75 rounded-2xl lg:mx-60 shadow-card overflow-hidden transition-all duration-300 hover:shadow-2xl">
      <div className="px-4 py-6 sm:px-8 sm:py-10">
        {/* Logo area */}
        <div className="flex justify-start items-center gap-2 mb-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-r from-indigo-500 to-indigo-700 shadow-md">
            <svg
              className="h-5 w-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-xl font-semibold tracking-tight text-gray-800">
            Trello CodeMenta Edition
          </span>
        </div>

        {/* Title area */}
        <div className="mb-8 text-right">
          <h1 className="text-2xl text-wrap sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900">
            در حساب خود ثبت نام کنید
          </h1>
        </div>

        {/* Form */}
        <form id="signupForm" className="space-y-6" onSubmit={handleSubmit}>
          <Inputs
            id="firstName"
            name="firstName"
            type="text"
            placeholder="نام کاربری خود را وارد کنید"
            label="نام کاربری"
            autoComplete="username"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
          />
          <Inputs
            id="email"
            name="email"
            type="email"
            placeholder="ایمیل خود را وارد کنید"
            label="ایمیل"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Inputs
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            label="پسورد"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Inputs
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            label="تایید پسورد"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />

          {error && (
            <ErrorSuccess
              message={error}
              color="bg-red-50 border border-red-300 text-red-700"
            />
          )}

          <Buttons
            name="ثبت نام کنید"
            width="w-full"
            color="text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500"
            type="submit"
            disabled={loading}
          />
        </form>

        <div className="mt-4">
          <Buttons
            name="حساب دارید؟ وارد شوید"
            width="w-full"
            color="text-black bg-indigo-100 hover:ring-sky-300 focus:ring-sky-300"
            onClick={() => navigate("/")}
          />
        </div>
      </div>
    </div>
  );
}
