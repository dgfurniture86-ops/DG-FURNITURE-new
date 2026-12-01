const CATS=[
 ["Boss chairs","High-back executive chairs in leather and mesh.",["Leather","Mesh","Tan, green, red, black"]],
 ["Visitor chairs","Light chairs for reception and meeting rooms.",["Mesh back","Fixed or castor base","Many seat colours"]],
 ["Waiting benches","Three- to five-seater benches for lobbies and clinics.",["Perforated steel","Cushioned seat","Chrome legs"]],
 ["Café chairs","Metal, plastic and wood chairs for cafés and restaurants.",["Stackable","Bentwood","Upholstered"]],
 ["Café tables","Round, square and long tops on steel bases.",["Wood top","White top","Steel base"]],
 ["Almirahs and lockers","Steel storage for offices, schools and factories.",["Multi-door lockers","Shelf units","Glass-door"]],
 ["Workstation tables","Desks, L-shapes and shared benches for teams.",["Single desk","L-shape","Multi-seat"]],
 ["Computer tables","Compact desks with keyboard tray and drawers.",["Keyboard tray","Drawers","Study desks"]],
 ["Office tables","Executive and staff tables with metal frames.",["Wood and steel","White frame","With side unit"]],
 ["School benches","Single and double desks for classrooms.",["1-seater","2- and 3-seater","Tablet-arm chairs"]],
 ["Bunk beds","Metal bunk beds and single beds for hostels.",["Double decker","Single bed","With storage"]],
 ["Canteen tables","Stainless steel tables with fixed stools or benches.",["4 to 8 seats","Stools","Benches"]],
 ["Hospital furniture","Beds, trolleys, stools and bedside cabinets.",["Hospital beds","Trolleys","Bedside lockers"]],
 ["Custom work","Show us a photo and we will build it to your size.",["Any size","Any colour","Bulk orders"]]
];
// Category photos: file paths inside the images folder
const IMGS=["images/01.jpg", "images/02.jpg", "images/03.jpg", "images/04.jpg", "images/05.jpg", "images/06.jpg", "images/07.jpg", "images/08.jpg", "images/09.jpg", "images/10.jpg", "images/11.jpg", "images/12.jpg", "images/13.jpg", "images/14.jpg"];
const PG=[[0],[1],[2],[3],[4],[5],[6],[7],[8],[9,10],[11],[12],[13],[]];
const lb=document.getElementById('lb'),lbi=document.getElementById('lbi');
lb.onclick=()=>lb.classList.remove('on');
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
const list=document.getElementById('list'),panel=document.getElementById('panel');
function show(i,animate){
  [...list.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
  const c=CATS[i];
  panel.innerHTML='<h3></h3><p></p><ul></ul><a class="btn fill" href="tel:+917698888126">Ask about this</a><div class="shots"></div>';
  panel.querySelector('h3').textContent=c[0];panel.querySelector('p').textContent=c[1];
  c[2].forEach(t=>{const l=document.createElement('li');l.textContent=t;panel.querySelector('ul').appendChild(l)});
  PG[i].forEach(k=>{const im=new Image();im.src=IMGS[k];im.alt=c[0]+' – photos from the DG Furniture catalog';im.onclick=()=>{lbi.src=im.src;lb.classList.add('on')};panel.querySelector('.shots').appendChild(im)});
  if(animate){panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap')}
}
CATS.forEach((c,i)=>{
  const b=document.createElement('button');b.role='tab';b.textContent=c[0];
  b.onclick=()=>show(i,true);
  b.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
    if(k){e.preventDefault();const n=(i+k+CATS.length)%CATS.length;show(n,true);list.children[n].focus()}};
  list.appendChild(b);
});
show(0,false);

// marquee: names repeated twice for a seamless loop
const m=document.getElementById('marquee');
const names=CATS.map(c=>'<span>'+c[0]+'</span>').join('');
m.innerHTML=names+names;

// count-up, once, when visible
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;io.unobserve(e.target);
  const to=+e.target.dataset.to;let n=0;
  const t=setInterval(()=>{n++;e.target.textContent=n;if(n>=to)clearInterval(t)},Math.max(30,1200/to));
}),{threshold:.6});
document.querySelectorAll('[data-to]').forEach(el=>io.observe(el));
