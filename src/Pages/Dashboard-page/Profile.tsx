import { useEffect, useState } from "react";
import ErrorSuccess from "../../Components/ErrorSuccess";
import Loader from "../../Components/Loader";
import Buttons from "../../Components/buttons.tsx";
import EditProfileModal from "../../Components/EditProfileModal";
import type { UserTypes } from "../../Types/Types";

export default function Profile() {
  const [user, setUser] = useState<UserTypes | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isEditProfile, setIsEditProfile] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function getUser() {
      try {
        const response = await fetch("https://dummyjson.com/users/1");

        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        const data = await response.json();

        if (cancelled) return;

        setUser({
          firstName: data.firstName,
          lastName: data.lastName,
          age: data.age,
          email: data.email,
          birthDate: data.birthDate,
          image: data.image,
        });
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    getUser();

    return () => {
      cancelled = true;
    };
  }, []);

  const closeEditProfile = () => {
    setIsEditProfile(false);
  };

  const handleSaved = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 4000);
  };

  return (
    <div className="w-full flex items-start justify-center p-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-md p-6">
        {error && (
          <ErrorSuccess
            message="عدم اتصال به سرور"
            color="bg-red-50 border border-red-300 text-red-700"
          />
        )}
        {saved && (
          <div className="mb-4">
            <ErrorSuccess
              message="تغییرات با موفقیت ذخیره شد"
              color="bg-green-50 border border-green-300 text-green-700"
              variant="success"
            />
          </div>
        )}
        {loading && <Loader />}
        {isEditProfile && (
          <EditProfileModal
            formData={user}
            setFormData={setUser}
            funcClose={closeEditProfile}
            onSaved={handleSaved}
          />
        )}

        <br />
        {/* Profile image */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
            {user?.image ? (
              <img
                src={user.image}
                alt="profile-user"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl text-white">👤</span>
            )}
          </div>
        </div>

        <h2 className="text-xl font-bold text-center text-gray-800 mb-6">
          پروفایل کاربر
        </h2>

        <div className="space-y-4">
          {/* Name */}
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-800">
              <p>
                {user?.firstName} {user?.lastName}
              </p>
            </span>
            <span className="text-gray-500 font-medium">:نام</span>
          </div>

          {/* Age */}
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-800">
              <p>{user?.age}</p>
            </span>
            <span className="text-gray-500 font-medium">:سن</span>
          </div>

          {/* Birth date */}
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-800">
              <p>{user?.birthDate}</p>
            </span>
            <span className="text-gray-500 font-medium">:سال تولد</span>
          </div>

          {/* Email */}
          <div className="flex justify-between pb-2">
            <span className="min-w-0">
              <p className="break-all">{user?.email}</p>
            </span>
            <span className="text-gray-500 font-medium">:ایمیل</span>
          </div>

          <Buttons
            name="ویرایش اطلاعات"
            color={`text-white ${
              loading || error
                ? "bg-stone-500 hover:bg-stone-500"
                : "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500"
            }`}
            width="w-full"
            onClick={() => {
              setIsEditProfile(true);
            }}
            disabled={loading || error}
          />
        </div>
      </div>
    </div>
  );
}
