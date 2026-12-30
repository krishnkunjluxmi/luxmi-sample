const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),img=n=>`assets/art/${n}.webp`;
const still=matchMedia('(prefers-reduced-motion:reduce),(max-width:760px)').matches;
const i=$('#intro');if(i){let seen;try{seen=sessionStorage.seen;sessionStorage.seen=1}catch(e){}seen?i.remove():setTimeout(()=>i.remove(),3100)}
all('.heritage').forEach(e=>e.textContent=SITE.heritage);
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
addEventListener('scroll',()=>{$('header').classList.toggle('on',scrollY>40);const p=$('.hero picture');if(p&&!still)p.style.transform=`translateY(${Math.min(scrollY*.12,40)}px)`},{passive:true});
all('[data-cat]').forEach(g=>SITE.products.filter(p=>p.category===g.dataset.cat).forEach(p=>{const b=document.createElement('button');b.className='p';b.innerHTML=`<div class="frame"><img src="${img(p.image)}" alt="${p.name}" loading="lazy"></div><div><h3>${p.name}</h3><p>${p.text}</p><span class="link">Enquire</span></div>`;b.onclick=()=>{const d=$('dialog');d.querySelector('h3').textContent=p.name;d.querySelector('p').textContent=p.text;d.querySelector('a').href='contact.html?about='+encodeURIComponent(p.name);d.showModal()};g.append(b)}));
const li=x=>`<li>${x.name}<p>${x.address?`${x.address}<br><a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Shree Luxmi Bakers, '+x.address)}">Get directions</a>`:'Address to be confirmed'}</p></li>`;
if($('#o1')){$('#o1').innerHTML=SITE.outlets.slice(0,3).map(li).join('');$('#o2').innerHTML=SITE.outlets.slice(3).map(li).join('')}
const c=$('#contacts');if(c){const l=[SITE.phone&&['Call us','tel:'+SITE.phone],SITE.whatsapp&&['WhatsApp','https://wa.me/'+SITE.whatsapp],...Object.entries(SITE.social)].filter(Boolean);c.innerHTML=l.map(([t,h])=>`<a class="link" href="${h}">${t}</a>`).join('')}
const f=$('#enquiry');if(f){const a=new URLSearchParams(location.search).get('about');if(a)f.msg.value='I would like to know about '+a;f.onsubmit=e=>{e.preventDefault();const t=encodeURIComponent(`${f.who.value}\n${f.msg.value}`);if(SITE.whatsapp)location.href=`https://wa.me/${SITE.whatsapp}?text=${t}`;else if(SITE.email)location.href=`mailto:${SITE.email}?body=${t}`;else $('#note').textContent='Enquiries are not connected yet. Please visit us in store.'}}
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.parentElement.querySelector(':scope>.rv')?.classList.add('in')),{threshold:.1});
all('.frame').forEach(x=>{if(x.closest('button'))return;const h=document.createElement('div');x.replaceWith(h);h.append(x);x.classList.add('rv');io.observe(h)});
document.documentElement.classList.add('js');
const tio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.2});all('.tx').forEach(t=>tio.observe(t));
