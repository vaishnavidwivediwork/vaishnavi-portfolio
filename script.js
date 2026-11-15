// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Lightbox / Zoom Logic
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxMediaWrapper = document.getElementById('lightbox-media-wrapper');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const projectItems = document.querySelectorAll('.project-item');

function openLightbox(item) {
    const type = item.getAttribute('data-media-type');
    const title = item.getAttribute('data-title');
    const category = item.getAttribute('data-category');
    
    // Set text
    lightboxTitle.textContent = title;
    lightboxCategory.textContent = category;
    
    // Clear old media
    lightboxMediaWrapper.innerHTML = '';
    
    // Build new media element based on type
    if (type === 'image') {
        const src = item.getAttribute('data-media-src');
        const img = document.createElement('img');
        img.src = src;
        img.className = 'lightbox-media';
        lightboxMediaWrapper.appendChild(img);
    } 
    else if (type === 'video') {
        const src = item.getAttribute('data-media-src');
        const video = document.createElement('video');
        video.src = src;
        video.className = 'lightbox-media';
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.controls = true; // Let them control it when zoomed
        lightboxMediaWrapper.appendChild(video);
    }
    else if (type === 'compare') {
        // Special layout for Before & After
        const beforeSrc = item.getAttribute('data-before-src');
        const afterSrc = item.getAttribute('data-after-src');
        
        const container = document.createElement('div');
        container.className = 'compare-container';
        
        container.innerHTML = `
            <div>
                <span>BEFORE</span>
                <img src="${beforeSrc}" class="lightbox-media" style="max-height:60vh;">
            </div>
            <div>
                <span>AFTER</span>
                <img src="${afterSrc}" class="lightbox-media" style="max-height:60vh;">
            </div>
        `;
        lightboxMediaWrapper.appendChild(container);
    }
    
    // Show Lightbox
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore background scrolling
    
    // Clear inner HTML after fade out to stop videos playing in background
    setTimeout(() => {
        lightboxMediaWrapper.innerHTML = '';
    }, 400);
}

// Event Listeners
projectItems.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
});

lightboxClose.addEventListener('click', closeLightbox);

// Close when clicking the dark background (outside the image/video)
lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) {
        closeLightbox();
    }
});

// Close with Escape key
document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});
