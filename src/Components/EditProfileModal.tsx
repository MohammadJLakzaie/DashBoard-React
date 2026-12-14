import { useEffect, useState, type FormEvent } from "react";
import Inputs from "./Inputs";
import Buttons from "./buttons.tsx";
import ErrorSuccess from "./ErrorSuccess";
import type { EditProfileModalProps } from "../Types/Types";

export default function EditProfileModal({
  funcClose,
  formData,
  setFormData,
  onSaved,
}: EditProfileModalProps) {
  const [updateError, setUpdateError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") funcClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [funcClose]);

  const updateUser = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setUpdateError(false);

    try {
      const response = await fetch("https://dummyjson.com/users/1", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }

      await response.json();
      onSaved?.();
      funcClose();
    } catch {
      setUpdateError(true);
    }
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
    >
      <div className="flex w-full max-w-md max-h-[95vh] flex-col rounded-2xl bg-white shadow-xl overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="edit-profile-title" className="text-lg font-semibold text-slate-800">
            ویرایش پروفایل
          </h2>
          <Buttons
            name="✕"
            color="hover:bg-red-700 hover:text-white"
            width="w-auto"
            onClick={funcClose}
            aria-label="بستن"
          />
        </div>

        {/* Body */}
        {updateError && (
          <ErrorSuccess
            message="عملیات ناموفق بود"
            color="bg-red-50 border border-red-300 text-red-700"
          />
        )}
        <form action="#" onSubmit={updateUser}>
          <div className="space-y-5 px-6 py-6">
            <Inputs
              id="firstName"
              name="firstName"
              type="text"
              label="نام"
              autoComplete="given-name"
              value={formData?.firstName}
              onChange={(event) => {
                setFormData({ ...(formData ?? {}), firstName: event.target.value });
              }}
            />
            <Inputs
              id="lastName"
              name="lastName"
              type="text"
              label="نام خانوادگی"
              autoComplete="family-name"
              value={formData?.lastName}
              onChange={(event) => {
                setFormData({ ...(formData ?? {}), lastName: event.target.value });
              }}
            />
            <Inputs
              id="age"
              name="age"
              type="text"
              label="سن"
              autoComplete="off"
              value={formData?.age ?? ""}
              onChange={(event) => {
                const value = event.target.value;
                setFormData({
                  ...(formData ?? {}),
                  age: value === "" ? undefined : Number(value),
                });
              }}
            />
            <Inputs
              id="birthDate"
              name="birthDate"
              type="text"
              label="تاریخ تولد"
              autoComplete="bday"
              value={formData?.birthDate}
              onChange={(event) => {
                setFormData({ ...(formData ?? {}), birthDate: event.target.value });
              }}
            />
            <Inputs
              id="email"
              name="email"
              type="email"
              label="ایمیل"
              autoComplete="email"
              value={formData?.email}
              onChange={(event) => {
                setFormData({ ...(formData ?? {}), email: event.target.value });
              }}
            />
          </div>

          {/* Footer */}
          <div className="flex gap-3 border-t border-slate-200 px-6 py-4">
            <Buttons
              name="ذخیره تغییرات"
              width="w-full"
              color="bg-indigo-600 py-3 text-white hover:bg-indigo-700"
              type="submit"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
