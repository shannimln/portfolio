document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const navMenu = document.getElementById('navMenu');
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('hidden');
        });
    }

    // Animation simple sur les sections
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.add('opacity-0', 'translate-y-4');
        setTimeout(() => {
            sec.classList.remove('opacity-0', 'translate-y-4');
            sec.classList.add('transition', 'duration-700', 'opacity-100', 'translate-y-0');
        }, 300);
    });
});