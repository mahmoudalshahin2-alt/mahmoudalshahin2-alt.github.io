const $ = id => document.getElementById(id);
const gallery = $('gallery');
const slides = [
  ['festival', 'مطبات المهرجان', 'Festival bumps'],
  ['rain', 'توصيل تحت المطر', 'Rainy delivery'],
  ['trucks', 'المرآب', 'Garage'],
  ['weekly', 'تحديات الأسبوع', 'Weekly challenges']
];
let current = 0;
let lang = 'ar';
function slide(n) {
  current = (n + slides.length) % slides.length;
  const item = slides[current];
  $('shot').src = 'media/' + item[0] + '.webp';
  $('shot').alt = item[lang === 'ar' ? 1 : 2];
  $('caption').textContent = $('shot').alt + ' · ' + (current+1) + ' / ' + slides.length;
}
function language(code) {
  lang = code;
  const en = code === 'en';
  document.documentElement.lang = code;
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  document.title = en ? 'Mind Play Studio | Spice Sort • Last Street Cargo' : 'Mind Play Studio | سوق التوابل • حمولة آخر الشارع';
  document.querySelectorAll('[data-en]').forEach(el => {
    el.dataset.ar ??= el.textContent;
    el.textContent = en ? el.dataset.en : el.dataset.ar;
  });
  document.querySelectorAll('[data-alt]').forEach(el => {
    el.dataset.original ??= el.alt;
    el.alt = en ? el.dataset.alt : el.dataset.original;
  });
  document.querySelectorAll('[data-page]').forEach(el => el.href = el.dataset.page + '#' + code);
  $('cargo-policy').href = 'last-street-cargo/privacy-' + code + '.html';
  $('lang').lang = en ? 'ar' : 'en';
  $('lang').href = en ? '#ar' : '#en';
  $('lang').querySelector('span').textContent = en ? 'العربية' : 'English';
  document.querySelectorAll('header a:not(#lang)').forEach(el => {
    const anchor = el.hash;
    el.href = (en ? '?lang=en' : location.pathname.split('/').pop() || 'index.html') + anchor;
  });
  if (gallery.open) slide(current);
}
function sync() {
  const hash = location.hash.slice(1);
  language(['ar','en'].includes(hash) ? hash : new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar');
}
window.addEventListener('hashchange', sync);
sync();
document.querySelectorAll('[data-gallery]').forEach(link => link.onclick = e => {
  e.preventDefault();
  slide(0);
  gallery.showModal();
});
$('prev').onclick = () => slide(current - 1);
$('next').onclick = () => slide(current + 1);
gallery.addEventListener('keydown', e => {
  if (['ArrowLeft','ArrowRight'].includes(e.key)) slide((e.key === 'ArrowRight') === (lang === 'en') ? current+1 : current-1);
});
