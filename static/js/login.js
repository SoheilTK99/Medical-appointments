  (function() {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const formTitle = document.getElementById('formTitle');
    const toggleText = document.getElementById('toggleText');
    const toggleAction = document.getElementById('toggleAction');
    const message = document.getElementById('formMessage');

    function showMsg(text, isSuccess = false) {
      message.textContent = text;
      message.className = 'message show';
      if (isSuccess) message.classList.add('success');
      else message.classList.remove('success');
    }

    function clearMsg() {
      message.className = 'message';
      message.textContent = '';
    }

    let isRegisterMode = true;

    function toggleMode(showRegister) {
      isRegisterMode = showRegister;
      if (showRegister) {
        registerForm.classList.remove('hidden');
        loginForm.classList.remove('active');
        formTitle.textContent = 'ورود / ثبت نام';
        toggleText.textContent = 'اگر قبلاً ثبت‌نام کرده‌اید:';
        toggleAction.textContent = 'برو به ورود';
        clearMsg();
      } else {
        registerForm.classList.add('hidden');
        loginForm.classList.add('active');
        formTitle.textContent = 'ورود';
        toggleText.textContent = 'اگر حساب ندارید:';
        toggleAction.textContent = 'ثبت‌نام کنید';
        clearMsg();
      }
    }

    toggleAction.addEventListener('click', function(e) {
      e.preventDefault();
      toggleMode(!isRegisterMode);
    });

    function validatePhone(phone) {
      const cleaned = phone.replace(/[\s\-\(\)]/g, '');
      return /^(\+98|0|98)?9\d{9}$/.test(cleaned) || /^9\d{9}$/.test(cleaned);
    }

    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const firstName = document.getElementById('firstName').value.trim();
      const lastName = document.getElementById('lastName').value.trim();
      const phone = document.getElementById('regPhone').value.trim();
      const password = document.getElementById('regPassword').value;
      const agree = document.getElementById('agreeCheck').checked;

      if (firstName.length < 2) {
        showMsg('❌ لطفاً نام را وارد کنید (حداقل ۲ حرف)');
        return;
      }
      if (lastName.length < 2) {
        showMsg('❌ لطفاً نام خانوادگی را وارد کنید');
        return;
      }
      if (!validatePhone(phone)) {
        showMsg('❌ شماره موبایل معتبر نیست (مثال: ۹۱۲۱۲۳۴۵۶۷)');
        return;
      }
      if (password.length < 8) {
        showMsg('❌ رمز عبور باید حداقل ۸ کاراکتر باشد');
        return;
      }
      if (!agree) {
        showMsg('❌ برای ادامه، باید با قوانین سایت موافقت کنید');
        return;
      }

      showMsg(' ✅ ثبت نام موفق! در حال انتقال به داشبورد...', true);
    });

    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const phone = document.getElementById('loginPhone').value.trim();
      const password = document.getElementById('loginPassword').value;

      if (!validatePhone(phone)) {
        showMsg('❌ شماره تماس معتبر نیست');
        return;
      }
      if (password.length < 8) {
        showMsg('❌ رمز عبور باید حداقل ۸ کاراکتر باشد');
        return;
      }

      showMsg('✅ ورود موفق! در حال انتقال به داشبورد...', true);
    });

    function socialHandler(provider) {
      showMsg(`🔵 در حال اتصال به ${provider} ... (شبیه‌سازی)`, false);
    }

    document.getElementById('googleBtn').addEventListener('click', () => socialHandler('گوگل'));
    document.getElementById('appleBtn').addEventListener('click', () => socialHandler('اپل ID'));
    document.getElementById('googleBtn2').addEventListener('click', () => socialHandler('گوگل'));
    document.getElementById('appleBtn2').addEventListener('click', () => socialHandler('اپل ID'));

    document.querySelectorAll('input').forEach(input => {
      input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          const parentForm = this.closest('form');
          if (parentForm) parentForm.dispatchEvent(new Event('submit'));
        }
      });
    });

    toggleMode(true);
  })();
