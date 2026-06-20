
        let isLoggedIn = true;

        function toggleLoginState() {
            isLoggedIn = !isLoggedIn;
            const statusText = document.getElementById('status-text');
            const formTitle = document.getElementById('form-title');
            const actions = document.getElementById('action-buttons');
            const inputs = document.querySelectorAll('.group input');

            if (isLoggedIn) {
                statusText.innerText = 'فعال (لاگین)';
                statusText.style.color = 'var(--primary-blue)';
                formTitle.innerText = 'اطلاعات حساب کاربری';
                
                actions.innerHTML = `
                    <button class="btn-save">ذخیره تغییرات</button>
                    <button class="btn-logout">خروج از حساب</button>
                `;
                
                inputs.forEach(inp => inp.removeAttribute('disabled'));
                
            } else {
                statusText.innerText = 'نیاز به ثبت‌نام / ورود';
                statusText.style.color = '#ef4444';
                formTitle.innerText = 'ثبت‌نام / ورود به پزشک‌یاب';
                
                actions.innerHTML = `
                    <button class="btn-login" style="width:100%;">ورود / ثبت‌نام</button>
                `;
                
                inputs.forEach(inp => inp.setAttribute('disabled', 'true'));
            }
        }
