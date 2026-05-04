const btn = document.querySelector('#btn');
const img = document.querySelector('#gambar');
const kotak = document.querySelector
  ('#kotak');

btn.addEventListener('click', () => {
  img.classList.toggle('hidden');
  img.classList.toggle('full');
  kotak.classList.toggle('kotak');
  kotak.classList.toogle('kotak-hidden');
  btn.classList.toogle('btn');
  btn.classList.toogle('btn-hilang');
  
  
});


