// ===== Active Nav Link on Scroll =====
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
});


// انتظار تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', () => {
    // البحث عن زر الثيم باستخدام id أو class
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) {
        console.error('الزر #themeToggle غير موجود في الصفحة');
        return;
    }

    const htmlElement = document.documentElement; // عنصر <html>

    // ----- استعادة الوضع المخزن -----
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        htmlElement.classList.add('light');
    } else {
        // إذا لم يكن هناك تفضيل محفوظ، اجعل الوضع الافتراضي هو dark
        htmlElement.classList.remove('light');
        if (!savedTheme) localStorage.setItem('theme', 'dark');
    }

    // ----- تبديل الوضع عند الضغط على الزر -----
    toggleBtn.addEventListener('click', () => {
        // تبديل class "light" على عنصر html
        htmlElement.classList.toggle('light');

        // تحديد الوضع الجديد وحفظه
        const isLight = htmlElement.classList.contains('light');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');

        // للفحص في Console (اختياري)
        console.log(`الوضع الحالي: ${isLight ? 'فاتح ☀️' : 'داكن 🌙'}`);
    });
});


// ===== Scroll Down Button (اكتشف المزيد) =====
document.addEventListener('DOMContentLoaded', function() {
    const scrollBtn = document.querySelector('.scroll-indicator');
    
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            // نحاول ننزل لقسم "عنّي"
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                // لو مفيش، ينزل بارتفاع الشاشة
                window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
            }
        });
    }
});


