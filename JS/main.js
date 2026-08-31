// 1. وظيفة الزر الترحيبي
function showAlert() {
  alert("مرحباً بك! شكراً لضغطك على الزر واستكشاف موقعي الجديد. 🚀");
}

// 2. وظيفة التبديل بين الوضع الليلي والنهاري (Dark Mode)
const themeToggleBtn = document.getElementById("theme-toggle");

themeToggleBtn.addEventListener("click", () => {
  // التحقق من الثيم الحالي
  const currentTheme = document.documentElement.getAttribute("data-theme");

  if (currentTheme === "dark") {
    // التحويل للوضع الفاتح
    document.documentElement.removeAttribute("data-theme");
    themeToggleBtn.textContent = "تغيير المظهر 🌙";
  } else {
    // التحويل للوضع المظلم
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "تغيير المظهر ☀️";
  }
});
غ;
