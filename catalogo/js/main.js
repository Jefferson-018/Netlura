import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';
import { createHero } from './components/Hero.js';

let allItems = [...new Map(categories.flatMap(c => c.items).map(item => [item.id, item])).values()];

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Initialize Hero Banner with the first item
    if(allItems.length > 0) createHero(allItems[0]);

    // Search Component Init
    const searchIcon = document.getElementById('search-icon');
    const searchInput = document.getElementById('search-input');
    const searchContainer = document.querySelector('.search-container');

    if (searchIcon && searchInput && searchContainer) {
        searchIcon.addEventListener('click', () => {
            searchContainer.classList.toggle('active');
            if(searchContainer.classList.contains('active')) searchInput.focus();
        });

        searchInput.addEventListener('input', (e) => {
            renderCatalog(e.target.value.toLowerCase());
        });
    }

    // Listen to custom local storage event triggered by Card.js
    window.addEventListener('storage', () => {
        const term = searchInput ? searchInput.value.toLowerCase() : '';
        renderCatalog(term);
    });

    renderCatalog('');
});

function renderCatalog(searchTerm) {
    const container = document.getElementById('main-content');
    if (!container) return;
    
    const prevScroll = window.scrollY; // Fix for "jumping to hero banner"
    container.innerHTML = ''; // Clear current rendering

    let catsToRender = JSON.parse(JSON.stringify(categories)); // Deep copy to prevent mutation
    
    // Construct "Minha Lista"
    let savedIds = JSON.parse(localStorage.getItem('minhaLista')) || [];
    let savedItems = allItems.filter(item => savedIds.includes(item.id));
    
    if (savedItems.length > 0) {
        catsToRender.unshift({
            title: "Minha Lista",
            items: savedItems
        });
    }

    // Filter by search term
    if (searchTerm) {
        catsToRender = catsToRender.map(cat => ({
            ...cat,
            items: cat.items.filter(item => item.title && item.title.toLowerCase().includes(searchTerm))
        })).filter(cat => cat.items.length > 0);
    }

    // Render new carousels
    if (catsToRender.length === 0) {
        container.innerHTML = '<p style="padding: 0 4%; color: gray; font-size: 1.2rem;">Nenhum título encontrado para sua pesquisa.</p>';
    } else {
        catsToRender.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }

    // Restore scroll after dom updates
    setTimeout(() => window.scrollTo(0, prevScroll), 0);
}
