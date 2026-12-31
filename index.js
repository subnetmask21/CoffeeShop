// =================================
// SELECT HTML ELEMENTS
// =================================

const orderModal = document.getElementById('orderModal');
const contactModal = document.getElementById('contactModal');

const openOrderBtn = document.getElementById('openOrder');
const openContactBtn = document.getElementById('openContact');

const closeButtons = document.querySelectorAll('.closeForm');


// =================================
// OPEN ORDER FORM
// =================================

openOrderBtn.addEventListener('click', () => {

  orderModal.classList.add('active');

  document.body.classList.add('modalOpen');

});


// =================================
// OPEN CONTACT FORM
// =================================

openContactBtn.addEventListener('click', () => {

  contactModal.classList.add('active');

  document.body.classList.add('modalOpen');

});


// =================================
// CLOSE BUTTONS
// =================================

closeButtons.forEach((button) => {

  button.addEventListener('click', () => {

    const modal = button.closest('.modal');

    modal.classList.remove('active');

    document.body.classList.remove('modalOpen');

  });

});


// =================================
// CLOSE WHEN CLICKING OUTSIDE
// =================================

const modals = document.querySelectorAll('.modal');

modals.forEach((modal) => {

  modal.addEventListener('click', (event) => {

    if (event.target === modal) {

      modal.classList.remove('active');

      document.body.classList.remove('modalOpen');

    }

  });

});


// =================================
// CLOSE USING ESCAPE KEY
// =================================

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {

    modals.forEach((modal) => {
      modal.classList.remove('active');
    });

    document.body.classList.remove('modalOpen');

  }

});


// =================================
// FORM SUBMISSION PLACEHOLDERS
// =================================

// These handlers only demonstrate form validation.
// Actual email/order processing still needs a backend
// or an email service.

const messageForm = document.getElementById('messageForm');

const customerOrderForm = document.getElementById('customerOrderForm');


messageForm.addEventListener('submit', (event) => {

  event.preventDefault();

  alert('Contact form submitted! Connect an email service to send this message.');

});


customerOrderForm.addEventListener('submit', (event) => {

  event.preventDefault();

  alert('Order form submitted! Connect an order-processing service to receive this order.');

}); 