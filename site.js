{
  const menu = document.getElementById('menu'), links = document.getElementById('links');
  const toggle = o => menu.setAttribute('aria-expanded', links.classList.toggle('open', o));
  menu.addEventListener('click', () => toggle());
  links.addEventListener('click', () => toggle(false));

  // The number is put together only when Call is pressed, so it is never shown on the page.
  const parts = ['2550', '470', '508', '+1'];
  document.querySelectorAll('[data-call]').forEach(a => a.addEventListener('click', () => {
    const was = a.getAttribute('href');
    a.href = 'tel:' + [...parts].reverse().join('');
    setTimeout(() => a.setAttribute('href', was), 500);
    if (matchMedia('(hover:hover) and (pointer:fine)').matches)
      a.closest('.acts').querySelector('.call-note').innerHTML = 'Calling works best from a phone. On a computer, please <a href="mailto:tim@keoghadvisory.com">email tim@keoghadvisory.com</a>.';
  }));
}
