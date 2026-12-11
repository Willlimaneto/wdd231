import { initPage } from './nav.mjs';
import { getData } from './data.mjs';

initPage();

const nextMatchBox = document.querySelector('#next-match-card');
const upcomingList = document.querySelector('#upcoming-list');
const favoriteSelect = document.querySelector('#favorite');

function formatDate(isoDate) {
    return new Date(isoDate).toLocaleString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short'
    });
}

function displayNextMatch(match) {
    nextMatchBox.innerHTML = `
        <p class="competition">${match.competition}</p>
        <p class="teams">${match.home} vs ${match.away}</p>
        <p><time datetime="${match.date}">${formatDate(match.date)}</time></p>
        <p>${match.where} match</p>
    `;
}

function displayUpcoming(matches) {
    upcomingList.innerHTML = matches.map((match) => `
        <li>
            <strong>${match.home} vs ${match.away}</strong><br>
            <time datetime="${match.date}">${formatDate(match.date)}</time><br>
            ${match.competition}
        </li>
    `).join('');
}

async function showFixtures() {
    const fixtures = await getData('fixtures.json');

    if (!fixtures) {
        nextMatchBox.textContent = 'Match information is not available right now.';
        return;
    }

    const now = new Date();
    const upcoming = fixtures
        .filter((match) => new Date(match.date) > now)
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (upcoming.length === 0) {
        nextMatchBox.textContent = 'No upcoming matches are scheduled right now.';
        return;
    }

    displayNextMatch(upcoming[0]);
    displayUpcoming(upcoming.slice(1, 4));
}

async function fillPlayerOptions() {
    const players = await getData('squad.json');

    if (!players) {
        return;
    }

    const options = [...players]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((player) => `<option value="${player.name}">${player.name}</option>`)
        .join('');

    favoriteSelect.insertAdjacentHTML('beforeend', options);
}

showFixtures();
fillPlayerOptions();
