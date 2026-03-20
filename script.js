console.log('✅ JavaScript подключен и работает!');

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Страница загружена');
    
    const letters = document.querySelectorAll('.logo span');
    console.log('✅ Найдено букв:', letters.length);
    
    letters.forEach((letter, index) => {
        letter.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.2)';
            this.style.transition = 'all 0.3s ease';
            console.log('🖱️ Наведение на букву', index);
        });
        
        letter.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});