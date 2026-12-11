import { initPage } from './nav.mjs';
import { getData } from './data.mjs';

initPage();

const STORAGE_KEY = 'madridistaHubFavorites';

const cards = document.querySelector('#player-cards');
const positionFilter = document.querySelector('#position-filter');
const favoritesOnly = document.querySelector('#favorites-only');
const playerCount = document.querySelector('#player-count');
const dialog = document.querySelector('#player-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDetails = document.querySelector('#dialog-details');
const closeButton = document.querySelector('#close-dialog');

let players = [];
let favorites = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveFavorites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function displayPlayers(list) {
    playerCount.textContent = `Showing ${list.length} of ${players.length} players`;

    if (list.length === 0) {
        cards.innerHTML = '<p>No players match your choices.</p>';
        return;
    }

    cards.innerHTML = list.map((player) => {
        const isFavorite = favorites.includes(player.id);
        return `
            <article class="card player-card">
                <p class="shirt-number">${player.number}</p>
                <h2>${player.name}</h2>
                <p>${player.role}</p>
                <p>${player.country}</p>
                <div class="card-actions">
                    <button type="button" class="button details-button" data-id="${player.id}">Details</button>
                    <button type="button" class="favorite-button" data-id="${player.id}"
                        aria-pressed="${isFavorite}" aria-label="Favorite ${player.name}">${isFavorite ? '\u2605' : '\u2606'}</button>
                </div>
            </article>
        `;
    }).join('');
}

function applyFilters() {
    let list = players;

    if (positionFilter.value !== 'all') {
        list = list.filter((player) => player.position === positionFilter.value);
    }

    if (favoritesOnly.checked) {
        list = list.filter((player) => favorites.includes(player.id));
    }

    displayPlayers(list);
}

function showDetails(player) {
    dialogTitle.textContent = player.name;
    dialogDetails.innerHTML = `
        <dt>Shirt number</dt>
        <dd>${player.number}</dd>
        <dt>Position</dt>
        <dd>${player.position}</dd>
        <dt>Role</dt>
        <dd>${player.role}</dd>
        <dt>Country</dt>
        <dd>${player.country}</dd>
        <dt>Your favorite?</dt>
        <dd>${favorites.includes(player.id) ? 'Yes' : 'Not yet'}</dd>
    `;
    dialog.showModal();
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((favoriteId) => favoriteId !== id);
    } else {
        favorites = [...favorites, id];
    }

    saveFavorites();
    applyFilters();

    // The cards were redrawn, so give the keyboard focus back to the same star
    const star = cards.querySelector(`.favorite-button[data-id="${id}"]`);
    if (star) {
        star.focus();
    }
}

// One listener on the container still works after the cards are redrawn
cards.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) {
        return;
    }

    const player = players.find((item) => item.id === button.dataset.id);

    if (button.classList.contains('details-button')) {
        showDetails(player);
    } else if (button.classList.contains('favorite-button')) {
        toggleFavorite(player.id);
    }
});

positionFilter.addEventListener('change', applyFilters);
favoritesOnly.addEventListener('change', applyFilters);

closeButton.addEventListener('click', () => dialog.close());

// Clicking the dark area behind the dialog also closes it
dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

async function start() {
    const data = await getData('squad.json');

    if (!data) {
        playerCount.textContent = 'The squad could not be loaded right now. Please try again later.';
        return;
    }

    players = data;
    applyFilters();
}

start();
