// Shared by every page: hamburger menu + footer dates
export function initPage() {
    const navButton = document.querySelector('#nav-button');
    const navBar = document.querySelector('#nav-bar');

    navButton.addEventListener('click', () => {
        const isOpen = navBar.classList.toggle('open');
        navButton.setAttribute('aria-expanded', isOpen);
    });

    document.querySelector('#year').textContent = new Date().getFullYear();
    document.querySelector('#lastModified').textContent = document.lastModified;
}
