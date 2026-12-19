const form = document.querySelector('#enquiry');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#result').textContent =
    'Demo submission complete. Your enquiry was not sent or stored.';
  form.reset();
});
