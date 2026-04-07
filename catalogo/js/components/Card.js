import { getYouTubeId, getRandomMatchScore, getRandomDuration, getRandomAgeBadge } from '../utils.js';
import { createModal } from './Modal.js';

export function createCard(item) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    if (item.progress) { card.classList.add('has-progress'); }

    const img = document.createElement('img');
    img.src = item.img;
    img.alt = `Movie cover`;

    const iframe = document.createElement('iframe');
    iframe.frameBorder = "0";
    iframe.allow = "autoplay; encrypted-media";

    const videoId = getYouTubeId(item.youtube);

    card.appendChild(iframe);
    card.appendChild(img);

    const ageBadge = getRandomAgeBadge();

    const details = document.createElement('div');
    details.className = 'card-details';
    
    // check if it's in list
    let myList = JSON.parse(localStorage.getItem('minhaLista')) || [];
    let isSaved = myList.includes(item.id);

    details.innerHTML = `
        <div class="details-buttons">
            <div class="left-buttons">
                <button class="btn-icon btn-play-icon btn-play-action"><i class="fas fa-play" style="margin-left:2px;"></i></button>
                <button class="btn-icon btn-plus btn-list-action">
                    <i class="${isSaved ? 'fas fa-check' : 'fas fa-plus'}"></i>
                </button>
                <button class="btn-icon"><i class="fas fa-thumbs-up"></i></button>
            </div>
            <div class="right-buttons">
                <button class="btn-icon btn-chevron btn-chevron-action"><i class="fas fa-chevron-down"></i></button>
            </div>
        </div>
        <div class="details-info">
            <span class="match-score">${getRandomMatchScore()}% relevante</span>
            <span class="age-badge ${ageBadge.class}">${ageBadge.text}</span>
            <span class="duration">${getRandomDuration(item.progress)}</span>
            <span class="resolution">HD</span>
        </div>
        <div class="details-tags">
            <span>Empolgante</span>
            <span>Ação</span>
        </div>
    `;
    card.appendChild(details);

    if (item.progress) {
        const pbContainer = document.createElement('div');
        pbContainer.className = 'progress-bar-container';
        const pbValue = document.createElement('div');
        pbValue.className = 'progress-value';
        pbValue.style.width = `${item.progress}%`;
        pbContainer.appendChild(pbValue);
        card.appendChild(pbContainer);
    }

    let playTimeout;
    card.addEventListener('mouseenter', () => {
        const rect = card.getBoundingClientRect();
        const windowWidth = window.innerWidth;
        if (rect.left < 100) card.classList.add('origin-left');
        else if (rect.right > windowWidth - 100) card.classList.add('origin-right');
        
        playTimeout = setTimeout(() => {
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${videoId}`;
            iframe.classList.add('playing');
            img.classList.add('playing-video');
        }, 600);
    });

    card.addEventListener('mouseleave', () => {
        clearTimeout(playTimeout);
        iframe.classList.remove('playing');
        img.classList.remove('playing-video');
        iframe.src = "";
        card.classList.remove('origin-left');
        card.classList.remove('origin-right');
    });

    // Event Listeners for buttons
    details.querySelector('.btn-play-action').addEventListener('click', (e) => {
        e.stopPropagation();
        window.location.href = `player.html?v=${videoId}`;
    });

    details.querySelector('.btn-chevron-action').addEventListener('click', (e) => {
        e.stopPropagation();
        createModal(item);
    });

    details.querySelector('.btn-list-action').addEventListener('click', (e) => {
        e.stopPropagation();
        let listArr = JSON.parse(localStorage.getItem('minhaLista')) || [];
        if (!listArr.includes(item.id)) {
            listArr.push(item.id);
            localStorage.setItem('minhaLista', JSON.stringify(listArr));
            details.querySelector(`.btn-list-action i`).className = 'fas fa-check';
            window.dispatchEvent(new Event('storage')); // trigger reload for main list
        } else {
            listArr = listArr.filter(i => i !== item.id);
            localStorage.setItem('minhaLista', JSON.stringify(listArr));
            details.querySelector(`.btn-list-action i`).className = 'fas fa-plus';
            window.dispatchEvent(new Event('storage'));
        }
    });

    // Click on card opens modal
    img.addEventListener('click', () => createModal(item));

    return card;
}
