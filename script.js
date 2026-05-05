const slides = ['img/slider_1.png', 'img/slider_2.png', 'img/slider_3.png'];
let currentIndex = 0;
const sliderImage = document.querySelector('.slider-image');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const sliderRange = document.getElementById('sliderRange');

function updateSlider(index) {
    currentIndex = index;
    sliderImage.src = slides[currentIndex];
    sliderRange.value = currentIndex;
}

sliderRange.addEventListener('input', function(e) {
    updateSlider(parseInt(e.target.value));
});

prevBtn.addEventListener('click', () => {
    let newIndex = currentIndex - 1;
    if (newIndex < 0) newIndex = slides.length - 1;
    updateSlider(newIndex);
});

nextBtn.addEventListener('click', () => {
    let newIndex = currentIndex + 1;
    if (newIndex >= slides.length) newIndex = 0;
    updateSlider(newIndex);
});

const carousel = document.querySelector('.project-carusel');
let isDown = false;
let startX;
let scrollLeft;

carousel.addEventListener('mousedown', (e) => {
  isDown = true;
  carousel.style.cursor = 'grabbing';
  startX = e.pageX - carousel.offsetLeft;
  scrollLeft = carousel.scrollLeft;
});

carousel.addEventListener('mouseleave', () => {
  isDown = false;
  carousel.style.cursor = 'grab';
});

carousel.addEventListener('mouseup', () => {
  isDown = false;
  carousel.style.cursor = 'grab';
});

carousel.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - carousel.offsetLeft;
  const walk = (x - startX) * 1.5;
  carousel.scrollLeft = scrollLeft - walk;
});

const projects = document.querySelectorAll('.project');
const showMoreBtn = document.querySelector('.project-btn');
let currentActiveIndex = -1;

function showProjectInfo(index) {
  if (currentActiveIndex === index) {
    projects[index].classList.remove('active');
    currentActiveIndex = -1;
  } else {
    if (currentActiveIndex !== -1) {
      projects[currentActiveIndex].classList.remove('active');
    }
    projects[index].classList.add('active');
    currentActiveIndex = index;
  }
}

function showNextProjectInfo() {
  let nextIndex = currentActiveIndex + 1;
  if (nextIndex >= projects.length) {
    nextIndex = 0;
  }
  showProjectInfo(nextIndex);
}

showMoreBtn.addEventListener('click', showNextProjectInfo);

projects.forEach((project, index) => {
  project.addEventListener('click', () => {
    showProjectInfo(index);
  });
});

const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');
const form = document.getElementById('applicationForm');
const formContainer = document.querySelector('.modal-form');
const successContainer = document.querySelector('.modal-success');

function openModal() {
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
  form.reset();
  formContainer.style.display = 'block';
  successContainer.style.display = 'none';
}

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formContainer.style.display = 'none';
  successContainer.style.display = 'block';
  setTimeout(() => {
    closeModal();
  }, 2000);
});

const allButtons = document.querySelectorAll('.report-btn, .welcome-btn, .info-block button, .map-info-comment button');

allButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (btn.classList.contains('project-btn')) return;
    if (btn.closest('.info-block') && btn.innerText === 'ПОДРОБНЕЕ') return;
    openModal();
  });
});

const burgerMenu = document.getElementById('burgerMenu');
const navContainer = document.getElementById('navContainer');
const body = document.body;

function toggleMenu() {
    burgerMenu.classList.toggle('active');
    navContainer.classList.toggle('active');
    body.classList.toggle('menu-open');
}

function closeMenu() {
    burgerMenu.classList.remove('active');
    navContainer.classList.remove('active');
    body.classList.remove('menu-open');
}

burgerMenu.addEventListener('click', toggleMenu);

const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

const mobileContactBtn = document.querySelector('.mobile-contact .report-btn');
if (mobileContactBtn) {
    mobileContactBtn.addEventListener('click', () => {
        closeMenu();
        const modalOverlay = document.getElementById('modalOverlay');
        if (modalOverlay) {
            modalOverlay.classList.add('active');
        }
    });
}