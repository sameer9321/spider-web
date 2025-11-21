const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const slidesContainer = document.querySelector('.slides');

let currentIndex = 0;

function showSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  currentIndex = index;
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;
}

prev.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

next.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

// Optional: automatic slide every 5 seconds
setInterval(() => {
  showSlide(currentIndex + 1);
}, 5000);
