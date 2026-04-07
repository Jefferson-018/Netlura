import { getYouTubeId } from '../utils.js';
import { createModal } from './Modal.js';

export function createHero(item) {
    const heroContainer = document.getElementById('hero-container');
    const videoId = getYouTubeId(item.youtube);
    
    heroContainer.innerHTML = `
        <div class="hero-banner">
            <iframe class="hero-video" src="https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}" allow="autoplay; fullscreen" frameborder="0"></iframe>
            <div class="hero-overlay">
                <h1 class="hero-title">${item.title}</h1>
                <p class="hero-desc">${item.desc}</p>
                <div class="hero-buttons">
                    <button class="btn-hero btn-play" onclick="window.location.href='player.html?v=${videoId}'"><i class="fas fa-play"></i> Assistir</button>
                    <button class="btn-hero btn-info" id="hero-btn-info"><i class="fas fa-info-circle"></i> Mais informações</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('hero-btn-info').addEventListener('click', () => {
        createModal(item);
    });
}
