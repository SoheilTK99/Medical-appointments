document.addEventListener('DOMContentLoaded', function() {
    // ۱. مدیریت فعال بودن لینک‌های منو (Active Link)
    // در جنگو معمولاً بهتر است این کار سمت سرور انجام شود، 
    // اما اگر می‌خواهی با JS باشد، این کد بهینه‌تر است:
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.top-nav-menu a, .mobile-nav a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // ۲. مدیریت فرم تماس
    const contactForm = document.getElementById('contactForm'); // مطمئن شو id فرم همین باشد
    const sendBtn = document.querySelector('.btn-submit');
    const successMsg = document.getElementById('successMsg');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // جلوگیری از ریلود شدن صفحه

            // گرفتن مقادیر
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const msg = document.getElementById('message').value.trim();

            // اعتبارسنجی ساده
            if (!name || !email || !subject || !msg) {
                alert('لطفاً تمام فیلدها را به درستی پر کنید.');
                return;
            }

            // تغییر ظاهر دکمه هنگام ارسال
            const originalText = sendBtn.innerHTML;
            sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> در حال ارسال...';
            sendBtn.disabled = true;

            // شبیه‌سازی ارسال (در آینده اینجا کد AJAX جنگو قرار می‌گیرد)
            setTimeout(() => {
                // نمایش پیام موفقیت
                successMsg.style.display = 'block';
                successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // بازنشانی فرم
                contactForm.reset();

                // برگرداندن دکمه به حالت اول
                sendBtn.innerHTML = originalText;
                sendBtn.disabled = false;

                // مخفی کردن پیام موفقیت بعد از ۷ ثانیه
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 7000);
            }, 1500);
        });
    }
});

