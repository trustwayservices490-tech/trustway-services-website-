const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '✕' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('inquiryForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello TRUSTWAY SERVICES,',
    '',
    'Name: ' + data.get('name'),
    'Email: ' + data.get('email'),
    'Inquiry: ' + data.get('interest'),
    'Message: ' + data.get('message')
  ].join('\n');
  window.open('https://wa.me/923719075490?text=' + encodeURIComponent(message), '_blank', 'noopener');
});
