// LIGHTBOX INTERACTIVITY
const lightbox = document.getElementById('lightbox');
const lbClose = document.getElementById('lb-close');
const lbMediaBox = document.getElementById('lb-media-box');
const lbTitle = document.getElementById('lb-title');
const lbCat = document.getElementById('lb-cat');
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const type = card.getAttribute('data-type');
    const title = card.getAttribute('data-title');
    const cat = card.getAttribute('data-cat');
    
    lbTitle.textContent = title;
    lbCat.textContent = cat;
    lbMediaBox.innerHTML = '';
    
    if (type === 'image') {
      const src = card.getAttribute('data-src');
      const img = document.createElement('img');
      img.src = src;
      img.className = 'lb-media';
      lbMediaBox.appendChild(img);
    } else if (type === 'video') {
      const src = card.getAttribute('data-src');
      const vid = document.createElement('video');
      vid.src = src;
      vid.className = 'lb-media';
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.controls = true;
      lbMediaBox.appendChild(vid);
    } else if (type === 'compare') {
      const before = card.getAttribute('data-before');
      const after = card.getAttribute('data-after');
      const wrap = document.createElement('div');
      wrap.className = 'lb-compare';
      wrap.innerHTML = `
        <div class="lb-half"><span>BEFORE</span><img src="${before}" class="lb-media" style="max-height:60vh;"></div>
        <div class="lb-half"><span>AFTER</span><img src="${after}" class="lb-media" style="max-height:60vh;"></div>
      `;
      lbMediaBox.appendChild(wrap);
    }
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeLb() {
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto';
  setTimeout(() => { lbMediaBox.innerHTML = ''; }, 300);
}

lbClose.addEventListener('click', closeLb);
lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLb(); });
document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLb(); });
