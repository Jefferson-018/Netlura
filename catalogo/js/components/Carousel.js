import { createCard } from './Card.js';

export function createCarousel(category) {
    const section = document.createElement('div');
    section.className = 'slider-section';

    // Header for Title and Indicators
    const header = document.createElement('div');
    header.className = 'slider-header';

    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.innerText = category.title;

    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';

    header.appendChild(title);
    header.appendChild(indicators);
    section.appendChild(header);

    // Wrapper for row and arrows
    const wrapper = document.createElement('div');
    wrapper.className = 'slider-wrapper';

    // Left Arrow
    const btnLeft = document.createElement('button');
    btnLeft.className = 'slider-btn slider-btn-left';
    btnLeft.innerHTML = '<i class="fas fa-chevron-left"></i>';

    // Movie Row
    const row = document.createElement('div');
    row.className = 'movie-row';

    category.items.forEach(item => {
        const card = createCard(item);
        row.appendChild(card);
    });

    // Right Arrow
    const btnRight = document.createElement('button');
    btnRight.className = 'slider-btn slider-btn-right';
    btnRight.innerHTML = '<i class="fas fa-chevron-right"></i>';

    // Mount logic
    wrapper.appendChild(btnLeft);
    wrapper.appendChild(row);
    wrapper.appendChild(btnRight);
    
    // Add Scroll Listeners
    btnLeft.addEventListener('click', () => {
        row.scrollBy({ left: -window.innerWidth / 1.5, behavior: 'smooth' });
    });
    btnRight.addEventListener('click', () => {
        row.scrollBy({ left: window.innerWidth / 1.5, behavior: 'smooth' });
    });

    section.appendChild(wrapper);
    return section;
}
