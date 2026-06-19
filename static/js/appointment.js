
      fetch("header.html")
        .then((response) => response.text())
        .then((data) => {
          document.getElementById("header-placeholder").innerHTML = data;



          // --- init active toggle ---
          const navLinks = document.querySelectorAll(".top-nav-menu a");
          navLinks.forEach((link) => {
            link.addEventListener("click", (e) => {
              // همه‌ی لینک‌ها رو deactivate کن
              navLinks.forEach((l) => l.classList.remove("active"));
              // به لینک کلیک‌شده active بده
              e.currentTarget.classList.add("active");
            });
          });
          // --------------------------------
        });
      const container = document.getElementById("cardsContainer");
      const countEl = document.getElementById("appsCount");

      function renderAppointments() {
        const apps = JSON.parse(localStorage.getItem("appointments") || "[]");
        container.innerHTML = "";
        countEl.textContent =
          apps.length > 0
            ? `شما ${apps.length} نوبت دارید`
            : "هنوز نوبتی ثبت نشده";

        if (!apps.length) {
          container.innerHTML = `<div class="empty-state">
          <i class="fa-regular fa-calendar-xmark" style="font-size:48px;margin-bottom:12px;"></i>
          هنوز نوبتی ثبت نکرده‌اید.
        </div>`;
          return;
        }

        apps.forEach((a, idx) => {
          const card = document.createElement("div");
          card.className = "card";
          card.innerHTML = `
          <div class="card-header">
            <div class="avatar-sm"><i class="fa-solid fa-user-doctor"></i></div>
            <div class="info">
              <div class="name">${a.doctorName}</div>
              <div class="spec">${a.speciality}</div>
            </div>
          </div>
          <div class="card-body">
            <div class="datetime">
              <i class="fa-regular fa-calendar"></i>
              <span>${a.date}</span>
            </div>
            <div class="datetime">
              <i class="fa-regular fa-clock"></i>
              <span>${a.time}</span>
            </div>
            <button class="btn-cancel" data-index="${idx}">
              <i class="fa fa-trash"></i> لغو
            </button>
          </div>
        `;
          container.append(card);
        });

        // دکمه‌های لغو را فعال می‌کنیم
        container.querySelectorAll(".btn-cancel").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            const idx = +e.currentTarget.dataset.index;
            if (!confirm("آیا می‌خواهید این نوبت را لغو کنید؟")) return;
            const arr = JSON.parse(
              localStorage.getItem("appointments") || "[]",
            );
            arr.splice(idx, 1);
            localStorage.setItem("appointments", JSON.stringify(arr));
            renderAppointments();
          });
        });
      }

      // رندر اولیه
      renderAppointments();
