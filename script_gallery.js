const photos = [
{ src: 'media/galery_3.jpg', alt: 'собор днем, общий вид' },
{ src: 'media/galery_5.png', alt: 'собор днем, с другого ракурса' },
{ src: 'media/galery_1.jpg', alt: 'Собор ночью, общий вид' },
{ src: 'media/galery_2.jpg', alt: 'собор ночью, с другого ракурса' },
{ src: 'media/galery_4.jpg', alt: 'собор изнутри, иконостас' },
{ src: 'media/galery_6.jpg', alt: 'внутреннее пространство' },
{ src: 'media/galery_7.jpg', alt: 'внутреннее пространство' },
];
const sliderTrack = document.getElementById('slider-track');
const sliderDots = document.getElementById('slider-dots');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
let currentIndex = 0;
if (sliderTrack) {
photos.forEach((photo, index) => {
const img = document.createElement('img');
img.src = photo.src;
img.alt = photo.alt;
img.addEventListener('click', () => openLightbox(photo.src, photo.alt));
sliderTrack.appendChild(img);
const dot = document.createElement('button');
dot.className = 'slider-dot';
if (index === 0) dot.classList.add('active');
dot.addEventListener('click', () => goToSlide(index));
sliderDots.appendChild(dot);
});
function updateSlider() {
sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
document.querySelectorAll('.slider-dot').forEach((dot, index) => {
  dot.classList.toggle('active', index === currentIndex);
});
prevBtn.disabled = currentIndex === 0;
nextBtn.disabled = currentIndex === photos.length - 1;
}
function goToSlide(index) {
currentIndex = index;
updateSlider();
}
prevBtn.addEventListener('click', () => {
if (currentIndex > 0) {
currentIndex--;
updateSlider();
}
});
nextBtn.addEventListener('click', () => {
if (currentIndex < photos.length - 1) {
currentIndex++;
updateSlider();
}
});
updateSlider();
}
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
function openLightbox(src, alt) {
if (!lightbox) return;
lightboxImg.src = src;
lightboxImg.alt = alt;
lightbox.classList.add('active');
}
if (lightboxClose) {
lightboxClose.addEventListener('click', () => {
lightbox.classList.remove('active');
});
}
if (lightbox) {
lightbox.addEventListener('click', (e) => {
if (e.target === lightbox) {
lightbox.classList.remove('active');
}
});
}


const video = document.getElementById('cathedral-video');
const playBtn = document.getElementById('play-btn');

if (playBtn && video) {
  
  function updatePlayButton() {
    if (video.paused || video.ended) {
      playBtn.textContent = '▶ Играть';
    } else {
      playBtn.textContent = '⏸ Пауза';
    }
  }
  
  
  video.addEventListener('play', updatePlayButton);
  video.addEventListener('pause', updatePlayButton);
  video.addEventListener('ended', updatePlayButton);
  
  
  playBtn.addEventListener('click', () => {
    if (video.paused || video.ended) {
      video.play();
    } else {
      video.pause();
    }
  });
  
  
  updatePlayButton();
}