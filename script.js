const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',nav.classList.toggle('open')));
const slides=[...document.querySelectorAll('.slides img')],dots=[...document.querySelectorAll('.dots button')];
if(slides.length){let i=0,t;const cap=document.querySelector('.hero-cap');
 const show=n=>{i=n;slides.forEach((s,k)=>s.classList.toggle('on',k===n));dots.forEach((d,k)=>d.classList.toggle('on',k===n));cap.querySelector('b').textContent=slides[n].dataset.title;cap.querySelector('span').textContent=slides[n].dataset.place};
 const play=()=>{clearInterval(t);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(()=>show((i+1)%slides.length),5000)};
 dots.forEach((d,k)=>d.addEventListener('click',()=>{show(k);play()}));play();}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b===btn));
 const f=btn.dataset.filter;document.querySelectorAll('.proj').forEach(c=>c.classList.toggle('hidden',f!=='all'&&c.dataset.category!==f));
}));
const box=document.getElementById('lightbox');
document.querySelectorAll('[data-image]').forEach(btn=>btn.addEventListener('click',()=>{
 const im=box.querySelector('img');im.src=btn.dataset.image;im.alt=btn.dataset.title;box.querySelector('p').textContent=btn.dataset.title;box.classList.add('open');
}));
const close=()=>box.classList.remove('open');
box.querySelector('button').addEventListener('click',close);
box.addEventListener('click',e=>{if(e.target===box)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const form=document.getElementById('contactForm');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry: '+d.get('subject'));const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nProject type: ${d.get('subject')}\n\nMessage:\n${d.get('message')}`);window.location.href=`mailto:adhiranassociates01@gmail.com?subject=${subject}&body=${body}`;});
