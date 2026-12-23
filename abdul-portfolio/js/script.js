// Add your details here; empty ones stay hidden.
const CONTACT={email:"",linkedin:"",github:""};
for(const [k,v] of Object.entries(CONTACT))if(v){const a=document.createElement('a');a.className='pill';a.textContent=k;a.href=k=='email'?'mailto:'+v:v;a.target='_blank';a.rel='noopener noreferrer';links.append(a)}
if(!CONTACT.email){send.setAttribute('aria-disabled','true')}
const still=matchMedia('(prefers-reduced-motion:reduce)'),secs=[...document.querySelectorAll('#stage>section,#stack,#contact')],word=document.querySelector('.word');
// [horizontal shift in vw, zoom] for hero, networking, cloud, security
const K=[[0,1],[-24,1.12],[24,1.3],[-23,1.05]];
let cur=0;
function frame(){
const t=Math.max(0,Math.min(3,scrollY/innerHeight)),phone=innerWidth<=820;
cur=still.matches?Math.round(t):cur+(t-cur)*.14;
const i=Math.min(2,Math.floor(cur)),f=cur-i,e=f*f*(3-2*f),mix=n=>K[i][n]+(K[i+1][n]-K[i][n])*e;
me.style.transform=`translateX(calc(-50% + ${phone?0:mix(0)}vw)) scale(${phone?1:mix(1)})`;
me.style.opacity=phone?1-Math.min(1,cur)*.75:1;
word.style.transform=`translateY(${-Math.min(1,cur)*45}vh)`;
requestAnimationFrame(frame)}
frame();
// Name letters jump toward the pointer; headings stretch open as they scroll in.
const h1=word.querySelector('h1');h1.innerHTML=[...h1.textContent].map(c=>'<i>'+c+'</i>').join('');
addEventListener('pointermove',e=>{if(still.matches)return;for(const l of h1.children){const r=l.getBoundingClientRect(),n=Math.max(0,1-Math.abs(e.clientX-r.left-r.width/2)/r.width)*(e.clientY<r.bottom+60?1:0);l.style.transform=`translateY(${-n*24}px)`;l.style.color=n>.3?'var(--acc)':''}});
const heads=document.querySelectorAll('.p h2,#stack h2,#contact h2');
function stretch(){if(still.matches)return;for(const h of heads){const v=Math.max(0,Math.min(1,(innerHeight-h.getBoundingClientRect().top)/(innerHeight*.5)));h.style.fontStretch=62+63*v+'%'}}
addEventListener('scroll',stretch,{passive:true});stretch();
function next(){const s=secs.find(s=>s.getBoundingClientRect().top>10)||secs[0];s.scrollIntoView()}
key.onclick=next;
const body=()=>msg.value+(nm.value?'\n\n'+nm.value:'');
send.onclick=e=>{
if(!CONTACT.email){e.preventDefault();note.textContent='Email contact details have not been configured yet.';return}
send.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent(sub.value)+'&body='+encodeURIComponent(body())
};
copy.onclick=async()=>{try{await navigator.clipboard.writeText(sub.value+'\n\n'+body());note.textContent='Message copied.'}catch{note.textContent='Couldn’t copy. Select the message and copy it yourself.'}};
function route(){const m=location.hash=='#email';document.body.classList.toggle('mail',m);if(m)scrollTo(0,0);else document.getElementById(location.hash.slice(1))?.scrollIntoView()}
addEventListener('hashchange',route);route();
