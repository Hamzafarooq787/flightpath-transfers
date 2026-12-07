const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}

// Reveal content as it enters the viewport. Keep it visible if motion is reduced
// or the browser does not support IntersectionObserver.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.section-heading, .split-image, .split-copy, .service-grid > *, ' +
    '.fleet-feature img, .fleet-mini span, .cards > *, .airport-grid > *, ' +
    '.fleet-grid > *, .contact-grid > *, .booking-layout > *, .cta-band .container > *, ' +
    '.footer-top > *'
  );
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 32px 0px' });

  revealTargets.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
    element.classList.add('will-reveal');
    observer.observe(element);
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
