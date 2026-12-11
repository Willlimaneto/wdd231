import { initPage } from './nav.mjs';

initPage();

const myInfo = new URLSearchParams(window.location.search);

// textContent keeps whatever the visitor typed as plain text
document.querySelector('#first-name').textContent = myInfo.get('firstName');
document.querySelector('#last-name').textContent = myInfo.get('lastName');
document.querySelector('#email').textContent = myInfo.get('email');
document.querySelector('#favorite').textContent = myInfo.get('favorite') || 'No favorite yet';