// ===== Filter Buttons Functionality =====
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const allCards = document.querySelectorAll('.projects-grid .card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.dataset.filter;

            // إزالة active من كل الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // إضافة active للزر المضغوط
            this.classList.add('active');

            // تصفية الكروت
            allCards.forEach(card => {
                const badge = card.querySelector('.card-badge');
                let cardType = '';
                if (badge) {
                    const classes = badge.className.split(' ');
                    classes.forEach(cls => {
                        if (cls.startsWith('badge-')) {
                            cardType = cls.replace('badge-', '');
                        }
                    });
                }

                if (filterValue === 'all' || cardType === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});



// ===== Testimonials Carousel =====
document.addEventListener('DOMContentLoaded', function() {

    // جلب العناصر
    const track = document.getElementById('testimonialsTrack');
    const cards = track.querySelectorAll('.testimonial-card');
    const totalCards = cards.length;
    const cardsPerPage = 3;
    let currentIndex = 0;
    let isTransitioning = false;

    // ===== دالة إخفاء كل الكروت =====
    function hideAllCards() {
        cards.forEach(card => {
            card.classList.add('hidden');
        });
    }

    // ===== دالة إظهار 3 كروت =====
    function showCards(startIndex) {
        if (isTransitioning) return;
        isTransitioning = true;

        // نخفي كل الكروت
        hideAllCards();

        // بعد 50ms نضيف class الإظهار على الكروت المطلوبة
        setTimeout(() => {
            for (let i = 0; i < cardsPerPage; i++) {
                const idx = (startIndex + i) % totalCards;
                cards[idx].classList.remove('hidden');
            }
            isTransitioning = false;
        }, 50);
    }

    // ===== التنقل للسابق =====
    function prevCards() {
        if (isTransitioning) return;
        currentIndex = (currentIndex - cardsPerPage + totalCards) % totalCards;
        showCards(currentIndex);
    }

    // ===== التنقل للتالي =====
    function nextCards() {
        if (isTransitioning) return;
        currentIndex = (currentIndex + cardsPerPage) % totalCards;
        showCards(currentIndex);
    }

    // ===== ربط الأزرار =====
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');

    if (prevBtn) {
        prevBtn.addEventListener('click', prevCards);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', nextCards);
    }

    // ===== العرض الأول (أول 3 كروت) =====
    showCards(currentIndex);

});



// ===== Contact Form Validation =====
document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('contactForm');

    if (!form) return;

    // ===== دالة التحقق من الحقول =====
    function validateForm() {
        let isValid = true;

        // 1. الاسم الكامل (أحرف فقط)
        const name = document.getElementById('fullName');
        const nameError = document.getElementById('nameError');
        const nameValue = name.value.trim();
        const nameRegex = /^[\u0600-\u06FF\u0750-\u077F\sA-Za-z]+$/;

        if (!nameValue || !nameRegex.test(nameValue)) {
            name.parentElement.classList.add('error');
            nameError.classList.add('visible');
            isValid = false;
        } else {
            name.parentElement.classList.remove('error');
            nameError.classList.remove('visible');
        }

        // 2. البريد الإلكتروني
        const email = document.getElementById('email');
        const emailError = document.getElementById('emailError');
        const emailValue = email.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValue || !emailRegex.test(emailValue)) {
            email.parentElement.classList.add('error');
            emailError.classList.add('visible');
            isValid = false;
        } else {
            email.parentElement.classList.remove('error');
            emailError.classList.remove('visible');
        }

        // 3. رقم الهاتف (مصري)
        const phone = document.getElementById('phone');
        const phoneError = document.getElementById('phoneError');
        const phoneValue = phone.value.trim();
        // مع أو بدون +20 في البداية
        const phoneRegex = /^(\+20|0)?(10|11|12|15)[0-9]{8}$/;

        if (!phoneValue || !phoneRegex.test(phoneValue.replace(/\s/g, ''))) {
            phone.parentElement.classList.add('error');
            phoneError.classList.add('visible');
            isValid = false;
        } else {
            phone.parentElement.classList.remove('error');
            phoneError.classList.remove('visible');
        }

        const projectType = document.getElementById('projectType');
        const projectTypeError = document.getElementById('projectTypeError');

        if (!projectType.value) {
            projectType.parentElement.classList.add('error');
            projectTypeError.classList.add('visible');
            isValid = false;
        } else {
            projectType.parentElement.classList.remove('error');
            projectTypeError.classList.remove('visible');
        }

        const budget = document.getElementById('budget');
        const budgetError = document.getElementById('budgetError');

        if (!budget.value) {
            budget.parentElement.classList.add('error');
            budgetError.classList.add('visible');
            isValid = false;
        } else {
            budget.parentElement.classList.remove('error');
            budgetError.classList.remove('visible');
        }

        const details = document.getElementById('projectDetails');
        const detailsError = document.getElementById('detailsError');

        if (!details.value.trim()) {
            details.parentElement.classList.add('error');
            detailsError.classList.add('visible');
            isValid = false;
        } else {
            details.parentElement.classList.remove('error');
            detailsError.classList.remove('visible');
        }

        return isValid;
    }

    // ===== عند إرسال النموذج =====
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const isValid = validateForm();

        if (isValid) {

            Swal.fire({
                icon: 'success',
                title: 'تم الإرسال!',
                text: 'شكراً لتواصلك، سنرد عليك في أقرب وقت',
                confirmButtonColor: '#6c63ff',
                confirmButtonText: 'حسناً'
            });

            form.reset();

            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
            document.querySelectorAll('.error-message').forEach(msg => {
                msg.classList.remove('visible');
            });
        } else {

            const firstError = form.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                const input = firstError.querySelector('input, select, textarea');
                if (input) input.focus();
            }
        }
    });

    // ===== إزالة الخطأ أثناء الكتابة أو التغيير =====
    const fields = form.querySelectorAll('input, select, textarea');
    fields.forEach(field => {
        field.addEventListener('input', function() {
            const group = this.closest('.form-group');
            if (group) {
                group.classList.remove('error');
                const errorMsg = group.querySelector('.error-message');
                if (errorMsg) errorMsg.classList.remove('visible');
            }
        });

        field.addEventListener('change', function() {
            const group = this.closest('.form-group');
            if (group) {
                group.classList.remove('error');
                const errorMsg = group.querySelector('.error-message');
                if (errorMsg) errorMsg.classList.remove('visible');
            }
        });
    });

});




