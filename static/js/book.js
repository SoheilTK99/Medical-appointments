document.addEventListener("DOMContentLoaded", () => {
  // -----------------------------
  // گرفتن پارامترهای URL
  // -----------------------------
  function getParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name) || "";
  }

  // -----------------------------
  // فرمت امن تاریخ به YYYY-MM-DD
  // بدون مشکل timezone
  // -----------------------------
  function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  // -----------------------------
  // تبدیل عدد انگلیسی به فارسی
  // -----------------------------
  function toPersianNumber(value) {
    return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  }

  // -----------------------------
  // ست کردن اطلاعات دکتر از URL
  // -----------------------------
  const doctorNameEl = document.querySelector(".doctor-name-lg");
  const doctorSpecialityEl = document.querySelector(".doctor-speciality-lg");

  const docName = getParam("doctorName");
  const docSpec = getParam("speciality");

  if (doctorNameEl && docName) {
    doctorNameEl.textContent = decodeURIComponent(docName);
  }

  if (doctorSpecialityEl && docSpec) {
    doctorSpecialityEl.textContent = decodeURIComponent(docSpec);
  }

  // -----------------------------
  // ساخت تاریخ‌های هفته جاری
  // -----------------------------
  const datePicker = document.getElementById("datePicker");
  const today = new Date();
  const dates = [];

  if (datePicker) {
    datePicker.innerHTML = "";

    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push(d);
    }

    dates.forEach((d, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "date-pill" + (idx === 0 ? " active" : "");
      pill.dataset.idx = idx;

      const weekDay = d.toLocaleDateString("fa-IR", {
        weekday: "short",
      });

      const dayNumber = d.toLocaleDateString("fa-IR", {
        day: "numeric",
      });

      pill.innerHTML = `
        <div>${weekDay}</div>
        <div style="font-weight:600;">${dayNumber}</div>
      `;

      pill.addEventListener("click", () => {
        document.querySelectorAll(".date-pill").forEach((x) => {
          x.classList.remove("active");
        });

        pill.classList.add("active");
      });

      datePicker.appendChild(pill);
    });
  }

  // -----------------------------
  // نمونه اسلات‌ها
  // -----------------------------
  const morningTimes = [
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",

  ];

  const afternoonTimes = [
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
  ];

  function renderSlots(containerId, times) {
    const cont = document.getElementById(containerId);

    if (!cont) return;

    cont.innerHTML = "";

    times.forEach((time) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot-btn";
      btn.textContent = toPersianNumber(time);
      btn.dataset.time = time;

      btn.addEventListener("click", () => {
        document.querySelectorAll(".slot-btn").forEach((x) => {
          x.classList.remove("active");
        });

        btn.classList.add("active");
      });

      cont.appendChild(btn);
    });
  }

  renderSlots("morningSlots", morningTimes);
  renderSlots("afternoonSlots", afternoonTimes);

  // -----------------------------
  // تأیید و ذخیره نوبت
  // -----------------------------
  const confirmBtn = document.getElementById("confirmBtn");

  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      // روز انتخابی
      const activePill = document.querySelector(".date-pill.active");

      if (!activePill) {
        alert("لطفاً یک روز را انتخاب کنید.");
        return;
      }

      const idx = Number(activePill.dataset.idx);

      const selectedDate = new Date(today);
      selectedDate.setDate(today.getDate() + idx);

      const dateStr = formatDate(selectedDate);

      // زمان انتخابی
      const activeSlot = document.querySelector(".slot-btn.active");

      if (!activeSlot) {
        alert("لطفاً یک ساعت را انتخاب کنید.");
        return;
      }

      const timeStr = activeSlot.dataset.time;

      // اطلاعات دکتر
      const doctorName = doctorNameEl
        ? doctorNameEl.textContent.trim()
        : "نام پزشک نامشخص";

      const speciality = doctorSpecialityEl
        ? doctorSpecialityEl.textContent.trim()
        : "تخصص نامشخص";

      // جلوگیری از رزرو تکراری برای همان پزشک، همان روز و همان ساعت
      const appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
      );

      const alreadyExists = appointments.some((item) => {
        return (
          item.doctorName === doctorName &&
          item.date === dateStr &&
          item.time === timeStr
        );
      });

      if (alreadyExists) {
        alert("این نوبت قبلاً رزرو شده است.");
        return;
      }

      const newAppointment = {
        id: Date.now(),
        doctorName,
        speciality,
        date: dateStr,
        time: timeStr,
        status: "reserved",
      };

      appointments.push(newAppointment);

      localStorage.setItem("appointments", JSON.stringify(appointments));

      // اگر تابع آپدیت شمارنده داشتی
      if (typeof updateAppointmentsCount === "function") {
        updateAppointmentsCount();
      }

      // هدایت به صفحه نوبت‌های من
      window.location.href = "appointments.html";
    });
  }

  // -----------------------------
  // بوکمارک دکتر
  // -----------------------------
  document.querySelectorAll(".bookmark-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");

      const icon = btn.querySelector("i");

      if (icon) {
        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");
      }
    });
  });
});
