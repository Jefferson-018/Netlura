import { getYouTubeId } from '../utils.js';

export function createModal(item) {
    const modalContainer = document.getElementById('modal-container');
    const videoId = getYouTubeId(item.youtube);
    
    modalContainer.innerHTML = `
        <div class="modal-overlay active" id="modal-overlay">
            <div class="modal-content">
                <button class="modal-close" id="modal-close"><i class="fas fa-times"></i></button>
                <div class="modal-video-container">
                    <iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=1" allow="autoplay; fullscreen" allowfullscreen></iframe>
                </div>
                <div class="modal-info">
                    <h2 class="modal-title">${item.title}</h2>
                    <p class="modal-desc">${item.desc}</p>
                    <div style="display:flex; gap: 15px;">
                        <button class="btn-hero btn-play" onclick="window.location.href='player.html?v=${videoId}'"><i class="fas fa-play"></i> Assistir</button>
                        <button class="btn-icon" id="modal-btn-list" style="width:45px; height:45px; font-size:18px;"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-close').addEventListener('click', () => {
        modalContainer.innerHTML = ''; // Close modal
    });
    
    // Setup listener for Minha Lista in modal
    const btnList = document.getElementById('modal-btn-list');
    btnList.addEventListener('click', () => {
        let myList = JSON.parse(localStorage.getItem('minhaLista')) || [];
        if (!myList.includes(item.id)) {
            myList.push(item.id);
            localStorage.setItem('minhaLista', JSON.stringify(myList));
            btnList.innerHTML = '<i class="fas fa-check"></i>';
            window.dispatchEvent(new Event('storage')); // trigger reload
        }
    });

    // Close on overlay click
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
        if(e.target === document.getElementById('modal-overlay')) {
            modalContainer.innerHTML = '';
        }
    });
}
