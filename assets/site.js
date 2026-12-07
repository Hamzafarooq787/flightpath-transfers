const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}

const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.querySelectorAll('input[type="date"]').forEach(input => { input.min = localToday; });

document.querySelectorAll('[data-booking-form]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      'Hello FlightPath Transfers, I would like to request a journey.',
      '',
      ...[
        ['Pickup', 'pickup'], ['Destination', 'destination'], ['Date', 'date'],
        ['Time', 'time'], ['Passengers', 'passengers'], ['Vehicle', 'vehicle'],
        ['Luggage', 'luggage'], ['Flight number', 'flight'],
        ['Name', 'customer_name'], ['Email', 'email'], ['Phone', 'phone'],
        ['Notes', 'notes']
      ].filter(([, key]) => data.get(key)?.toString().trim())
       .map(([label, key]) => `${label}: ${data.get(key).toString().trim()}`)
    ];
    const url = `https://wa.me/443330541441?text=${encodeURIComponent(lines.join('\n'))}`;
    window.location.assign(url);
  });
});
