const orderForm = document.querySelector('.orderForm');
const contactForm = document.querySelector('.contactForm');

const orderBtn = document.querySelector('#orderBtn');
const contactBtn = document.querySelector('.contact button');

// Open forms
orderBtn.addEventListener('click', () => {
  orderForm.classList.add('active');
});

contactBtn.addEventListener('click', () => {
  contactForm.classList.add('active');
});

// Close when clicking outside the form content
orderForm.addEventListener('click', (e) => {
  if (e.target === orderForm) {
    orderForm.classList.remove('active');
  }
});

contactForm.addEventListener('click', (e) => {
  if (e.target === contactForm) {
    contactForm.classList.remove('active');
  }
});