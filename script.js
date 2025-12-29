function checkPassword() {
  // 1️⃣ نجيب القيمة اللي كتبها المستخدم في input كلمة السر
  const pass = document.getElementById("password").value;

  // 2️⃣ نجيب العنصر اللي هيظهر رسالة الخطأ لو كلمة السر غلط
  const error = document.getElementById("error");

  // 3️⃣ نتحقق من كلمة السر
  if (pass === "3011") {
    // لو صح، نروح على الصفحة التالية
    window.location.href = "message.html";
  } else {
    // لو غلط، نظهر رسالة الخطأ
    error.style.display = "block";
  }
}
