if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const productObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('in-view');
      observer.unobserve(target);
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.services .card').forEach((card) => productObserver.observe(card));
}

const cases = document.querySelector('#cases');
const slides = Array.from(cases.querySelectorAll('.case-slide'));
const controls = cases.querySelector('.case-controls');
const count = cases.querySelector('.case-count');
const previous = cases.querySelector('.case-prev');
const next = cases.querySelector('.case-next');
let activeCase = 0;

function showCase(index) {
  activeCase = (index + slides.length) % slides.length;
  slides.forEach((slide, position) => {
    slide.hidden = position !== activeCase;
  });
  const position = String(activeCase + 1).padStart(2, '0');
  const total = String(slides.length).padStart(2, '0');
  count.textContent = `${position} / ${total}`;
  count.setAttribute('aria-label', `Кейс ${activeCase + 1} из ${slides.length}. ${slides[activeCase].querySelector('h3').textContent}`);
}

if (slides.length > 1) {
  previous.addEventListener('click', () => showCase(activeCase - 1));
  next.addEventListener('click', () => showCase(activeCase + 1));
  controls.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showCase(activeCase + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  showCase(0);
  controls.hidden = false;
}

const copyNumber = document.querySelector('.copy-number');
const feedback = document.querySelector('.copy-feedback');

if (navigator.clipboard) {
  copyNumber.hidden = false;
  copyNumber.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#max-number').textContent.trim());
      feedback.textContent = 'Номер скопирован. Вставьте его в поиск MAX.';
    } catch {
      feedback.textContent = 'Скопируйте номер вручную и вставьте в поиск MAX.';
    }
  });
}
