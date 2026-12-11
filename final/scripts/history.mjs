import { initPage } from './nav.mjs';
import { getData } from './data.mjs';

initPage();

const timeline = document.querySelector('#timeline');
const legendCards = document.querySelector('#legend-cards');

function displayTimeline(events) {
    timeline.innerHTML = events.map((event) => {
        const isTrophy = event.category === 'trophy';
        return `
            <li class="timeline-item">
                <div class="timeline-when">
                    <p class="year">${event.year}</p>
                    ${isTrophy ? '<img src="images/trophy.svg" alt="Gold trophy icon" width="40" height="40" loading="lazy">' : ''}
                </div>
                <div class="timeline-body">
                    <h3>${event.title}</h3>
                    <p>${event.description}</p>
                    <p class="tag ${event.category}">${isTrophy ? 'Trophy' : 'Club milestone'}</p>
                </div>
            </li>
        `;
    }).join('');
}

function displayLegends(legends) {
    legendCards.innerHTML = [...legends]
        .sort((a, b) => a.from - b.from)
        .map((legend) => `
            <article class="card legend-card">
                <h3>${legend.name}</h3>
                <p class="meta">${legend.position} \u00B7 ${legend.country}</p>
                <p><strong>${legend.from}\u2013${legend.to}</strong></p>
                <p>${legend.knownFor}</p>
            </article>
        `).join('');
}

async function start() {
    const events = await getData('history.json');
    const legends = await getData('legends.json');

    if (events) {
        displayTimeline(events);
    } else {
        timeline.textContent = 'The timeline could not be loaded right now.';
    }

    if (legends) {
        displayLegends(legends);
    } else {
        legendCards.textContent = 'The legends could not be loaded right now.';
    }
}

start();
