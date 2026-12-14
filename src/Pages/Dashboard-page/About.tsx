export default function About() {
  return (
    <div dir="rtl" className="w-full flex items-start justify-center p-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-2xl p-6 text-right">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">درباره ما</h1>
        <p className="text-gray-600 leading-7 mb-4">
          این پروژه یک برد مدیریت تسک به سبک کنبان است که با React، TypeScript و
          Tailwind CSS ساخته شده است. هدف آن یادگیری و تمرین مفاهیم مدرن توسعه
          فرانت‌اند مانند مسیریابی، احراز هویت، کامپوننت‌های قابل استفاده مجدد و
          کار با REST API است.
        </p>

        <h2 className="text-lg font-semibold text-gray-800 mb-2">امکانات اصلی</h2>
        <ul className="list-disc pr-5 text-gray-600 space-y-1">
          <li>ثبت‌نام و ورود کاربر با ذخیره رمز عبور به صورت هش‌شده</li>
          <li>برد کنبان با چهار ستون و قابلیت drag و drop</li>
          <li>ایجاد، حذف و ویرایش تسک‌ها</li>
          <li>ذخیره تسک‌ها در localStorage بحيث بعد از رفرش باقی می‌مانند</li>
          <li>نمایش پروفایل کاربر از طریق DummyJSON API</li>
          <li>طراحی واکنش‌گرا برای موبایل و دسکتاپ</li>
        </ul>
      </div>
    </div>
  );
}
