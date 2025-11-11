// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    new UI();
    
    // إضافة تأثيرات إضافية
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
            header.style.background = 'rgba(30, 41, 59, 0.8)';
        }
    });
});