// ===== Scroll to Top (Fixed Rocket) =====
document.addEventListener('DOMContentLoaded', function() {
    const scrollBtn = document.getElementById('scrollToTopBtn');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});






// ============================================================
// ===== Settings Panel - Full JavaScript =====
// ============================================================

document.addEventListener('DOMContentLoaded', function() {

    // ===== 1. عناصر الواجهة =====
    const settingsBtn = document.getElementById('settingsToggle');
    const settingsPanel = document.getElementById('settingsPanel');
    const closeBtn = document.getElementById('closeSettings');
    const resetBtn = document.getElementById('resetSettings');
    const fontOptions = document.querySelectorAll('.font-option');
    const themeOptions = document.querySelectorAll('.theme-option');
    const root = document.documentElement;

    // ===== 2. دوال فتح وإغلاق اللوحة =====
    function openSettings() {
        settingsPanel.classList.add('open');
        settingsBtn.classList.add('open');
    }

    function closeSettings() {
        settingsPanel.classList.remove('open');
        settingsBtn.classList.remove('open');
    }

    // ===== 3. أحداث الفتح والإغلاق =====
    if (settingsBtn) {
        settingsBtn.addEventListener('click', function() {
            if (settingsPanel.classList.contains('open')) {
                closeSettings();
            } else {
                openSettings();
            }
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeSettings);
    }

    // إغلاق عند الضغط خارج اللوحة
    document.addEventListener('click', function(e) {
        if (settingsPanel && settingsPanel.classList.contains('open')) {
            const isClickInside = settingsPanel.contains(e.target) || settingsBtn.contains(e.target);
            if (!isClickInside) {
                closeSettings();
            }
        }
    });

    // إغلاق عند الضغط على Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && settingsPanel && settingsPanel.classList.contains('open')) {
            closeSettings();
        }
    });

    // ===== 4. دوال تغيير الخط =====
    function setFont(fontName) {
        document.body.style.fontFamily = `'${fontName}', 'Tajawal', sans-serif`;
        localStorage.setItem('selectedFont', fontName);
        fontOptions.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.font === fontName);
        });
    }

    // أحداث تغيير الخط
    fontOptions.forEach(option => {
        option.addEventListener('click', function() {
            const font = this.dataset.font;
            setFont(font);
        });
    });

    // ===== 5. دوال تغيير اللون (تعمل على كل العناصر) =====
    function darkenColor(hex, percent) {
        let r = parseInt(hex.slice(1, 3), 16);
        let g = parseInt(hex.slice(3, 5), 16);
        let b = parseInt(hex.slice(5, 7), 16);
        r = Math.max(0, r - percent);
        g = Math.max(0, g - percent);
        b = Math.max(0, b - percent);
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    }

    function setTheme(color) {
        const dark = darkenColor(color, 20);
        root.style.setProperty('--primary-color', color);
        root.style.setProperty('--primary-dark', dark);
        localStorage.setItem('selectedTheme', color);

        themeOptions.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.color === color);
        });

        // تحديث الأزرار والأيقونات التي تعتمد على اللون
        document.querySelectorAll('.settings-btn, .btn-primary-gradient, .btn-start-project, .btn-submit, .scroll-to-top').forEach(el => {
            el.style.setProperty('--primary-color', color);
        });
    }

    // أحداث تغيير اللون
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const color = this.dataset.color;
            setTheme(color);
        });
    });

    // ===== 6. إعادة الضبط =====
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            setFont('Tajawal');
            setTheme('#6c63ff');
            closeSettings();

            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'success',
                    title: 'تم إعادة الضبط',
                    text: 'تم استعادة الإعدادات الافتراضية',
                    confirmButtonColor: '#6c63ff',
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    }

    // ===== 7. تحميل الإعدادات المحفوظة =====
    const savedFont = localStorage.getItem('selectedFont');
    if (savedFont) {
        setFont(savedFont);
    }

    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
        setTheme(savedTheme);
    }

});






