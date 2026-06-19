// تابع به‌روزرسانی تعداد نوبت‌ها در هدر (Badge)
function updateAppointmentsCount() {
    const apps = JSON.parse(localStorage.getItem('appointments') || '[]');
    const badge = document.getElementById('appsCountHeader');
    if (badge) {
        badge.textContent = apps.length > 0 ? apps.length : '';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // ۱. مقداردهی اولیه تعداد نوبت‌ها
    updateAppointmentsCount();

    // ۲. مدیریت تغییر نمای گرید / لیست
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const doctorGrid = document.getElementById('doctorGrid');
    const doctorList = document.getElementById('doctorList');

    if (gridViewBtn && listViewBtn && doctorGrid && doctorList) {
        gridViewBtn.addEventListener('click', () => {
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
            doctorGrid.style.display = 'grid';
            doctorList.style.display = 'none';
        });

        listViewBtn.addEventListener('click', () => {
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
            doctorGrid.style.display = 'none';
            doctorList.style.display = 'flex';
        });
    }

    // ۳. مدیریت بوکمارک‌ها
    document.querySelectorAll('.bookmark-btn').forEach((btn) => {
        btn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-regular');
                icon.classList.toggle('fa-solid');
            }
        });
    });

    // ۴. منطق فیلترها
    let activeRating = 0;
    const ratingPills = document.querySelectorAll('.rating-pill');
    const searchInput = document.getElementById('searchInput');
    const specialtyFilter = document.getElementById('specialtyFilter');
    const cityFilter = document.getElementById('cityFilter');
    const insuranceFilter = document.getElementById('insuranceFilter');
    const applyFiltersBtn = document.getElementById('applyFiltersBtn');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');

    function applyFilters() {
        const genderInput = document.querySelector("input[name='gender']:checked");
        const doctorCountElement = document.getElementById('doctorCount');

        const specialty = specialtyFilter ? specialtyFilter.value : '';
        const city = cityFilter ? cityFilter.value : '';
        const insurance = insuranceFilter ? insuranceFilter.value : '';
        const gender = genderInput ? genderInput.value : '';
        const searchText = searchInput ? searchInput.value.trim().toLowerCase() : '';

        const cards = document.querySelectorAll('#doctorGrid .doctor-card, #doctorList .doctor-card-list');
        let visibleCount = 0;

        cards.forEach((card) => {
            let isVisible = true;

            // فیلتر متنی (نام، تخصص، مکان)
            if (searchText) {
                const name = card.querySelector('.doctor-name')?.textContent.toLowerCase() || '';
                const spec = card.querySelector('.doctor-speciality')?.textContent.toLowerCase() || '';
                const loc = card.querySelector('.doctor-location')?.textContent.toLowerCase() || '';
                if (!(name.includes(searchText) || spec.includes(searchText) || loc.includes(searchText))) {
                    isVisible = false;
                }
            }

            // سایر فیلترها بر اساس Dataset
            const cardSpec = card.dataset.specialty || '';
            const cardCity = card.dataset.city || '';
            const cardIns = card.dataset.insurance || '';
            const cardGender = card.dataset.gender || '';
            const rating = parseFloat(card.dataset.rating || '0');

            if (specialty && cardSpec !== specialty) isVisible = false;
            if (city && cardCity !== city) isVisible = false;
            if (insurance && cardIns !== insurance) isVisible = false;
            if (gender && cardGender !== gender) isVisible = false;
            if (rating < activeRating) isVisible = false;

            card.style.display = isVisible ? '' : 'none';
            if (isVisible) visibleCount++;
        });

        if (doctorCountElement) {
            doctorCountElement.textContent = visibleCount + ' پزشک';
        }
    }

    // رویدادهای فیلتر
    ratingPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            ratingPills.forEach((p) => p.classList.remove('active'));
            pill.classList.add('active');
            activeRating = parseFloat(pill.dataset.rating || '0');
            applyFilters();
        });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', applyFilters);

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            if (specialtyFilter) specialtyFilter.selectedIndex = 0;
            if (cityFilter) cityFilter.selectedIndex = 0;
            if (insuranceFilter) insuranceFilter.selectedIndex = 0;
            if (searchInput) searchInput.value = '';
            
            const allGender = document.querySelector("input[name='gender'][value='']");
            if (allGender) allGender.checked = true;

            activeRating = 0;
            ratingPills.forEach((p) => p.classList.remove('active'));
            const allRatingPill = document.querySelector(".rating-pill[data-rating='0']");
            if (allRatingPill) allRatingPill.classList.add('active');

            applyFilters();
        });
    }

    // ۵. هدایت به صفحه رزرو (استفاده از ساختار URL جنگو در صورت لزوم)
    document.querySelectorAll('.btn-times').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const doctorId = btn.dataset.doctorId;
            // توجه: در آینده این را به URL جنگو تغییر می‌دهیم
            window.location.href = `/booking/?doctorId=${encodeURIComponent(doctorId || '')}`;
        });
    });

    // اجرای اولیه فیلتر
    applyFilters();
});
