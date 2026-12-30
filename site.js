const $ = id => document.getElementById(id);
const gallery = $('gallery');
const galleries = {
  cargo: { name: ['حمولة آخر الشارع', 'Last Street Cargo'], slides: [
    ['festival', 'مطبات المهرجان', 'Festival bumps'],
    ['rain', 'توصيل تحت المطر', 'Rainy delivery'],
    ['trucks', 'المرآب', 'Garage'],
    ['weekly', 'تحديات الأسبوع', 'Weekly challenges']
  ] },
  second: { name: ['ثانية قبل الكارثة', 'One Second Before Disaster'], slides: [
    ['wedding', 'كعكة العرس', 'The Wedding Cake'],
    ['piano', 'البيانو الطائر', 'The Flying Piano'],
    ['farm', 'زائر من الفضاء', 'A Visitor from Space'],
    ['magic', 'العصا المقلوبة', 'The Backwards Wand']
  ] }
};
let game = galleries.cargo;
let current = 0;
let lang = 'ar';
function slide(n) {
  const slides = game.slides;
  current = (n + slides.length) % slides.length;
  const item = slides[current];
  $('heading').textContent = game.name[lang === 'ar' ? 0 : 1];
  $('shot').src = 'media/' + item[0] + '.webp';
  $('shot').alt = item[lang === 'ar' ? 1 : 2];
  $('caption').textContent = $('shot').alt + ' · ' + (current+1) + ' / ' + slides.length;
}
function language(code) {
  lang = code;
  const en = code === 'en';
  document.documentElement.lang = code;
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  document.title = en ? 'Mind Play Studio | Spice Sort • Last Street Cargo • One Second Before Disaster' : 'Mind Play Studio | سوق التوابل • حمولة آخر الشارع • ثانية قبل الكارثة';
  document.querySelectorAll('[data-en]').forEach(el => {
    el.dataset.ar ??= el.textContent;
    el.textContent = en ? el.dataset.en : el.dataset.ar;
  });
  document.querySelectorAll('[data-alt]').forEach(el => {
    el.dataset.original ??= el.alt;
    el.alt = en ? el.dataset.alt : el.dataset.original;
  });
  document.querySelectorAll('[data-page]').forEach(el => el.href = el.dataset.page + '#' + code);
  document.querySelectorAll('[data-policy]').forEach(el => el.href = el.dataset.policy + '/privacy-' + code + '.html');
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
  game = galleries[link.dataset.gallery];
  slide(0);
  gallery.showModal();
});
$('prev').onclick = () => slide(current - 1);
$('next').onclick = () => slide(current + 1);
gallery.addEventListener('keydown', e => {
  if (['ArrowLeft','ArrowRight'].includes(e.key)) slide((e.key === 'ArrowRight') === (lang === 'en') ? current+1 : current-1);
});
