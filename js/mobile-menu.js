document.addEventListener("DOMContentLoaded", () => {

    const burgerBtn = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('navLinks');

    if (burgerBtn && mobileMenu) {

        burgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mobileMenu.classList.toggle('active-mobile');
            burgerBtn.setAttribute('aria-expanded', String(isOpen));
            burgerBtn.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
        });

        mobileMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        const actualLinks =
            mobileMenu.querySelectorAll('a:not(.dropbtn)');

        actualLinks.forEach(link => {

            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active-mobile');
                burgerBtn.setAttribute('aria-expanded', 'false');
                burgerBtn.setAttribute('aria-label', 'Open navigation');
            });

        });

        document.addEventListener('click', () => {
            mobileMenu.classList.remove('active-mobile');
            burgerBtn.setAttribute('aria-expanded', 'false');
            burgerBtn.setAttribute('aria-label', 'Open navigation');
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && mobileMenu.classList.contains('active-mobile')) {
                mobileMenu.classList.remove('active-mobile');
                burgerBtn.setAttribute('aria-expanded', 'false');
                burgerBtn.setAttribute('aria-label', 'Open navigation');
                burgerBtn.focus();
            }
        });
    }

});
