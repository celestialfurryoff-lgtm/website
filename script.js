document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('year').textContent=new Date().getFullYear();
  const lb=document.getElementById('lightbox');
  const lbImg=lb.querySelector('.lb-image');
  const close=document.querySelector('.lb-close');
  document.querySelectorAll('.card').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const src=btn.dataset.src||btn.querySelector('img').src;
      lbImg.src=src; lb.classList.add('open'); lb.setAttribute('aria-hidden','false');
    })
  });
  close.addEventListener('click',()=>{lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); lb.querySelector('.lb-image').src=''});
  lb.addEventListener('click',(e)=>{ if(e.target===lb) { close.click(); } });
});
